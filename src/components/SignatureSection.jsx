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
              <path d="M0 240 C0 228 90 218 180 218 C270 218 360 228 360 240 C360 252 450 262 540 262 C630 262 720 252 720 240 C720 228 810 218 900 218 C990 218 1080 228 1080 240 C1080 252 1170 262 1260 262 C1350 262 1440 252 1440 240 C1440 228 1530 218 1620 218 C1710 218 1800 228 1800 240 C1800 252 1890 262 1980 262 C2070 262 2160 252 2160 240 L2160 800 L0 800 Z" fill="#05409f" />
            </g>
          </g>
        </svg>
        <svg className="signature-wave signature-wave-two" viewBox="0 0 2315 800" preserveAspectRatio="none">
          <g className="signature-wave-drift signature-wave-drift-left">
            <g className="signature-wave-bob signature-wave-bob-delayed">
              <path d="M0 400 C0 390 65 381 130 381 C195 381 260 390 260 400 C260 410 325 419 390 419 C455 419 520 410 520 400 C520 390 585 381 650 381 C715 381 780 390 780 400 C780 410 845 419 910 419 C975 419 1040 410 1040 400 C1040 390 1105 381 1170 381 C1235 381 1300 390 1300 400 C1300 410 1365 419 1430 419 C1495 419 1560 410 1560 400 C1560 390 1625 381 1690 381 C1755 381 1820 390 1820 400 C1820 410 1885 419 1950 419 C2015 419 2080 410 2080 400 L2080 800 L0 800 Z" fill="#0841a6" />
            </g>
          </g>
        </svg>
        <svg className="signature-wave signature-wave-three" viewBox="0 0 2555 800" preserveAspectRatio="none">
          <g className="signature-wave-drift signature-wave-drift-right-slow">
            <g className="signature-wave-bob signature-wave-bob-third">
              <path d="M0 560 C0 551 80 543 160 543 C240 543 320 551 320 560 C320 569 400 577 480 577 C560 577 640 569 640 560 C640 551 720 543 800 543 C880 543 960 551 960 560 C960 569 1040 577 1120 577 C1200 577 1280 569 1280 560 C1280 551 1360 543 1440 543 C1520 543 1600 551 1600 560 C1600 569 1680 577 1760 577 C1840 577 1920 569 1920 560 C1920 551 2000 543 2080 543 C2160 543 2240 551 2240 560 C2240 569 2320 577 2400 577 C2480 577 2560 569 2560 560 L2560 800 L0 800 Z" fill="#0c46ac" />
            </g>
          </g>
        </svg>
      </div>
      {/* Top Organic Wave */}
      <div className="relative z-10 h-12 sm:h-20 -mt-1 overflow-hidden leading-none">
        <svg aria-hidden="true" viewBox="0 0 2795 90" className="signature-edge-svg signature-edge-top" preserveAspectRatio="none">
          <g className="signature-edge-drift-top">
            <g className="signature-edge-bob-top">
              <path d="M0 45 C0 41 95 37 190 37 C285 37 380 41 380 45 C380 49 475 53 570 53 C665 53 760 49 760 45 C760 41 855 37 950 37 C1045 37 1140 41 1140 45 C1140 49 1235 53 1330 53 C1425 53 1520 49 1520 45 C1520 41 1615 37 1710 37 C1805 37 1900 41 1900 45 C1900 49 1995 53 2090 53 C2185 53 2280 49 2280 45 L2280 0 H0 Z" fill="#fef6e6" />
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
              <path d="M0 45 C0 40.5 85 36 170 36 C255 36 340 40.5 340 45 C340 49.5 425 54 510 54 C595 54 680 49.5 680 45 C680 40.5 765 36 850 36 C935 36 1020 40.5 1020 45 C1020 49.5 1105 54 1190 54 C1275 54 1360 49.5 1360 45 C1360 40.5 1445 36 1530 36 C1615 36 1700 40.5 1700 45 C1700 49.5 1785 54 1870 54 C1955 54 2040 49.5 2040 45 L2040 90 H0 Z" fill="#fef6e6" />
            </g>
          </g>
        </svg>
      </div>
    </section>
  )
}
