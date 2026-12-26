import { motion } from 'framer-motion'
import { ArrowDownRight, Rotate3d, Sparkles } from 'lucide-react'
import ShowcaseCanvas from './three/ShowcaseCanvas'
import { FEATURED_SHOWCASE_IDS, MENU_ITEMS } from '../data/menuData'

export default function HeroSection({ activeItem, onSelectItem }) {
  const featured = FEATURED_SHOWCASE_IDS.map((id) =>
    MENU_ITEMS.find((item) => item.id === id)
  ).filter(Boolean)

  return (
    <section
      id="beranda"
      className="relative min-h-screen pt-28 pb-16 lg:pt-24 flex flex-col justify-center overflow-hidden seigaiha-pattern"
    >
      {/* Ambient Japanese Navy Glows */}
      <div className="pointer-events-none absolute -top-24 left-1/4 w-[520px] h-[520px] rounded-full bg-dongker-600/25 blur-[130px]" />
      <div className="pointer-events-none absolute bottom-10 right-0 w-[440px] h-[440px] rounded-full bg-brass/10 blur-[140px]" />

      {/* Vertical Japanese Calligraphy Accent */}
      <motion.div
        initial={{ opacity: 0, y: -18 }}
        animate={{ opacity: 0.24, y: 0 }}
        transition={{ duration: 1.2, ease: 'easeOut' }}
        className="hidden xl:block absolute left-8 top-36 writing-vertical font-display text-sm tracking-[0.55em] text-washi-200 select-none"
      >
        静寂の一杯、心満たす塊。
      </motion.div>

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6 space-y-7">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="inline-flex items-center gap-3"
            >
              <span className="h-[1px] w-10 bg-brass/70" />
              <span className="text-[11px] uppercase tracking-[0.3em] text-brass font-medium">
                Japanese Wabi-Sabi Modern
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.1 }}
              className="font-display text-5xl sm:text-6xl xl:text-7xl leading-[1.06] tracking-tight text-washi-50"
            >
              Kopi, Rasa &amp;{' '}
              <span className="italic font-serif text-brass-light font-normal">
                Kesederhanaan
              </span>
              <span className="block text-3xl sm:text-4xl xl:text-[2.6rem] mt-3 font-normal text-washi-200/90 tracking-[0.04em]">
                di Gohan Bloc.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.22 }}
              className="text-sm sm:text-base text-stone-muted leading-relaxed max-w-lg"
            >
              Harmoni antara biru dongker <em>aizome</em>, ketenangan ruang wabi-sabi,
              dan sajian khas — mulai dari <strong className="text-washi-100 font-medium">Gohan Aren</strong>,{' '}
              <strong className="text-washi-100 font-medium">Kyoto Matcha</strong>, hingga{' '}
              <strong className="text-washi-100 font-medium">Smashzilla</strong> &amp;{' '}
              <strong className="text-washi-100 font-medium">Beef Rice Bowl</strong>.
              Putar model 3D di samping untuk melihat setiap kreasi secara interaktif.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.34 }}
              className="flex flex-wrap items-center gap-4 pt-1"
            >
              <a
                href="#menu"
                className="group inline-flex items-center gap-3 px-7 py-3.5 bg-brass text-dongker-950 font-semibold text-xs uppercase tracking-[0.2em] rounded-sm hover:bg-brass-light transition-all duration-300"
              >
                Lihat Semua Menu
                <ArrowDownRight
                  size={16}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                />
              </a>
              <a
                href="#filosofi"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 border border-washi-100/20 text-washi-100 text-xs uppercase tracking-[0.2em] rounded-sm hover:border-brass/60 hover:text-brass transition-colors"
              >
                Kisah Wabi-Sabi
              </a>
            </motion.div>

            {/* Subtle Stats Row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.5 }}
              className="pt-6 border-t border-washi-100/10 grid grid-cols-3 gap-6 max-w-md"
            >
              <div>
                <p className="font-display text-2xl text-washi-50">45+</p>
                <p className="text-[11px] uppercase tracking-[0.18em] text-stone-muted mt-1">
                  Varian Menu
                </p>
              </div>
              <div>
                <p className="font-display text-2xl text-brass">8K</p>
                <p className="text-[11px] uppercase tracking-[0.18em] text-stone-muted mt-1">
                  Mulai Dari
                </p>
              </div>
              <div>
                <p className="font-display text-2xl text-washi-50">3D</p>
                <p className="text-[11px] uppercase tracking-[0.18em] text-stone-muted mt-1">
                  Interaktif
                </p>
              </div>
            </motion.div>
          </div>

          {/* Right Interactive 3D Stage */}
          <div className="lg:col-span-6 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.95, delay: 0.15 }}
              className="relative w-full h-[400px] sm:h-[490px] lg:h-[540px] rounded-sm border border-washi-100/12 bg-gradient-to-b from-dongker-800/45 via-dongker-900/55 to-dongker-950/70 backdrop-blur-sm overflow-hidden"
            >
              {/* Subtle corner brackets (Japanese architectural frame) */}
              <span className="absolute top-3 left-3 w-5 h-5 border-t border-l border-brass/50 pointer-events-none" />
              <span className="absolute top-3 right-3 w-5 h-5 border-t border-r border-brass/50 pointer-events-none" />
              <span className="absolute bottom-3 left-3 w-5 h-5 border-b border-l border-brass/50 pointer-events-none" />
              <span className="absolute bottom-3 right-3 w-5 h-5 border-b border-r border-brass/50 pointer-events-none" />

              {/* Active item floating badge */}
              <div className="absolute top-5 left-5 right-5 flex items-start justify-between z-10 pointer-events-none">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.24em] text-brass/90">
                    <Sparkles size={12} /> {activeItem?.group}
                  </span>
                  <h2 className="font-display text-2xl sm:text-3xl text-washi-50 mt-0.5 tracking-wide">
                    {activeItem?.name}
                  </h2>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <span className="px-3.5 py-1.5 rounded-full bg-dongker-950/85 border border-brass/50 font-mono text-sm text-brass font-medium">
                    {activeItem?.price}
                  </span>
                  {activeItem?.bestSeller && (
                    <span className="hanko-seal px-2 py-0.5 text-[9px] uppercase tracking-[0.18em] rounded-sm font-semibold">
                      Best Seller
                    </span>
                  )}
                </div>
              </div>

              {/* Three.js Canvas */}
              <ShowcaseCanvas item={activeItem} />

              {/* Bottom hint */}
              <div className="absolute bottom-4 inset-x-5 flex items-center justify-between text-[11px] text-washi-200/60 pointer-events-none">
                <span className="inline-flex items-center gap-1.5">
                  <Rotate3d size={14} className="text-brass" /> Geser untuk memutar 3D
                </span>
                <span className="font-mono tracking-wider hidden sm:inline">
                  GOHAN BLOC STUDIO
                </span>
              </div>
            </motion.div>

            {/* Quick 3D Switcher Pills */}
            <div className="mt-4 flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
              {featured.map((item) => {
                const isActive = activeItem?.id === item.id
                return (
                  <button
                    key={item.id}
                    onClick={() => onSelectItem(item)}
                    className={`shrink-0 px-3.5 py-2 rounded-sm text-[11px] uppercase tracking-[0.16em] border transition-all duration-300 ${
                      isActive
                        ? 'bg-dongker-700 border-brass text-washi-50 shadow-lg shadow-dongker-950/50'
                        : 'bg-dongker-900/60 border-washi-100/10 text-stone-muted hover:text-washi-100 hover:border-washi-100/30'
                    }`}
                  >
                    {item.name}
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
