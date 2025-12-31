import { useEffect, useState } from 'react'

export default function Countdown() {
  const [timeLeft, setTimeLeft] = useState(calcTimeLeft())

  function calcTimeLeft() {
    const dest = new Date('2026-01-01T00:00:00')
    const now = new Date()
    const diff = dest.getTime() - now.getTime()
    
    if (diff <= 0) return { d: 0, h: 0, m: 0, s: 0 }

    return {
      d: Math.floor(diff / (1000 * 60 * 60 * 24)),
      h: Math.floor((diff / (1000 * 60 * 60)) % 24),
      m: Math.floor((diff / 1000 / 60) % 60),
      s: Math.floor((diff / 1000) % 60),
    }
  }

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calcTimeLeft())
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="flex gap-3 md:gap-4 justify-center items-center text-white p-4 bg-black/20 backdrop-blur-md rounded-xl border border-white/10 shadow-lg">
      <TimeBox val={timeLeft.d} label="วัน" />
      <div className="h-8 w-[1px] bg-white/20"></div>
      <TimeBox val={timeLeft.h} label="ชม." />
      <div className="h-8 w-[1px] bg-white/20"></div>
      <TimeBox val={timeLeft.m} label="นาที" />
      <div className="h-8 w-[1px] bg-white/20"></div>
      <TimeBox val={timeLeft.s} label="วิ" />
    </div>
  )
}

function TimeBox({ val, label }: { val: number; label: string }) {
  return (
    <div className="flex flex-col items-center min-w-[40px] md:min-w-[50px]">
      <div className="text-2xl md:text-3xl font-bold font-mono bg-gradient-to-b from-white to-white/70 text-transparent bg-clip-text drop-shadow-sm leading-none">
        {val.toString().padStart(2, '0')}
      </div>
      <div className="text-[10px] md:text-xs font-light tracking-wider text-pink-200 mt-1 uppercase opacity-80">{label}</div>
    </div>
  )
}
