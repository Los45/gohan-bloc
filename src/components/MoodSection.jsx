import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { MOOD_CARDS } from '../data/menuData'

export default function MoodSection({ onPickCategory }) {
  const [activeId, setActiveId] = useState(null)

  return (
    <section className="py-20 sm:py-24 bg-cream-100">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-10 sm:mb-12"
        >
          <span className="inline-block font-display font-bold uppercase text-xs tracking-[0.2em] text-brand-700 bg-brand-100 border border-brand-700/20 px-4 py-1.5 rounded-full mb-4">
            Pick Your Mood
          </span>
          <h2 className="font-display font-bold text-4xl sm:text-5xl text-ink leading-tight">
            What&apos;s Your Mood Today?
          </h2>
          <p className="text-sm text-ink-soft mt-3">
            Tekan poster untuk memunculkan produk. Tekan lagi untuk menyembunyikannya.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 lg:gap-6">
          {MOOD_CARDS.map((card, index) => {
            const isActive = activeId === card.id

            return (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                whileHover={{ y: -5, rotate: index % 2 === 0 ? -0.5 : 0.5 }}
                className={`relative isolate aspect-[3/4] min-w-0 overflow-hidden border-[3px] border-brand-950 shadow-pop rounded-sm text-left ${card.bgClass} group`}
              >
                <span className="absolute inset-2 border border-current/15 pointer-events-none" />

                <button
                  type="button"
                  onClick={() => setActiveId((current) => current === card.id ? null : card.id)}
                  aria-pressed={isActive}
                  aria-label={`${isActive ? 'Sembunyikan' : 'Tampilkan'} produk ${card.title}`}
                  className="absolute inset-0 z-10 w-full h-full cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-amberpop"
                />

                <span className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between gap-2 pointer-events-none">
                  <span className="text-[9px] sm:text-[10px] font-extrabold uppercase tracking-[0.16em] opacity-75">
                    GOHANBLOC · MOOD
                  </span>
                  <span className="rounded-full border border-current/30 px-2 py-1 text-[10px] sm:text-xs font-black">
                    {card.price}
                  </span>
                </span>

                <span className="absolute z-20 top-[17%] left-3 right-3 text-center font-display font-black uppercase leading-[0.88] tracking-tight text-[clamp(1.2rem,4.2vw,3.2rem)] pointer-events-none">
                  {card.title}
                </span>

                <motion.span
                  aria-hidden="true"
                  initial={false}
                  animate={{
                    y: isActive ? 0 : '115%',
                    opacity: isActive ? 1 : 0,
                    scale: isActive ? 1 : 0.88,
                  }}
                  transition={{
                    y: { type: 'spring', stiffness: 115, damping: 17, mass: 0.8 },
                    opacity: { duration: isActive ? 0.3 : 0.18 },
                    scale: { type: 'spring', stiffness: 130, damping: 18 },
                  }}
                  className="absolute z-[5] left-[5%] bottom-[12%] h-[50%] w-[90%] flex items-center justify-center pointer-events-none"
                >
                  <motion.img
                    src={card.image}
                    alt=""
                    loading="lazy"
                    animate={isActive ? { y: [0, -7, 0], rotate: [0, 1, 0] } : { y: 0, rotate: 0 }}
                    transition={isActive
                      ? { duration: 3.8, repeat: Infinity, ease: 'easeInOut' }
                      : { duration: 0.2 }}
                    className="h-full w-full object-contain drop-shadow-[0_12px_10px_rgba(0,0,0,0.22)]"
                  />
                </motion.span>

                {!isActive ? (
                  <span className="absolute z-20 bottom-3 left-3 right-12 text-center text-[8px] sm:text-[10px] font-bold uppercase tracking-[0.12em] opacity-75 pointer-events-none">
                    Tap to reveal
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => onPickCategory(card.targetCategory)}
                    className="absolute z-30 bottom-2.5 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-cream-50 text-brand-950 px-3 py-2 text-[8px] sm:text-[10px] font-extrabold uppercase tracking-wider shadow-lg hover:bg-amberpop hover:text-cream-50 transition-colors"
                  >
                    Explore Menu <ArrowRight size={12} />
                  </button>
                )}

                <span className={`absolute z-20 bottom-2.5 right-2.5 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-cream-50 text-brand-950 flex items-center justify-center shadow-md pointer-events-none transition-transform duration-300 ${isActive ? 'rotate-90' : 'group-hover:translate-x-1'}`}>
                  <ArrowRight size={15} />
                </span>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
