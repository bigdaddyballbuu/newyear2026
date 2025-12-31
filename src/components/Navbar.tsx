import { NavLink } from 'react-router-dom'

export default function Navbar() {
  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `px-6 py-2 rounded-full transition-all duration-300 font-medium ${
      isActive
        ? 'bg-gradient-to-r from-pink-500 to-purple-500 text-white shadow-lg shadow-pink-500/30 ring-2 ring-white/20'
        : 'text-slate-300 hover:text-white hover:bg-white/10'
    }`

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center py-6 px-4 pointer-events-none">
      <div className="bg-black/30 backdrop-blur-xl border border-white/10 rounded-full p-2 flex gap-2 pointer-events-auto shadow-2xl">
        <NavLink to="/" className={linkClass}>
          🏠 หน้าหลัก
        </NavLink>
        <NavLink to="/community" className={linkClass}>
          🌏 ชุมชน
        </NavLink>
        <NavLink to="/share" className={linkClass}>
          ✨ ส่งคำอวยพร
        </NavLink>
      </div>
    </nav>
  )
}
