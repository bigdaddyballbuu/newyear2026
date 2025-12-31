import { useEffect } from 'react'

interface WishModalProps {
  text: string
  image?: string
  onClose: () => void
}

export default function WishModal({ text, image, onClose }: WishModalProps) {
  useEffect(() => {
    // Prevent scrolling behind modal
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = 'unset' }
  }, [])

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300"
        onClick={onClose}
      />

      {/* Modal Content */}
      <div className="relative z-10 w-full max-w-md bg-[#1e1b4b] border border-orange-500/30 rounded-3xl p-1 shadow-[0_0_50px_rgba(251,146,60,0.3)] animate-float transform scale-100 transition-all">
        <div className="bg-[#0f172a] rounded-[1.4rem] p-6 lg:p-8 flex flex-col items-center text-center overflow-hidden relative">
          
          {/* Decorative Glows */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/10 blur-[40px] rounded-full"></div>
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-purple-500/10 blur-[40px] rounded-full"></div>

          {/* Large Image Display */}
          {image && (
            <div className="w-full h-64 mb-6 rounded-2xl overflow-hidden border border-white/10 shadow-lg relative group">
              <img src={image} alt="Memory" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
            </div>
          )}

          {/* Message Text */}
          <div className="mb-8 relative">
             <span className="text-4xl absolute -top-4 -left-2 opacity-20">❝</span>
             <p className="text-xl md:text-2xl text-white/90 font-light leading-relaxed font-sans px-4">
               {text}
             </p>
             <span className="text-4xl absolute -bottom-8 -right-2 opacity-20">❞</span>
          </div>

          <div className="w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent mb-6"></div>

          <button 
            onClick={onClose}
            className="px-8 py-3 bg-white/5 hover:bg-white/10 text-white border border-white/10 hover:border-orange-500/50 rounded-full transition-all duration-300 flex items-center gap-2 group"
          >
            <span>ปิดหน้าต่าง</span>
          </button>
        </div>
      </div>
    </div>
  )
}
