import { useState, useRef, useEffect } from 'react'

export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false)
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [hasInteracted, setHasInteracted] = useState(false)

  const togglePlay = () => {
    if (!audioRef.current) return
    
    if (isPlaying) {
      audioRef.current.pause()
    } else {
      const playPromise = audioRef.current.play()
      if (playPromise !== undefined) {
        playPromise.catch(error => {
          console.log("Audio play failed:", error)
          // Usually means user hasn't interacted yet
        })
      }
    }
    setIsPlaying(!isPlaying)
    setHasInteracted(true)
  }

  // Effect to try auto-playing lightly or handling state
  useEffect(() => {
    audioRef.current = new Audio('/music.mp3')
    audioRef.current.loop = true
    audioRef.current.volume = 0.5

    return () => {
        if(audioRef.current) {
            audioRef.current.pause()
            audioRef.current = null
        }
    }
  }, [])

  return (
    <div className="fixed bottom-6 right-6 z-50 pointer-events-auto">
      <button 
        onClick={togglePlay}
        className={`w-12 h-12 rounded-full border border-pink-500/30 backdrop-blur-md flex items-center justify-center transition-all duration-500 shadow-[0_0_15px_rgba(236,72,153,0.3)]
          ${isPlaying ? 'bg-pink-500/20 rotate-180 scale-110' : 'bg-black/40 hover:bg-pink-500/10'}
        `}
      >
        {isPlaying ? (
           // Pause Icon
           <span className="text-xl animate-pulse">⏸</span>
        ) : (
           // Play Icon (Music Note)
           <span className={`text-xl ${!hasInteracted ? 'animate-bounce' : ''}`}>🎵</span>
        )}
      </button>
      
      {/* Visualizer Ring (decoration) */}
      {isPlaying && (
         <div className="absolute inset-0 rounded-full border border-pink-500/20 animate-ping opacity-20 pointer-events-none"></div>
      )}
    </div>
  )
}
