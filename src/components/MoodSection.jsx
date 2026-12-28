import { asset } from '../asset'
import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { MOOD_CARDS } from '../data/menuData'

// Auto showcase timing (ms)
const HOLD_MS = 3000 // product floats
const GAP_MS = 600 // product drops before the next card
const PRESS_MS = 5000 // touch/keyboard selection before auto resumes

// Fine printed-paper grain, generated inline so no image file is needed
const GRAIN = `url("data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter><rect width="160" height="160" filter="url(#n)"/></svg>'
)}")`

export default function MoodSection({ onPickCategory }) {
  const reduceMotion = useReducedMotion()
  const gridRef = useRef(null)
  const inView = useInView(gridRef, { amount: 0.4 })
  const lastPointer = useRef('')

  const [auto, setAuto] = useState({ index: -1, open: false })
  const [hoverId, setHoverId] = useState(null)
  const [pressedId, setPressedId] = useState(null)

  const autoId = auto.open ? MOOD_CARDS[auto.index].id : null
  const activeId = hoverId ?? pressedId ?? autoId

  // Auto showcase: one card at a time, paused while the user is choosing.
  useEffect(() => {
    if (!inView) {
      setAuto((c) => (c.index === -1 && !c.open ? c : { index: -1, open: false }))
      setPressedId(null)
      return
    }
    if (reduceMotion || hoverId || pressedId) return

    const timer = setTimeout(
      () => {
        setAuto(({ index, open }) =>
          open
            ? { index, open: false }
            : { index: (index + 1) % MOOD_CARDS.length, open: true }
        )
      },
      auto.open ? HOLD_MS : GAP_MS
    )
    return () => clearTimeout(timer)
  }, [auto, inView, reduceMotion, hoverId, pressedId])

  useEffect(() => {
    if (!pressedId) return
    const timer = setTimeout(() => setPressedId(null), PRESS_MS)
    return () => clearTimeout(timer)
  }, [pressedId])

  // Auto mode later continues from the card after the one the user picked.
  const resumeAfter = (index) => setAuto({ index, open: false })

  const handleHover = (id, index) => {
    setHoverId(id)
    setPressedId(null)
    resumeAfter(index)
  }

  // Mouse uses hover. Touch, pen and keyboard press to show or hide.
  const handlePress = (event, id, index) => {
    if (event.detail !== 0 && lastPointer.current === 'mouse') return
    setPressedId((current) => (current === id ? null : id))
    resumeAfter(index)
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
            Arahkan kursor atau ketuk kartu untuk memunculkan produknya.
          </p>
        </motion.div>

        <div ref={gridRef} className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 lg:gap-6">
          {MOOD_CARDS.map((card, index) => {
            const isOpen = activeId === card.id
            const isDark = card.bgClass.includes('bg-brand-950')

            return (
              <motion.article
                layout
                key={card.id}
                initial={reduceMotion ? false : { opacity: 0, y: 24 }}
                whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: reduceMotion ? 0 : index * 0.08 }}
                onPointerEnter={(e) => e.pointerType === 'mouse' && handleHover(card.id, index)}
                onPointerLeave={(e) => e.pointerType === 'mouse' && setHoverId(null)}
                data-open={isOpen}
                className={`relative isolate aspect-[3/4] min-w-0 overflow-hidden border-4 border-white shadow-[0_8px_24px_rgba(9,28,58,0.18)] rounded-sm [container-type:inline-size] ${card.bgClass}`}
              >
                {/* Spotlight behind the product, brighter while it is showing */}
                <motion.span
                  aria-hidden="true"
                  initial={false}
                  animate={{ opacity: isOpen ? 1 : 0.35 }}
                  transition={{ duration: reduceMotion ? 0 : 0.6 }}
                  className={`absolute inset-0 pointer-events-none ${
                    isDark
                      ? 'bg-[radial-gradient(circle_at_50%_62%,rgba(43,90,158,0.85),transparent_58%)]'
                      : 'bg-[radial-gradient(circle_at_50%_62%,rgba(43,90,158,0.22),transparent_58%)]'
                  }`}
                />
                <span
                  aria-hidden="true"
                  style={{ backgroundImage: GRAIN }}
                  className={`absolute inset-0 z-[2] pointer-events-none ${
                    isDark ? 'opacity-[0.16] mix-blend-soft-light' : 'opacity-[0.12] mix-blend-multiply'
                  }`}
                />
                <button
                  type="button"
                  onPointerDown={(e) => { lastPointer.current = e.pointerType }}
                  onClick={(e) => handlePress(e, card.id, index)}
                  aria-pressed={pressedId === card.id}
                  aria-label={`${pressedId === card.id ? 'Sembunyikan' : 'Tampilkan'} produk ${card.title}`}
                  className="absolute inset-0 z-10 cursor-pointer touch-manipulation focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-amberpop"
                />

                {/* Title rests lower, then glides up to make room for the product */}
                <motion.h3
                  initial={false}
                  animate={{ y: isOpen ? '0%' : '52%' }}
                  transition={{ duration: reduceMotion ? 0 : 0.7, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute z-[3] top-[9%] inset-x-1 text-center font-['Londrina_Solid'] font-black uppercase leading-[0.88] text-[27cqw] pointer-events-none will-change-transform"
                >
                  <span
                    className="mood-float flex flex-col items-center"
                    style={{ animationDelay: `${index * -0.45}s` }}
                  >
                    {card.title.split(' ').map((word) => (
                      <span key={word}>{word} </span>
                    ))}
                  </span>
                </motion.h3>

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
                  className="absolute z-[5] left-[7%] bottom-[20%] sm:bottom-[17%] h-[35%] sm:h-[37%] w-[86%] pointer-events-none"
                >
                  <motion.img
                    src={asset(card.cutout)}
                    alt=""
                    draggable="false"
                    animate={isOpen && !reduceMotion ? { y: [0, -8, 0] } : { y: 0 }}
                    transition={isOpen && !reduceMotion
                      ? {
                          y: {
                            duration: 5.8,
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
                  className="group absolute z-30 bottom-[5%] left-1/2 -translate-x-1/2 min-h-[40px] flex items-center justify-center whitespace-nowrap font-['Londrina_Solid'] uppercase tracking-wide text-[clamp(1rem,8.5cqw,1.6rem)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amberpop rounded-sm px-2"
                >
                  <span className="relative inline-flex items-center gap-[0.35em] pb-1">
                    Explore Menu
                    <ArrowRight className="w-[1em] h-[1em] transition-transform duration-300 group-hover:translate-x-1" />
                    <span className="absolute inset-x-0 bottom-0 h-[1.5px] bg-current" />
                  </span>
                </button>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
