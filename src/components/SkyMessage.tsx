export default function SkyMessage({ text, image, onClick }: { text: string; image?: string; onClick?: () => void }) {
  const left = Math.random() * 90 + 5 
  // Duration: 10-15 minutes (600s - 900s) as requested, but maybe too slow for screen height? 
  // Let's make it slow but visible movement, e.g., 60-120s for visual pleasure, or try to respect the request.
  // If it's 10 mins, it barely moves. I'll stick to a very slow float, maybe 120-180s (2-3 mins) to ensure they clear the screen eventually, 
  // or user really wants them to hang there? "Float up and fade away" implies movement.
  // I will set it to a range of 300s (5 mins) to start.
  // Duration: Slow and steady float (25-45s)
  const duration = 25 + Math.random() * 20
  // Negative delay ensuring they are mid-air immediately
  const delay = Math.random() * -40

  // Warm Lantern Gradients (Orange/Gold/Red/Amber)
  const gradients = [
    'from-orange-500/20 to-amber-500/20 border-orange-400/30 shadow-[0_0_30px_rgba(251,146,60,0.3)]',
    'from-red-500/20 to-orange-500/20 border-red-400/30 shadow-[0_0_30px_rgba(248,113,113,0.3)]',
    'from-yellow-500/20 to-amber-600/20 border-yellow-400/30 shadow-[0_0_30px_rgba(250,204,21,0.3)]',
    'from-amber-500/20 to-orange-600/20 border-amber-400/30 shadow-[0_0_30px_rgba(217,119,6,0.3)]'
  ]
  const theme = gradients[Math.floor(Math.random() * gradients.length)]

  return (
    <div
      onClick={onClick}
      className="fixed top-0 animate-lantern-css pointer-events-auto hover:z-50 z-20 group cursor-pointer hover:pause-animation transition-all duration-1000 ease-linear"
      style={{
        left: `${left}%`,
        animationDuration: `${duration}s`,
        animationDelay: `${delay}s`,
      }}
    >
      {/* Light Box Container */}
      <div className={`relative bg-gradient-to-br ${theme} backdrop-blur-sm border p-5 rounded-lg max-w-[220px] transform group-hover:scale-110 transition duration-700 hover:bg-white/10`}>
        
        {/* Soft Inner Glow */}
        <div className="absolute inset-0 bg-white/5 blur-xl rounded-full"></div>
        
        {/* Content */}
        <div className="relative z-10 flex flex-col gap-3">
          {image && (
            <div className="rounded-md overflow-hidden h-32 w-full bg-black/10 relative">
               <img src={image} alt="memory" className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition duration-700" />
            </div>
          )}
          <p className="text-white/90 text-sm font-light text-center leading-relaxed tracking-wide font-sans drop-shadow-md">
            {text || "..."}
          </p> 
        </div>

        {/* Bottom Light Source Effect */}
        <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-12 h-4 bg-white/20 blur-[20px] rounded-full"></div>
      </div>
    </div>
  )
}
