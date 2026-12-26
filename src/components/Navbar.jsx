import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const LINKS = [
  { label: 'Beranda', href: '#beranda' },
  { label: 'Filosofi', href: '#filosofi' },
  { label: 'Menu 3D', href: '#menu' },
  { label: 'Combo', href: '#combo-highlight' },
  { label: 'Kunjungi', href: '#kunjungi' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-dongker-950/85 backdrop-blur-md border-b border-washi-100/10 py-3.5'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between">
        {/* Brand */}
        <a href="#beranda" className="flex items-center gap-3 group">
          <div className="hanko-seal w-9 h-9 rounded-sm flex items-center justify-center font-display text-xs tracking-tight leading-none select-none transition-transform duration-300 group-hover:scale-105">
            飯塊
          </div>
          <div className="leading-none">
            <span className="block font-display text-lg tracking-[0.16em] text-washi-50 font-semibold">
              GOHAN BLOC
            </span>
            <span className="block text-[10px] tracking-[0.28em] text-brass/90 uppercase mt-1">
              Coffee &amp; Kitchen
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs uppercase tracking-[0.22em] text-washi-200/80 hover:text-brass transition-colors relative after:content-[''] after:absolute after:-bottom-1.5 after:left-0 after:w-0 after:h-[1px] after:bg-brass hover:after:w-full after:transition-all"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#menu"
            className="px-5 py-2.5 rounded-sm border border-brass/50 text-xs uppercase tracking-[0.2em] text-brass hover:bg-brass hover:text-dongker-950 transition-all duration-300"
          >
            Jelajahi Menu
          </a>
        </nav>

        {/* Mobile Toggle */}
        <button
          onClick={() => setOpen((v) => !v)}
          className="md:hidden p-2 text-washi-100 hover:text-brass transition-colors"
          aria-label="Toggle Menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-dongker-900/98 backdrop-blur-lg border-b border-washi-100/10 overflow-hidden"
          >
            <div className="px-6 py-6 flex flex-col gap-4">
              {LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="text-sm uppercase tracking-[0.2em] text-washi-100/90 hover:text-brass py-1"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
