import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { MOOD_CARDS } from '../data/menuData'

export default function MoodSection({ onPickCategory }) {
  const [openCards, setOpenCards] = useState({})
  const reduceMotion = useReducedMotion()

  const toggle = (id) => {
    setOpenCards((current) => ({ ...current, [id]: !current[id] }))
  }

  return (
    <section className="py-20 sm:py-24 bg-cream-100">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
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
            Ketuk kartu untuk memunculkan produknya. Ketuk lagi untuk menyembunyikan.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 lg:gap-6">
          {MOOD_CARDS.map((card, index) => {
            const isOpen = Boolean(openCards[card.id])

            return (
              <motion.article
                key={card.id}
                initial={reduceMotion ? false : { opacity: 0, y: 24 }}
                whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: reduceMotion ? 0 : index * 0.08 }}
                className={`relative isolate aspect-[3/4] min-w-0 overflow-hidden border-[3px] border-brand-950 shadow-pop rounded-sm text-left ${card.bgClass}`}
              >
                <button
                  type="button"
                  onClick={() => toggle(card.id)}
                  aria-pressed={isOpen}
                  aria-label={`${isOpen ? 'Sembunyikan' : 'Tampilkan'} produk ${card.title}`}
                  className="absolute inset-0 z-10 cursor-pointer touch-manipulation focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-amberpop"
                />

                <span className="absolute inset-2 border border-current/15 pointer-events-none" />

                <div className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between gap-2 pointer-events-none">
                  <span className="hidden sm:inline text-[10px] font-extrabold uppercase tracking-[0.16em] opacity-75">
                    GOHANBLOC · MOOD
                  </span>
                  <span className="ml-auto rounded-full border border-current/30 px-2 py-1 text-[10px] sm:text-xs font-black">
                    {card.price}
                  </span>
                </div>

                <h3 className="absolute z-20 top-[17%] left-3 right-3 text-center font-display font-black uppercase leading-[0.88] tracking-tight text-[clamp(1.2rem,4.2vw,3.2rem)] pointer-events-none">
                  {card.title}
                </h3>

                <motion.div
                  aria-hidden="true"
                  initial={false}
                  animate={{
                    opacity: isOpen ? 0.3 : 0,
                    scaleX: isOpen ? 1 : 0.4,
                  }}
                  transition={{ duration: reduceMotion ? 0 : 0.45 }}
                  className="absolute z-[4] left-[22%] right-[22%] bottom-[16%] h-3 rounded-[50%] bg-black blur-md pointer-events-none"
                />

                <motion.div
                  aria-hidden="true"
                  initial={false}
                  animate={{
                    y: isOpen ? 0 : '125%',
                    opacity: isOpen ? 1 : 0,
                  }}
                  transition={reduceMotion
                    ? { duration: 0 }
                    : {
                        y: {
                          type: 'spring',
                          stiffness: 105,
                          damping: 15,
                          mass: 0.8,
                        },
                        opacity: { duration: 0.22 },
                      }}
                  className="absolute z-[5] left-[7%] bottom-[17%] h-[37%] w-[86%] pointer-events-none"
                >
                  <motion.img
                    src={card.cutout}
                    alt=""
                    draggable="false"
                    animate={isOpen && !reduceMotion ? { y: [0, -8, 0] } : { y: 0 }}
                    transition={isOpen && !reduceMotion
                      ? {
                          y: {
                            duration: 2.8,
                            repeat: Infinity,
                            repeatType: 'loop',
                            ease: 'easeInOut',
                          },
                        }
                      : { duration: reduceMotion ? 0 : 0.25 }}
                    className="block h-full w-full object-contain drop-shadow-[0_10px_8px_rgba(0,0,0,0.2)]"
                  />
                </motion.div>

                <button
                  type="button"
                  onClick={() => onPickCategory(card.targetCategory)}
                  className="absolute z-30 bottom-3 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-brand-950/20 bg-cream-50 text-brand-950 px-3 py-2 text-[9px] sm:text-[10px] font-extrabold uppercase tracking-wider shadow-md hover:bg-amberpop hover:text-cream-50 transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amberpop"
                >
                  Explore Menu <ArrowRight size={12} />
                </button>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
