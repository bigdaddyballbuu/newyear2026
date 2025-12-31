import Countdown from '../components/Countdown'
import { Link } from 'react-router-dom'

export default function HomePage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[90vh] text-center px-4 relative z-20 pointer-events-none">
      
      {/* Background Decor */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 -z-10 opacity-20 pointer-events-none select-none animate-pulse-slow">
        <h1 className="text-[20vw] font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-transparent blur-sm">
          2569
        </h1>
      </div>

      <h1 className="text-6xl md:text-4xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-blue-200 via-white to-purple-200 drop-shadow-[0_0_25px_rgba(255,255,255,0.4)] animate-float tracking-tight font-sans pointer-events-auto">
        ขอให้ปีนี้ <br></br> <span className="font-sans text-pink-300">ใจดีกับทุกคนนะครับ🎊🎉</span>
      </h1>
      
      <p className="text-xl md:text-xl text-blue-100/70 mb-12 font-light tracking-widest uppercase animate-pulse pointer-events-auto">
        LONELY NEW YEAR 2026
      </p>

      <p className="text-xl md:text-4h text-blue-100/70 mb-12 font-light tracking-widest animate-pulse pointer-events-auto">
        by bigdaddyballbuu
      </p>

      {/* Fixed Bottom Left Countdown */}
      <div className="fixed bottom-6 left-6 z-40 transform hover:scale-105 transition duration-300 origin-bottom-left hover:rotate-2 pointer-events-auto">
         <Countdown />
      </div>

      <Link 
        to="/share"
        className="mt-12 group relative pointer-events-auto"
      >
        <div className="absolute -inset-1 bg-gradient-to-r from-pink-600 to-purple-600 rounded-lg blur opacity-30 group-hover:opacity-80 transition duration-1000 group-hover:duration-200 animate-tilt"></div>
        <button className="relative px-6 py-3 bg-black/20 backdrop-blur-md rounded-xl leading-none flex items-center divide-x divide-white/20 border border-white/10 hover:border-pink-500/50 transition duration-300">
           <span className="flex items-center space-x-3 pr-4">
             <span className="text-pink-300 text-xl group-hover:scale-125 transition duration-300">🧧</span>
             <span className="text-gray-100 group-hover:text-pink-100 transition select-none text-base md:text-lg font-light">ส่งคำอวยพร</span>
           </span>
           <span className="pl-4 text-pink-400 group-hover:text-pink-300 transition text-sm">คลิกเลย</span>
        </button>
      </Link>
    </div>
  )
}
