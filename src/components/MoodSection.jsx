import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, X } from 'lucide-react'
import { MOOD_CARDS } from '../data/menuData'

export default function MoodSection({ onPickCategory }) {
  const [selectedCard, setSelectedCard] = useState(null)

  return (
    <section className="py-20 sm:py-24 bg-cream-100">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Heading */}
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
            Pilih poster favoritmu untuk melihat detail rekomendasi Gohan Bloc.
          </p>
        </motion.div>

        {/* Poster-style mood cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 lg:gap-6">
          {MOOD_CARDS.map((card, index) => (
            <motion.button
              key={card.id}
              type="button"
              onClick={() => setSelectedCard(card)}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              whileHover={{ y: -7, rotate: index % 2 === 0 ? -0.7 : 0.7 }}
              whileTap={{ scale: 0.97 }}
              aria-label={`Lihat detail ${card.title}`}
              className={`relative isolate aspect-[3/4] min-w-0 overflow-hidden border-[3px] border-brand-950 shadow-pop rounded-sm text-left ${card.bgClass} group`}
            >
              <span className="absolute inset-2 border border-current/15 pointer-events-none" />
              <span className="absolute top-4 left-4 right-4 z-10 flex items-center justify-between gap-2">
                <span className="text-[9px] sm:text-[10px] font-extrabold uppercase tracking-[0.16em] opacity-75">
                  GOHANBLOC · MOOD
                </span>
                <span className="rounded-full border border-current/30 px-2 py-1 text-[10px] sm:text-xs font-black">
                  {card.price}
                </span>
              </span>

              <span className="absolute z-10 top-[17%] left-3 right-3 text-center font-display font-black uppercase leading-[0.88] tracking-tight text-[clamp(1.35rem,4.5vw,3.2rem)]">
                {card.title}
              </span>

              <span className="absolute z-10 left-4 right-4 bottom-3 text-center text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.18em] opacity-70">
                Tap to explore
              </span>

              <motion.img
                src={card.image}
                alt={card.title}
                loading="lazy"
                whileHover={{ y: -8, scale: 1.06, rotate: -2 }}
                transition={{ type: 'spring', stiffness: 180, damping: 16 }}
                className="absolute left-[7%] right-[7%] top-[36%] h-[53%] w-[86%] object-contain drop-shadow-xl"
              />
              <span className="absolute bottom-3 right-3 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-cream-50 text-brand-950 flex items-center justify-center shadow-md group-hover:translate-x-1 transition-transform">
                <ArrowRight size={15} />
              </span>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Bottom sheet product detail */}
      <AnimatePresence>
        {selectedCard && (
          <motion.div
            className="fixed inset-0 z-[80] flex items-end justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCard(null)}
          >
            <div className="absolute inset-0 bg-brand-950/65 backdrop-blur-sm" />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={selectedCard.title}
              initial={{ y: '100%', opacity: 0.7 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: '100%', opacity: 0.7 }}
              transition={{ type: 'spring', stiffness: 240, damping: 27, mass: 0.9 }}
              onClick={(event) => event.stopPropagation()}
              className="relative z-10 w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-t-[30px] border-t-4 border-brand-950 bg-cream-100 px-6 pt-5 pb-8 sm:px-9 sm:pt-7 shadow-[0_-18px_60px_rgba(0,0,0,0.25)]"
            >
              <div className="mx-auto mb-5 h-1.5 w-12 rounded-full bg-brand-950/20" />
              <button
                type="button"
                onClick={() => setSelectedCard(null)}
                aria-label="Tutup detail"
                className="absolute top-5 right-5 z-20 w-10 h-10 rounded-full bg-brand-950 text-cream-50 flex items-center justify-center hover:bg-amberpop transition-colors"
              >
                <X size={18} />
              </button>

              <div className="grid sm:grid-cols-[0.9fr_1.1fr] items-center gap-5 sm:gap-8">
                <div className={`relative min-h-56 sm:min-h-72 rounded-[24px] border-2 border-brand-950 overflow-hidden flex items-center justify-center p-5 ${selectedCard.bgClass}`}>
                  <motion.img
                    src={selectedCard.image}
                    alt={selectedCard.title}
                    animate={{ y: [0, -10, 0], rotate: [0, 1.2, 0] }}
                    transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
                    className="relative z-10 w-full h-52 sm:h-64 object-contain drop-shadow-2xl"
                  />
                  <span className="absolute bottom-3 left-4 text-[10px] font-extrabold uppercase tracking-[0.18em] opacity-70">
                    GOHANBLOC
                  </span>
                </div>

                <div className="py-2">
                  <span className="inline-flex rounded-full bg-brand-100 text-brand-900 border border-brand-700/20 px-3 py-1 text-xs font-extrabold uppercase tracking-wider">
                    {selectedCard.price}
                  </span>
                  <h3 className="mt-3 font-display font-black text-3xl sm:text-4xl uppercase leading-[0.95] text-brand-950">
                    {selectedCard.title}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-ink-soft">
                    {selectedCard.desc}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      onPickCategory(selectedCard.targetCategory)
                      setSelectedCard(null)
                    }}
                    className={`mt-6 inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-xs font-extrabold uppercase tracking-[0.12em] transition-all ${selectedCard.btnClass}`}
                  >
                    Explore Menu <ArrowRight size={15} />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
