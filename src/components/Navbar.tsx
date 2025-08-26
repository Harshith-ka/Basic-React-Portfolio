import { useState } from 'react'
import { Menu, X } from 'lucide-react'

const NAV_ITEMS = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Achievements", href: "#achievements" },
  { label: "Contact", href: "#contact" },
]

export const Navbar = () => {
  const [open, setOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white/80 backdrop-blur-sm shadow-md">
      <div className="max-w-4xl mx-auto px-4 flex items-center justify-between h-16">
        <a href="#hero" className="font-bold text-xl text-blue-700 tracking-wide">Harry K</a>
        <div className="hidden md:flex gap-8">
          {NAV_ITEMS.map(item => (
            <a
              key={item.label}
              href={item.href}
              className="text-gray-700 hover:text-blue-700 transition font-medium"
            >
              {item.label}
            </a>
          ))}
        </div>
        <button
          className="md:hidden text-blue-700"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>
      <div
        className={`md:hidden bg-white/90 backdrop-blur-sm transition-all duration-300 absolute w-full left-0 shadow-lg ${
          open ? "top-16 opacity-100 pointer-events-auto" : "top-8 opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex flex-col px-8 py-4 gap-4">
          {NAV_ITEMS.map(item => (
            <a
              key={item.label}
              href={item.href}
              className="text-gray-700 hover:text-blue-700 font-medium transition"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  )
}