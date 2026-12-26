import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { MENU_ITEMS } from '../data/menuData'

export default function ComboHighlightSection({ onSelectItem }) {
  const combos = MENU_ITEMS.filter((item) => item.category === 'combo')

  return (
    <section
      id="combo-highlight"
      className="relative py-24 lg:py-28 border-t border-washi-100/10 seigaiha-pattern overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="text-[11px] uppercase tracking-[0.3em] text-brass">
            定食 · Gohan Combo
          </span>
          <h2 className="font-display text-3xl sm:text-5xl text-washi-50 mt-3">
            Paket Lengkap Untuk{' '}
            <span className="font-serif italic text-brass-light font-normal">
              Berbagi &amp; Puas
            </span>
          </h2>
          <p className="text-sm text-stone-muted mt-4 leading-relaxed">
            Kombinasi ikonik burger smash, kentang goreng renyah, serta pilihan Gohan Aren atau Soft Drink dingin.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {combos.map((combo, idx) => (
            <motion.button
              key={combo.id}
              type="button"
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: idx * 0.08 }}
              onClick={() => {
                onSelectItem(combo)
                document.getElementById('beranda')?.scrollIntoView({ behavior: 'smooth' })
              }}
              className="text-left wabi-card p-6 rounded-sm flex flex-col justify-between group transition-all duration-300"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-3">
                  <h3 className="font-display text-xl text-washi-50 group-hover:text-brass transition-colors">
                    {combo.name}
                  </h3>
                  <span className="font-mono text-sm font-semibold px-3 py-1 rounded-full bg-dongker-950 border border-brass/45 text-brass shrink-0">
                    {combo.price}
                  </span>
                </div>
                {combo.bestSeller && (
                  <span className="inline-block mb-3 px-2 py-0.5 text-[9px] uppercase tracking-[0.18em] hanko-seal rounded-sm font-semibold">
                    Best Seller
                  </span>
                )}
                <p className="text-xs text-stone-muted leading-relaxed">
                  {combo.description}
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-washi-100/10 flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-brass/85">
                <span>Lihat di Stage 3D</span>
                <ArrowUpRight
                  size={15}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  )
}
