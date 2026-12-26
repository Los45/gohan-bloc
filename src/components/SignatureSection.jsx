import { motion } from 'framer-motion'
import { ArrowRight, Plus } from 'lucide-react'
import { SIGNATURE_PICKS } from '../data/menuData'

export default function SignatureSection({ onAddToBag }) {
  return (
    <section id="signature" className="relative isolate bg-brand-700 text-cream-50">
      {/* Three precise, seamless SVG wave layers; decorative and non-interactive. */}
      <div aria-hidden="true" className="signature-wave-field absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <svg className="signature-wave signature-wave-one" viewBox="0 0 2715 800" preserveAspectRatio="none">
          <g className="signature-wave-drift signature-wave-drift-right">
            <g className="signature-wave-bob">
              <path d="M0 240 C180 218 360 218 540 240 C600 262 660 262 720 240 C900 218 1080 218 1260 240 C1320 262 1380 262 1440 240 C1620 218 1800 218 1980 240 C2040 262 2100 262 2160 240 L2160 800 L0 800 Z" fill="#05409f" opacity=".28" />
            </g>
          </g>
        </svg>
        <svg className="signature-wave signature-wave-two" viewBox="0 0 2315 800" preserveAspectRatio="none">
          <g className="signature-wave-drift signature-wave-drift-left">
            <g className="signature-wave-bob signature-wave-bob-delayed">
              <path d="M0 400 C130 381 260 381 390 400 C433 419 477 419 520 400 C650 381 780 381 910 400 C953 419 997 419 1040 400 C1170 381 1300 381 1430 400 C1473 419 1517 419 1560 400 C1690 381 1820 381 1950 400 C1993 419 2037 419 2080 400 L2080 800 L0 800 Z" fill="#0841a6" opacity=".25" />
            </g>
          </g>
        </svg>
        <svg className="signature-wave signature-wave-three" viewBox="0 0 2555 800" preserveAspectRatio="none">
          <g className="signature-wave-drift signature-wave-drift-right-slow">
            <g className="signature-wave-bob signature-wave-bob-third">
              <path d="M0 560 C160 543 320 543 480 560 C533 577 587 577 640 560 C800 543 960 543 1120 560 C1173 577 1227 577 1280 560 C1440 543 1600 543 1760 560 C1813 577 1867 577 1920 560 C2080 543 2240 543 2400 560 C2453 577 2507 577 2560 560 L2560 800 L0 800 Z" fill="#0c46ac" opacity=".23" />
            </g>
          </g>
        </svg>
      </div>
      {/* Top Organic Wave */}
      <div className="relative z-10 h-12 sm:h-20 -mt-1 overflow-hidden leading-none">
        <svg aria-hidden="true" viewBox="0 0 2795 90" className="signature-edge-svg signature-edge-top" preserveAspectRatio="none">
          <g className="signature-edge-drift-top">
            <g className="signature-edge-bob-top">
              <path d="M0 45 C190 37 380 37 570 45 C640 53 710 53 760 45 C950 37 1140 37 1330 45 C1400 53 1470 53 1520 45 C1710 37 1900 37 2090 45 C2150 53 2220 53 2280 45 L2280 0 H0 Z" fill="#fef6e6" />
            </g>
          </g>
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
      <div className="relative z-10 h-12 sm:h-20 -mb-1 overflow-hidden leading-none">
        <svg aria-hidden="true" viewBox="0 0 2635 90" className="signature-edge-svg signature-edge-bottom" preserveAspectRatio="none">
          <g className="signature-edge-drift-bottom">
            <g className="signature-edge-bob-bottom">
              <path d="M0 45 C170 36 340 36 510 45 C567 54 623 54 680 45 C850 36 1020 36 1190 45 C1247 54 1303 54 1360 45 C1530 36 1700 36 1870 45 C1927 54 1983 54 2040 45 L2040 90 H0 Z" fill="#fef6e6" />
            </g>
          </g>
        </svg>
      </div>
    </section>
  )
}
