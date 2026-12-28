import { asset } from '../asset'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, Menu, ShoppingBag, X } from 'lucide-react'

const LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Menus', href: '#menu' },
  { label: 'Our Story', href: '#story' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar({ bagCount = 0 }) {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-cream-100 md:bg-cream-100/95 md:backdrop-blur-md border-b-2 border-brand-950/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 sm:h-20 flex items-center justify-between">
        {/* Real GOHANBLOC Wordmark Logo */}
        <a href="#home" className="flex items-center group" aria-label="GOHANBLOC Home">
          <img
            src={asset('/brand/gohan-wordmark-navy.png')}
            alt="GOHANBLOC"
            className="h-7 sm:h-9 w-auto object-contain blend-photo group-hover:scale-105 transition-transform"
          />
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-extrabold uppercase tracking-[0.14em] text-ink hover:text-brand-700 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <a
            href="#menu"
            className="relative p-2 rounded-full hover:bg-brand-100 text-brand-900 transition-colors"
            aria-label="Menu Bag"
          >
            <ShoppingBag size={20} />
            {bagCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-amberpop text-cream-50 text-[10px] font-bold flex items-center justify-center">
                {bagCount}
              </span>
            )}
          </a>

          <a
            href="#menu"
            className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-brand-700 text-cream-50 text-xs font-extrabold uppercase tracking-[0.12em] shadow-pop-sm hover:bg-brand-800 hover:translate-y-[1px] transition-all"
          >
            Order Now <ArrowRight size={14} />
          </a>

          <button
            onClick={() => setOpen((v) => !v)}
            className="md:hidden p-2.5 -mr-2.5 touch-manipulation text-brand-900"
            aria-label="Toggle Menu"
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {open && (
          <motion.nav
            // Do not animate height: measuring 'auto' restores the scroll position
            // and cancels the jump to the tapped section
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, transition: { duration: 0.15 } }}
            className="md:hidden absolute inset-x-0 top-full bg-cream-100 border-b-2 border-brand-950/15 shadow-lg"
          >
            <div className="px-6 py-2 flex flex-col">
              {LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 touch-manipulation text-sm font-extrabold uppercase tracking-[0.14em] text-ink active:text-brand-700 hover:text-brand-700"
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
