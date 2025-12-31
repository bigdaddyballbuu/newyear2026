export default function Lantern({ text }: { text: string }) {
  const left = Math.random() * 90
  const delay = Math.random() * 5
  const duration = 15 + Math.random() * 10

  return (
    <div
      className="fixed bottom-[-100px] flex flex-col items-center animate-lantern pointer-events-none opacity-90 hover:opacity-100 transition-opacity"
      style={{ 
        left: `${left}%`, 
        animationDelay: `${delay}s`,
        animationDuration: `${duration}s`
      }}
    >
      <div className="relative group">
        {/* Glow */}
        <div className="absolute inset-0 bg-orange-500 blur-[30px] opacity-40 rounded-full animate-pulse-slow"></div>
        {/* Lantern Body */}
        <div className="w-16 h-20 bg-gradient-to-b from-red-600 via-orange-500 to-red-700 rounded-lg shadow-lg relative flex items-center justify-center border border-red-400/30 overflow-hidden">
          {/* Inner Light */}
          <div className="absolute inset-0 bg-yellow-200 opacity-20 blur-md rounded-full transform scale-75"></div>
          
          {/* Text */}
          <span className="relative z-10 text-white font-bold text-xs drop-shadow-md text-center leading-3 writing-vertical px-1">
             {text.slice(0, 10)}
          </span>
        </div>
        {/* Tassel */}
        <div className="w-1 h-8 bg-red-600 mx-auto mt-[-2px]"></div>
        <div className="w-2 h-2 bg-yellow-500 mx-auto rounded-full mt-[-8px] shadow-sm"></div>
      </div>
    </div>
  )
}
