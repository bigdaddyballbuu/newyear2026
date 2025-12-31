import { useEffect, useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import { supabase } from './supabase'
import Navbar from './components/Navbar'
import Fireworks from './components/Fireworks'
import StarDust from './components/StarDust'
import MountainBackground from './components/MountainBackground'
import SkyMessage from './components/SkyMessage'
import WishModal from './components/WishModal'
import type { Wish } from './types'

// Pages
import HomePage from './pages/HomePage'
import CommunityPage from './pages/CommunityPage'
import SharePage from './pages/SharePage'

import MusicPlayer from './components/MusicPlayer'

export default function App() {
  const [lanterns, setLanterns] = useState<Wish[]>([
    { id: '1', message: 'Happy New Year! 🎉', created_at: new Date().toISOString() },
    { id: '2', message: 'ขอให้ปีหน้าใจดีกับทุกคนเลย', created_at: new Date().toISOString() },
    { id: '3', message: 'Wishing for peace and love ✨', created_at: new Date().toISOString() },
    { id: '4', message: 'สอบผ่านทุกวิชา สาธุ', created_at: new Date().toISOString() },
    { id: '5', message: 'ถูกหวยรางวัลที่ 1 เพี้ยง!', created_at: new Date().toISOString() }
  ])
  const [selectedWish, setSelectedWish] = useState<Wish | null>(null)

  useEffect(() => {
    // Load initial lanterns (optional, or just listen for new ones)
    supabase.from('wishes').select('*').order('created_at', { ascending: false }).limit(30).then(r => r.data && setLanterns(r.data))

    const channel = supabase
      .channel('global_lanterns')
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'wishes' }, (payload: any) => {
        setLanterns(prev => [...prev, payload.new as Wish])
      })
      .subscribe()

    return () => { supabase.removeChannel(channel) }
  }, [])

  return (
    <div className="min-h-screen relative overflow-hidden text-white font-sans bg-black">
      <MusicPlayer />
      {/* Global Backgrounds */}
      <MountainBackground />
      <StarDust />
      <Fireworks />
      
      {/* Global Sky Messages (Floating Friends) */}
      {lanterns.map(l => (
        <SkyMessage 
          key={l.id + Math.random()} 
          text={l.message} 
          image={l.image_url} 
          onClick={() => setSelectedWish(l)}
        />
      ))}

      {/* Wish Modal */}
      {selectedWish && (
        <WishModal 
          text={selectedWish.message} 
          image={selectedWish.image_url} 
          onClose={() => setSelectedWish(null)} 
        />
      )}

      {/* Navigation */}
      <Navbar />

      {/* Routing */}
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/community" element={<CommunityPage />} />
        <Route path="/share" element={<SharePage />} />
      </Routes>
    </div>
  )
}

