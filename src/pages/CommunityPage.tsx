import { useEffect, useState } from 'react'
import { supabase } from '../supabase'
import type { Wish } from '../types'

export default function CommunityPage() {
  const [wishes, setWishes] = useState<Wish[]>([])

  useEffect(() => {
    // Initial fetch
    supabase.from('wishes').select('*').order('created_at', { ascending: false }).then(r => r.data && setWishes(r.data))

    // Realtime subscription (local to this page to keep it updated)
    const channel = supabase
      .channel('community_wishes')
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'wishes' }, (payload: any) => {
        setWishes(prev => [payload.new as Wish, ...prev])
      })
      .subscribe()

    return () => { supabase.removeChannel(channel) }
  }, [])

  return (
    <div className="flex flex-col items-center min-h-screen px-4 pb-20 pt-32 relative z-20">
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-slate-400 drop-shadow-lg mb-4">
          🌏 ชุมชนคนอวยพร
        </h2>
        <p className="text-slate-400 font-light">
          รวมความรู้สึกดีๆ ที่ส่งให้กันในวันปีใหม่
        </p>
      </div>
      
      {wishes.length === 0 ? (
        <div className="flex flex-col items-center justify-center p-20 bg-white/5 backdrop-blur-sm rounded-3xl border border-dashed border-white/20 text-slate-400">
          <div className="text-6xl mb-4 opacity-50">📭</div>
          <p>ยังไม่มีคำอวยพร เป็นคนแรกเลยไหม?</p>
        </div>
      ) : (
        <div className="w-full max-w-7xl columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-6 space-y-6">
          {wishes.map(w => (
            <div key={w.id} className="break-inside-avoid group relative bg-black/40 backdrop-blur-xl rounded-2xl p-5 border border-white/10 hover:border-pink-500/50 hover:bg-slate-900/80 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_10px_40px_-10px_rgba(236,72,153,0.3)]">
              {w.image_url && (
                <div className="mb-4 rounded-xl overflow-hidden bg-black/20 relative group-hover:ring-2 ring-pink-500/20 transition">
                  <img loading="lazy" src={w.image_url} alt="Wish attachment" className="w-full object-cover transform group-hover:scale-110 transition duration-700" />
                </div>
              )}
              <p className="text-white/90 font-light text-lg leading-relaxed break-words font-sans">{w.message}</p>
              <div className="mt-4 pt-4 border-t border-white/5 flex justify-between items-center text-xs text-slate-400">
                <span className="flex items-center gap-1">✨ <span className="opacity-50">ทั่วไป</span></span>
                <span className="font-mono text-slate-500 tracking-wider mix-blend-plus-lighter">
                  {new Date(w.created_at).toLocaleTimeString('th-TH', { timeZone: 'Asia/Bangkok', hour: '2-digit', minute:'2-digit' })}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
