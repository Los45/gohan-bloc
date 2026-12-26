import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { MOOD_CARDS } from '../data/menuData'

function MeterDots({ count, colorClass = 'bg-amberpop' }) {
  return (
    <div className="flex items-center gap-1.5">
      {[0, 1, 2, 3, 4].map((i) => (
        <span
          key={i}
          className={`w-2.5 h-2.5 rounded-full ${
            i < count ? colorClass : 'bg-current opacity-25'
          }`}
        />
      ))}
    </div>
  )
}

export default function MoodSection({ onPickCategory }) {
  const [activeId, setActiveId] = useState('big-mood')

  return (
    <section className="py-20 sm:py-24 bg-cream-100">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <span className="inline-block font-display font-bold uppercase text-xs tracking-[0.2em] text-brand-700 bg-brand-100 border border-brand-700/20 px-4 py-1.5 rounded-full mb-4">
            Pick Your Mood
          </span>
          <h2 className="font-display font-bold text-4xl sm:text-5xl text-ink leading-tight">
            What&apos;s Your Mood Today?
          </h2>
          <p className="text-sm text-ink-soft mt-3">
            Mulai dari perasaanmu — klik kartu mood di bawah untuk membuka rekomendasi favorit Gohan Bloc.
          </p>
        </motion.div>

        {/* Expanding Mood Cards Accordion */}
        <div className="flex flex-col lg:flex-row gap-4 lg:h-[380px]">
          {MOOD_CARDS.map((card) => {
            const isActive = activeId === card.id
            return (
              <motion.div
                key={card.id}
                layout
                onClick={() => setActiveId(card.id)}
                transition={{ type: 'spring', stiffness: 280, damping: 28 }}
                className={`relative rounded-[24px] border-2 border-brand-950 shadow-pop overflow-hidden cursor-pointer ${
                  card.bgClass
                } ${
                  isActive
                    ? 'lg:flex-[3.2] min-h-[340px]'
                    : 'lg:flex-[0.85] min-h-[96px]'
                }`}
              >
                {isActive ? (
                  <div className="h-full p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
                    <div className="space-y-4 max-w-xs z-10">
                      <span className="inline-block px-3 py-1 rounded-full bg-black/15 text-[11px] font-bold uppercase tracking-wider">
                        {card.price}
                      </span>
                      <h3 className="font-display font-bold text-3xl sm:text-4xl leading-none">
                        {card.title}
                      </h3>
                      <p className="text-xs sm:text-sm opacity-90 leading-relaxed">
                        {card.desc}
                      </p>

                      {/* Fun meter dots */}
                      <div className="space-y-2 pt-1 text-xs font-bold">
                        <div className="flex items-center gap-3">
                          <span className="w-14 opacity-85">{card.statLabel1}</span>
                          <MeterDots
                            count={card.heat || 2}
                            colorClass={
                              card.id === 'cold-mood' ? 'bg-brand-950' : 'bg-amberpop'
                            }
                          />
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="w-14 opacity-85">{card.statLabel2}</span>
                          <MeterDots
                            count={card.crunch}
                            colorClass={
                              card.id === 'shared-mood' ? 'bg-brand-700' : 'bg-cream-50'
                            }
                          />
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation()
                          onPickCategory(card.targetCategory)
                        }}
                        className={`mt-2 inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-extrabold uppercase tracking-[0.12em] transition-all ${card.btnClass}`}
                      >
                        Feed It <ArrowRight size={14} />
                      </button>
                    </div>

                    {/* Product Real Image Frame */}
                    <div className="w-48 h-48 sm:w-60 sm:h-60 rounded-[28px] bg-cream-50 border-2 border-brand-950 p-3 shadow-lg shrink-0 flex items-center justify-center">
                      <img
                        src={card.image}
                        alt={card.title}
                        className="w-full h-full object-contain rounded-xl blend-photo"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="h-full p-5 flex lg:flex-col items-center justify-between gap-4">
                    <span className="font-display font-bold text-lg lg:text-xl lg:[writing-mode:vertical-rl] lg:rotate-180 tracking-wide whitespace-nowrap">
                      {card.tabLabel}
                    </span>
                    <div className="w-14 h-14 lg:w-20 lg:h-20 rounded-2xl bg-cream-50 border border-brand-950/30 p-1.5 flex items-center justify-center shrink-0">
                      <img
                        src={card.image}
                        alt={card.title}
                        className="w-full h-full object-contain blend-photo"
                      />
                    </div>
                  </div>
                )}
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
