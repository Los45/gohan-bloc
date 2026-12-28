import { asset } from '../asset'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

const MARQUEE_ITEMS = [
  'Bold Flavor',
  'Real Mood',
  'Smashzilla',
  'Gohan Aren',
  'Kyoto Matcha',
  'Kuro Beef',
  'Big Fries',
  'Good Mood Only',
]

export default function HeroSection() {
  return (
    <section id="home" className="relative bg-brand-700 text-cream-50 overflow-hidden">
      {/* Subtle radial glow */}
      <div className="hidden md:block pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[520px] rounded-full bg-brand-500/40 blur-[110px]" />

      {/* Same glow for phones as a gradient, without the expensive blur filter */}
      <div className="md:hidden pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(ellipse_at_50%_35%,rgba(43,90,158,0.45),transparent_70%)]" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 pt-10 sm:pt-14 pb-12 sm:pb-16">
        {/* Giant Stacked Title */}
        <div className="text-center select-none relative">
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
            className="font-display font-bold uppercase text-5xl sm:text-7xl lg:text-[6.2rem] xl:text-[7rem] leading-[0.9] tracking-tight text-cream-50"
          >
            BOLD FLAVOR
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08 }}
            className="font-display font-bold uppercase text-5xl sm:text-7xl lg:text-[6.2rem] xl:text-[7rem] leading-[0.92] tracking-tight text-stroke-cream"
          >
            REAL MOOD
          </motion.p>
        </div>

        {/* Center Hero Composition */}
        <div className="mt-6 lg:-mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Copy & Buttons */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.16 }}
            className="lg:col-span-4 order-2 lg:order-1 space-y-5 text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2.5 bg-cream-50/15 border border-cream-50/30 rounded-full px-3.5 py-1.5 backdrop-blur-sm">
              <span className="font-display font-extrabold text-[11px] uppercase tracking-[0.14em] text-amberpop-light">
                #1 Smashed Burger in K-Town
              </span>
            </div>
            <p className="text-sm sm:text-base text-cream-100/90 leading-relaxed max-w-sm mx-auto lg:mx-0">
              Burger smash, kopi creamy, rice bowl hangat, dan snack renyah — diracik segar
              setiap hari di <strong className="text-amberpop-light">GOHANBLOC</strong>.
            </p>
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
              <a
                href="#menu"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-cream-100 text-brand-900 font-extrabold text-xs uppercase tracking-[0.12em] shadow-pop hover:bg-amberpop hover:text-cream-50 transition-all"
              >
                Get Yours Now <ArrowRight size={15} />
              </a>
              <a
                href="#signature"
                className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full border-2 border-cream-100/40 text-cream-50 font-bold text-xs uppercase tracking-[0.12em] hover:border-cream-100 hover:bg-cream-100/10 transition-all"
              >
                Explore Menu →
              </a>
            </div>
          </motion.div>

          {/* Center Hero Burger Photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.12 }}
            className="lg:col-span-4 order-1 lg:order-2 relative flex justify-center"
          >
            {/* Cream blob frame for crisp integration with white-bg product photo */}
            <div className="relative w-72 h-72 sm:w-80 sm:h-80 lg:w-[360px] lg:h-[360px] rounded-[42%_58%_54%_46%/48%_44%_56%_52%] bg-cream-50 p-5 shadow-2xl border-4 border-brand-950 flex items-center justify-center animate-float-slow">
              <div className="absolute inset-0 overflow-hidden rounded-[42%_58%_54%_46%/48%_44%_56%_52%]">
                <img
                  src={asset('/menu/items/smashzilla.jpg')}
                  alt="Smashzilla Double Beef Burger Gohan Bloc"
                  className="absolute inset-5 h-[calc(100%-2.5rem)] w-[calc(100%-2.5rem)] object-contain blend-photo"
                />
              </div>

              {/* Top-Right Official Gohan Bloc Badge Sticker */}
              <div className="absolute -top-6 -right-4 w-24 sm:w-32 rotate-6 drop-shadow-[0_6px_10px_rgba(9,28,58,0.35)]">
                <img
                  src={asset('/brand/gohan-badge.png')}
                  alt="Gohan Bloc #1 Smashed Burger in K-Town"
                  className="w-full h-auto block"
                />
              </div>

              {/* Bottom-Left Circular Stamp */}
              <div className="absolute -bottom-4 -left-3 w-20 h-20 rounded-full bg-cream-50 border-[3px] border-brand-950 shadow-pop-sm flex flex-col items-center justify-center text-brand-700 font-display font-bold -rotate-12">
                <span className="text-[9px] uppercase tracking-wider text-amberpop-dark">
                  Best
                </span>
                <span className="text-sm leading-none">45K</span>
                <span className="text-[8px] uppercase tracking-wider">Seller</span>
              </div>
            </div>
          </motion.div>

          {/* Right Mini Highlight Card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.24 }}
            className="lg:col-span-4 order-3 flex justify-center lg:justify-end"
          >
            <a
              href="#menu"
              className="group flex items-center gap-3.5 bg-cream-50 text-ink rounded-full p-2.5 pr-6 border-2 border-brand-950 shadow-pop hover:-translate-y-1 transition-all max-w-xs"
            >
              <div className="w-14 h-14 rounded-full bg-cream-100 border border-brand-950/15 overflow-hidden shrink-0 flex items-center justify-center p-1">
                <img
                  src={asset('/menu/items/gohan-aren.jpg')}
                  alt="Gohan Aren"
                  className="w-full h-full object-contain blend-photo"
                />
              </div>
              <div>
                <p className="font-display font-bold text-sm text-brand-900 group-hover:text-brand-600 transition-colors">
                  Gohan Aren · 18K
                </p>
                <p className="text-xs text-ink-soft leading-snug">
                  The mood brightener!
                </p>
              </div>
            </a>
          </motion.div>
        </div>
      </div>

      {/* Bottom Marquee Ribbon */}
      <div className="relative bg-brand-950 border-y-2 border-brand-950 py-3.5 overflow-hidden">
        <div className="animate-marquee flex items-center gap-8">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((word, idx) => (
            <span
              key={idx}
              className="inline-flex items-center gap-8 font-display font-semibold text-base sm:text-lg tracking-wide text-cream-100 whitespace-nowrap"
            >
              {word}
              <span className="w-2 h-2 rounded-full bg-amberpop inline-block" />
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
