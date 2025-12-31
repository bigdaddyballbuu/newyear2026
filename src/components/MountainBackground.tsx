import { useMemo } from 'react'

export default function MountainBackground() {
  const lanterns = useMemo(() => {
    return Array.from({ length: 30 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      width: Math.random() * 4 + 3, // 3-7px
      height: Math.random() * 6 + 5, // 5-11px
      duration: Math.random() * 20 + 20, // 20-40s (slower float)
      delay: Math.random() * -40, // Negative delay to start mid-animation
    }))
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-gradient-to-b from-[#020617] via-[#1e1b4b] to-[#312e81]">
      
      {/* Nebula / Aurora Glows - Adds depth and "magical" feel */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-600/20 blur-[120px] rounded-full mix-blend-screen opacity-50 animate-pulse-slow"></div>
      <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-purple-600/20 blur-[130px] rounded-full mix-blend-screen opacity-40"></div>

      {/* Background Lanterns (Rising behind mountains) */}
      {lanterns.map((l) => (
        <div
          key={l.id}
          className="absolute top-0 bg-orange-400 rounded-full blur-[1px] animate-lantern-css"
          style={{
            left: `${l.left}%`,
            width: `${l.width}px`,
            height: `${l.height}px`,
            boxShadow: `0 0 ${l.width * 4}px ${l.width}px rgba(251, 146, 60, 0.6)`,
            animationDuration: `${l.duration}s`,
            animationDelay: `${l.delay}s`
          }}
        />
      ))}

      {/* Moon - Enhanced Glow */}
      <div className="absolute top-12 right-12 w-28 h-28 rounded-full bg-[#fdf4dc] blur-[1px] shadow-[0_0_60px_rgba(253,244,220,0.6)] opacity-95 animate-float z-10">
        {/* Moon Texture/Crater simulation (subtle) */}
        <div className="absolute top-4 left-6 w-6 h-6 bg-slate-200/40 rounded-full blur-[2px]"></div>
        <div className="absolute bottom-8 right-5 w-4 h-4 bg-slate-200/30 rounded-full blur-[1px]"></div>
      </div>
      
      {/* Stars Layer 1 (Small & Distant - Sparse) */}
      <div className="absolute inset-0 opacity-60" 
           style={{ backgroundImage: 'radial-gradient(white 1px, transparent 1px)', backgroundSize: '120px 120px' }}>
      </div>

      {/* Stars Layer 2 (Medium & Twinkling - Very Sparse) */}
      <div className="absolute inset-0 opacity-50 animate-twinkle" 
           style={{ backgroundImage: 'radial-gradient(white 1.5px, transparent 1.5px)', backgroundSize: '250px 250px', backgroundPosition: '20px 20px' }}>
      </div>

       {/* Stars Layer 3 (Large - Occasional) */}
       <div className="absolute inset-0 opacity-30 animate-pulse" 
           style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,0.8) 2px, transparent 2px)', backgroundSize: '400px 400px', backgroundPosition: '50px 80px' }}>
      </div>
      
      {/* Horizon Glow (City Lights / Atmospheric) */}
      <div className="absolute bottom-0 inset-x-0 h-1/3 bg-gradient-to-t from-[#4c1d95] via-transparent to-transparent opacity-60"></div>
      
      {/* Mountain Silhouettes */}
      <div className="absolute bottom-0 left-0 w-full z-10">
        
        {/* Layer 1: Distant Mountains (Faded) */}
        <svg className="absolute bottom-0 w-full h-[30vh] text-[#312e81]/60" preserveAspectRatio="none" viewBox="0 0 1440 320" xmlns="http://www.w3.org/2000/svg">
            <path fill="currentColor" fillOpacity="1" d="M0,192L60,197.3C120,203,240,213,360,202.7C480,192,600,160,720,165.3C840,171,960,213,1080,224C1200,235,1320,213,1380,202.7L1440,192L1440,320L1380,320C1320,320,1200,320,1080,320C960,320,840,320,720,320C600,320,480,320,360,320C240,320,120,320,60,320L0,320Z"></path>
        </svg>

        {/* Layer 2: Mid-range Mountains */}
        <svg className="absolute bottom-0 w-full h-[25vh] text-[#1e1b4b]" preserveAspectRatio="none" viewBox="0 0 1440 320" xmlns="http://www.w3.org/2000/svg">
             <path fill="currentColor" fillOpacity="0.8" d="M0,256L48,245.3C96,235,192,213,288,213.3C384,213,480,235,576,245.3C672,256,768,256,864,234.7C960,213,1056,171,1152,165.3C1248,160,1344,192,1392,208L1440,224L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
        </svg>

        {/* Layer 3: Foreground Peaks (Darkest) */}
        <svg className="absolute bottom-0 w-full h-[18vh] text-[#0f172a]" preserveAspectRatio="none" viewBox="0 0 1440 320" xmlns="http://www.w3.org/2000/svg">
             <path fill="currentColor" fillOpacity="1" d="M0,160L40,176C80,192,160,224,240,229.3C320,235,400,213,480,208C560,203,640,213,720,234.7C800,256,880,288,960,282.7C1040,277,1120,235,1200,224C1280,213,1360,235,1400,245.3L1440,256L1440,320L1400,320C1360,320,1280,320,1200,320C1120,320,1040,320,960,320C880,320,800,320,720,320C640,320,560,320,480,320C400,320,320,320,240,320C160,320,80,320,40,320L0,320Z"></path>
        </svg>
      </div>
    </div>
  )
}
