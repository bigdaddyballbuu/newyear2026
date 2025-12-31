import { useState } from 'react'
import { supabase } from '../supabase'
import { gifts } from '../data/gifts'
import GiftModal from '../components/GiftModal'

export default function SharePage() {
  const [message, setMessage] = useState('')
  const [file, setFile] = useState<File | null>(null)
  const [isUploading, setIsUploading] = useState(false)
  const [gift, setGift] = useState<string | null>(null)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0]
      setFile(selectedFile)
      setPreviewUrl(URL.createObjectURL(selectedFile))
    }
  }

  async function submitWish() {
    if (!message.trim()) return
    setIsUploading(true)
    
    let imageUrl = null

    try {
      if (file) {
        const fileExt = file.name.split('.').pop()
        const fileName = `${Date.now()}.${fileExt}`
        const { error: uploadError } = await supabase.storage
          .from('images')
          .upload(fileName, file)

        if (!uploadError) {
          const { data } = supabase.storage.from('images').getPublicUrl(fileName)
          imageUrl = data.publicUrl
        } else {
             console.error('Upload Error:', uploadError)
        }
      }

      const { error: insertError } = await supabase
        .from('wishes')
        .insert([{ message, image_url: imageUrl }])

      if (insertError) throw insertError

      setMessage('')
      setFile(null)
      setPreviewUrl(null)
      setGift(gifts[Math.floor(Math.random() * gifts.length)])
    } catch (err) {
      console.error(err)
    } finally {
      setIsUploading(false)
    }
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-[90vh] px-4 relative z-20 pt-20">
      <div className="text-center mb-8">
        <h2 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-300 via-purple-300 to-indigo-300 drop-shadow-lg mb-2">
          ✨ ส่งความสุขให้กัน
        </h2>
        <p className="text-slate-400 font-light">เพราะคำอวยพรของคุณ คือกำลังใจของใครบางคน</p>
      </div>

      <div className="w-full max-w-lg bg-black/40 backdrop-blur-2xl p-8 rounded-[2.5rem] border border-white/10 shadow-[0_0_60px_rgba(0,0,0,0.4)] relative group overflow-hidden transition-all duration-500 hover:shadow-[0_0_80px_rgba(236,72,153,0.15)]">
        {/* Decorative Gradients */}
        <div className="absolute top-0 right-0 w-40 h-40 bg-purple-500/20 blur-[50px] rounded-full pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-40 h-40 bg-pink-500/20 blur-[50px] rounded-full pointer-events-none"></div>

        <div className="relative z-10">
            <textarea
            className="w-full p-6 rounded-2xl bg-white/5 text-white placeholder-slate-500 border border-white/10 focus:outline-none focus:ring-2 focus:ring-pink-400/50 focus:border-transparent transition-all resize-none text-lg leading-relaxed shadow-inner"
            placeholder="เขียนคำอวยพรของคุณที่นี่..."
            rows={5}
            value={message}
            onChange={e => setMessage(e.target.value)}
          />
          
          {/* Image Preview */}
          {previewUrl && (
            <div className="mt-4 relative rounded-xl overflow-hidden border border-white/10 shadow-lg">
              <img src={previewUrl} alt="Preview" className="w-full h-32 object-cover" />
              <button 
                onClick={() => { setFile(null); setPreviewUrl(null); }}
                className="absolute top-2 right-2 bg-black/50 hover:bg-red-500/80 text-white p-1 rounded-full backdrop-blur-sm transition"
              >
                ✕
              </button>
            </div>
          )}
          
          <div className="mt-6 flex items-center justify-between gap-4">
            <label className="cursor-pointer flex-shrink-0 group flex items-center gap-3 px-5 py-3 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 transition-all hover:border-pink-500/30">
              <div className="bg-gradient-to-br from-pink-500 to-purple-600 w-8 h-8 rounded-lg flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                📷
              </div>
              <span className="text-sm text-slate-300 group-hover:text-white transition hidden sm:inline">
                {file ? 'เปลี่ยนรูป' : 'เพิ่มบรรยากาศของคุณ'}
              </span>
              <input 
                type="file" 
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />
            </label>

            <button
              onClick={submitWish}
              disabled={isUploading || !message.trim()}
              className="flex-grow relative overflow-hidden group bg-gradient-to-r from-pink-600 via-purple-600 to-indigo-600 hover:from-pink-500 hover:via-purple-500 hover:to-indigo-500 text-white font-bold py-3.5 px-8 rounded-2xl shadow-[0_0_20px_rgba(236,72,153,0.3)] transform hover:-translate-y-0.5 transition-all duration-300 disabled:opacity-50 disabled:transform-none disabled:shadow-none"
            >
              <div className="absolute inset-0 bg-white/20 group-hover:bg-white/30 transition-all duration-300 opacity-0 group-hover:opacity-100"></div>
              <span className="relative z-10 flex items-center justify-center gap-2 text-lg tracking-wide">
                {isUploading ? '🚀 กำลังส่ง...' : <>ส่งคำอวยพร <span className="animate-bounce">🎉</span></>}
              </span>
            </button>
          </div>
        </div>
      </div>
      
      {gift && <GiftModal text={gift} onClose={() => setGift(null)} />}
    </div>
  )
}
