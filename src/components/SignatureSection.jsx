import { motion } from 'framer-motion'
import { ArrowRight, Plus } from 'lucide-react'
import { SIGNATURE_PICKS } from '../data/menuData'

export default function SignatureSection({ onAddToBag }) {
  return (
    <section id="signature" className="relative isolate bg-brand-700 text-cream-50">
      {/* Subtle animated ocean-wave background. Decorative only; content stays above it. */}
      <div aria-hidden="true" className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <motion.svg
          viewBox="0 0 2880 800"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-[200%]"
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 34, ease: 'linear', repeat: Infinity, repeatType: 'reverse' }}
        >
          <path
            d="M0 250 C180 170 360 330 540 250 S900 170 1080 250 S1440 330 1620 250 S1980 170 2160 250 S2520 330 2700 250 S2880 210 2880 250 L2880 800 L0 800 Z"
            fill="#0B4CC0"
            opacity="0.22"
          />
          <path
            d="M0 420 C180 340 360 500 540 420 S900 340 1080 420 S1440 500 1620 420 S1980 340 2160 420 S2520 500 2700 420 S2880 380 2880 420 L2880 800 L0 800 Z"
            fill="#002B82"
            opacity="0.20"
          />
        </motion.svg>
        <motion.svg
          viewBox="0 0 2880 800"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-[200%]"
          animate={{ x: ['-50%', '0%'] }}
          transition={{ duration: 46, ease: 'linear', repeat: Infinity, repeatType: 'reverse' }}
        >
          <path
            d="M0 560 C180 480 360 640 540 560 S900 480 1080 560 S1440 640 1620 560 S1980 480 2160 560 S2520 640 2700 560 S2880 520 2880 560 L2880 800 L0 800 Z"
            fill="#2C68D0"
            opacity="0.16"
          />
        </motion.svg>
      </div>
      {/* Top Organic Wave */}
      <div className="relative z-10 leading-none -mt-1">
        <svg viewBox="0 0 1440 90" className="w-full h-12 sm:h-20 block" preserveAspectRatio="none">
          <path
            d="M0,0 L1440,0 L1440,42 C1260,92 1080,8 900,48 C720,88 540,12 360,52 C180,92 60,26 0,48 Z"
            fill="#FFF6E6"
          />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 pt-6 pb-14">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-block font-display font-bold uppercase text-xs tracking-[0.2em] text-cream-50 bg-brand-950/50 border border-cream-50/25 px-4 py-1.5 rounded-full mb-4">
            Signature Picks
          </span>
          <h2 className="font-display font-bold uppercase text-4xl sm:text-5xl lg:text-6xl leading-[0.95] text-cream-50">
            The Ones Everyone Talks About
          </h2>
          <p className="text-sm text-cream-100/85 mt-3">
            Crowds favorite. Exact price from Gohan Bloc menu.
          </p>
        </div>

        {/* 3 Arch Cream Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-end">
          {SIGNATURE_PICKS.map((item, idx) => {
            const isCenter = idx === 1
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className={`relative arch-card bg-cream-50 text-ink border-[3px] border-brand-950 shadow-pop p-6 pt-8 text-center flex flex-col justify-between ${
                  isCenter ? 'md:-mt-6 md:pb-8' : ''
                }`}
              >
                {item.badge && (
                  <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-amberpop text-cream-50 font-display font-bold text-xs uppercase tracking-wider px-4 py-1 rounded-full border-2 border-brand-950 shadow-pop-sm -rotate-3">
                    {item.badge}
                  </span>
                )}

                {/* Product Photo */}
                <div className="h-44 sm:h-48 w-full flex items-center justify-center mb-4">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="max-h-full max-w-full object-contain rounded-2xl blend-photo transition-transform duration-300 hover:scale-105"
                  />
                </div>

                <div>
                  <h3 className="font-display font-bold text-2xl text-brand-900">
                    {item.name}
                  </h3>
                  <p className="text-xs text-ink-soft leading-relaxed mt-2 min-h-[40px]">
                    {item.desc}
                  </p>
                  <p className="font-display font-bold text-3xl text-brand-700 mt-4">
                    {item.price}
                  </p>
                  <button
                    type="button"
                    onClick={() => onAddToBag(item)}
                    className="mt-4 w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-full bg-brand-700 text-cream-50 text-xs font-extrabold uppercase tracking-[0.12em] hover:bg-amberpop transition-colors"
                  >
                    <Plus size={15} /> Add to Bag
                  </button>
                </div>
              </motion.article>
            )
          })}
        </div>

        <div className="mt-12 text-center">
          <a
            href="#menu"
            className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-cream-50 text-brand-900 font-extrabold text-xs uppercase tracking-[0.12em] shadow-pop hover:bg-amberpop hover:text-cream-50 transition-all"
          >
            Explore Full Menu <ArrowRight size={14} />
          </a>
        </div>
      </div>

      {/* Bottom Organic Wave */}
      <div className="relative z-10 leading-none -mb-1">
        <svg viewBox="0 0 1440 90" className="w-full h-12 sm:h-20 block" preserveAspectRatio="none">
          <path
            d="M0,48 C180,0 360,90 540,42 C720,0 900,88 1080,44 C1260,0 1380,68 1440,36 L1440,90 L0,90 Z"
            fill="#FFF6E6"
          />
        </svg>
      </div>
    </section>
  )
}
