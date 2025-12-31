import { useEffect, useState } from 'react'

export default function StarDust() {
  const [stars, setStars] = useState<{ id: number; top: number; left: number; delay: number; size: number }[]>([])

  useEffect(() => {
    const newStars = Array.from({ length: 50 }).map((_, i) => ({
      id: i,
      top: Math.random() * 100,
      left: Math.random() * 100,
      delay: Math.random() * 5,
      size: Math.random() * 3 + 1
    }))
    setStars(newStars)
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {stars.map(s => (
        <div
          key={s.id}
          className="absolute bg-white rounded-full animate-twinkle opacity-70 shadow-[0_0_5px_rgba(255,255,255,0.8)]"
          style={{
            top: `${s.top}%`,
            left: `${s.left}%`,
            width: `${s.size}px`,
            height: `${s.size}px`,
            animationDelay: `${s.delay}s`
          }}
        />
      ))}
    </div>
  )
}
