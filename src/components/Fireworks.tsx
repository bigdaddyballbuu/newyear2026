import { useEffect, useRef } from 'react'

export default function Fireworks() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let w = (canvas.width = window.innerWidth)
    let h = (canvas.height = window.innerHeight)
    
    // Resize handler
    const onResize = () => {
      w = canvas.width = window.innerWidth
      h = canvas.height = window.innerHeight
    }
    window.addEventListener('resize', onResize)

    // Helper: Random range
    const random = (min: number, max: number) => Math.random() * (max - min) + min

    // --- CLASSES ---

    class Particle {
      x: number
      y: number
      vx: number
      vy: number
      alpha: number
      color: string
      decay: number
      coordinates: [number, number][]
      brightness: number

      constructor(x: number, y: number, color: string, vx?: number, vy?: number) {
        this.x = x
        this.y = y
        
        if (vx !== undefined && vy !== undefined) {
           this.vx = vx
           this.vy = vy
        } else {
             // Standard random burst if no velocity provided
            const angle = random(0, Math.PI * 2)
            const speed = Math.cos(random(0, Math.PI)) * 15 * random(0.5, 0.8) 
            this.vx = Math.cos(angle) * speed
            this.vy = Math.sin(angle) * speed
        }
        
        this.alpha = 1
        this.color = color
        this.decay = random(0.005, 0.015) // Slower decay
        this.coordinates = [] 
        this.brightness = random(50, 80)
      }

      update(index: number, particles: Particle[]) {
        this.coordinates.pop()
        this.coordinates.unshift([this.x, this.y])
        if (this.coordinates.length > 8) { // Longer trails
          this.coordinates.pop()
        }
        if (this.coordinates.length === 0) {
             for(let i=0; i<8; i++) this.coordinates.push([this.x, this.y])
        }

        // Physics - Slower & Floatier
        this.vx *= 0.96 
        this.vy *= 0.96 
        this.vy += 0.04 // Reduced gravity

        this.x += this.vx
        this.y += this.vy
        this.alpha -= this.decay

        if (this.alpha <= 0) {
          particles.splice(index, 1)
        }
      }

      draw(c: CanvasRenderingContext2D) {
        c.save()
        c.globalAlpha = this.alpha
        c.beginPath()
        
        c.fillStyle = this.color
        c.arc(this.x, this.y, 2, 0, Math.PI * 2)
        c.fill()

        if (this.coordinates.length > 1) {
             c.beginPath()
             c.moveTo(this.coordinates[this.coordinates.length - 1][0], this.coordinates[this.coordinates.length - 1][1])
             c.lineTo(this.x, this.y)
             c.strokeStyle = this.color 
             c.lineWidth = 1.5
             c.stroke()
        }
        c.restore()
      }
    }

    class Rocket {
      x: number
      y: number
      vx: number
      vy: number
      color: string
      exploded: boolean
      type: 'sunflower' | 'rose' | 'hydrangea' | 'lily' | 'tulip' | 'carnation' | 'orchid'

      constructor() {
        this.x = w / 2 + random(-w / 3, w / 3) 
        this.y = h
        this.vx = random(-0.5, 0.5) 
        this.vy = random(-6, -4) // Ultra slow launch
        this.color = `hsl(${random(0, 360)}, 100%, 70%)`
        this.exploded = false
        
        
        const r = Math.random()
        // 30% Sunflower, rest split among others
        if (r < 0.3) {
            this.type = 'sunflower'
        } else {
            const types = ['rose', 'hydrangea', 'lily', 'tulip', 'carnation', 'orchid']
            this.type = types[Math.floor(random(0, types.length))] as any
        }
      }

      update(index: number, rockets: Rocket[], particles: Particle[]) {
        this.x += this.vx
        this.y += this.vy
        this.vy += 0.02 // Very low gravity to allow slow climb

        // Explode when almost stopping
        if (this.vy >= -0.5 || this.y <= h * 0.15) {
           this.exploded = true
           rockets.splice(index, 1)
           createExplosion(this.x, this.y, this.type, particles)
        }
      }

      draw(c: CanvasRenderingContext2D) {
         c.beginPath()
         c.arc(this.x, this.y, 3, 0, Math.PI * 2)
         c.fillStyle = this.color
         c.shadowBlur = 10
         c.shadowColor = this.color
         c.fill()
         c.shadowBlur = 0
         
         c.beginPath()
         c.moveTo(this.x, this.y)
         c.lineTo(this.x - this.vx * 4, this.y - this.vy * 4) 
         c.strokeStyle = 'rgba(255,255,255,0.4)'
         c.stroke()
      }
    }

    // --- PATTERN GENERATORS ---

    const createSunflower = (x: number, y: number, pArr: Particle[]) => {
      // 1. Realistic Seeds: Fibonacci Spiral
      // Golden Angle = 137.5 degrees
      const goldenAngle = Math.PI * (3 - Math.sqrt(5)); 
      const seedCount = 120;
      
      for (let i = 0; i < seedCount; i++) {
        const theta = i * goldenAngle;
        const r = Math.sqrt(i) * 3; // Spread factor
        
        const vx = Math.cos(theta) * (r / 25); // Scale down for velocity
        const vy = Math.sin(theta) * (r / 25);
        
        // Brown/Orange seeds
        pArr.push(new Particle(x, y, '#78350f', vx, vy));
      }

      // 2. Petals (Outer Ring)
      const petalCount = 16;
      for (let i = 0; i < petalCount; i++) {
        const angle = (Math.PI * 2 / petalCount) * i;
        // Each petal is a streak of particles
        for(let j = 0; j < 15; j++) {
            const speedBase = 2 + (j * 0.3); // Radiating outward
            const petalAngle = angle + (Math.random() - 0.5) * 0.1;
            
            const vx = Math.cos(petalAngle) * speedBase;
            const vy = Math.sin(petalAngle) * speedBase;
            
            pArr.push(new Particle(x, y, '#fbbf24', vx, vy)); // Gold/Yellow
        }
      }
    }

    const createRose = (x: number, y: number, pArr: Particle[]) => {
       // A more mathematical / organic rose
       // We use layers of "rose curves" with different k values and rotations
       
       const layers = [
           { count: 100, scale: 0.2, color: '#881337', k: 3, offset: 0 }, // Core (Dark)
           { count: 120, scale: 0.5, color: '#be123c', k: 5, offset: 0.2 }, // Middle
           { count: 150, scale: 0.8, color: '#e11d48', k: 4, offset: 0.5 }, // Outer 1
           { count: 180, scale: 1.1, color: '#fb7185', k: 6, offset: 0.8 }, // Outer 2
       ];

       layers.forEach(layer => {
           for(let i = 0; i < layer.count; i++) {
               // Rose Curve: r = cos(k * theta)
               const theta = (Math.PI * 2 * i) / layer.count;
               // Use a "bloom" shape:
               const r = layer.scale * (0.8 + 0.4 * Math.cos(layer.k * theta));

               // Random spread to make it look like a "cloud" of petals instead of a wireframe
               const spread = 0.9 + Math.random() * 0.2; 
               
               // Velocity proportional to radius
               const speed = 2.5 * r * spread;
               
               const vx = Math.cos(theta) * speed;
               const vy = Math.sin(theta) * speed;
               
               pArr.push(new Particle(x, y, layer.color, vx, vy));
           }
       });
    }

    const createHydrangea = (x: number, y: number, pArr: Particle[]) => {
       const colors = ['#a78bfa', '#60a5fa', '#e879f9', '#c084fc']
       // Create ~15 distinct florets forming a sphere
       for (let i = 0; i < 15; i++) { 
          // Position of floret center (Sphere shape)
          const angle = Math.random() * Math.PI * 2
          const dist = random(0, 40) // Radius of the whole flower head
          const bx = x + Math.cos(angle) * dist
          const by = y + Math.sin(angle) * dist
          
          const color = colors[Math.floor(Math.random() * colors.length)]
          
          // Particles per floret
          for(let j=0; j<8; j++) {
             const subAngle = Math.random() * Math.PI * 2
             const speed = random(0.5, 1.5) // Small burst
             pArr.push(new Particle(bx, by, color, Math.cos(subAngle)*speed, Math.sin(subAngle)*speed))
          }
       }
    }

    const createExplosion = (x: number, y: number, type: string, pArr: Particle[]) => {
       if (type === 'sunflower') createSunflower(x, y, pArr)
       else if (type === 'rose') createRose(x, y, pArr)
       else createHydrangea(x, y, pArr)
    }

    // Managers
    let particles: Particle[] = []
    let rockets: Rocket[] = []

    // Loop
    const loop = () => {
      requestAnimationFrame(loop)
      
      ctx.globalCompositeOperation = 'destination-out'
      ctx.fillStyle = 'rgba(0, 0, 0, 0.15)' // Slower fade for longer trails
      ctx.fillRect(0, 0, w, h)
      
      ctx.globalCompositeOperation = 'lighter'

      rockets.forEach((r, i) => {
         r.draw(ctx)
         r.update(i, rockets, particles)
      })

      particles.forEach((p, i) => {
         p.draw(ctx)
         p.update(i, particles)
      })

      if (Math.random() < 0.02) { 
         rockets.push(new Rocket())
      }
    }
    loop()

    return () => {
      window.removeEventListener('resize', onResize)
    }
  }, [])

  return (
    <canvas 
      ref={canvasRef} 
      className="fixed inset-0 pointer-events-none z-10 opacity-70" 
    />
  )
}


