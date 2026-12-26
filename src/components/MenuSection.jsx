import { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Flame, Image as ImageIcon, LayoutGrid, Plus, X } from 'lucide-react'
import { ADDONS, CATEGORIES, MENU_ITEMS, MENU_SHEETS } from '../data/menuData'

export default function MenuSection({ selectedCategory, onSelectCategory, onAddToBag }) {
  const [viewMode, setViewMode] = useState('cards') // 'cards' | 'sheets'
  const [lightbox, setLightbox] = useState(null)

  const filteredItems = useMemo(
    () => MENU_ITEMS.filter((item) => item.category === selectedCategory),
    [selectedCategory]
  )

  const activeAddons = useMemo(() => {
    if (selectedCategory === 'coffee') return { title: 'Extra Coffee', items: ADDONS.coffee }
    if (selectedCategory === 'beef-burger') return { title: 'Add-on Burger', items: ADDONS.beefBurger }
    if (selectedCategory === 'chicken-burger') return { title: 'Add-on Chicken Burger', items: ADDONS.chickenBurger }
    if (selectedCategory === 'beef-bowl') return { title: 'Add-on Beef Bowl', items: ADDONS.beefBowl }
    if (selectedCategory === 'chicken-bowl') return { title: 'Add-on Chicken Bowl', items: ADDONS.chickenBowl }
    if (selectedCategory === 'toast-snack') return { title: 'Dipping Sauce (+2K)', items: ADDONS.sauces }
    return null
  }, [selectedCategory])

  return (
    <section id="menu" className="py-20 sm:py-24 bg-cream-100">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header & Mode Toggle */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="inline-block font-display font-bold uppercase text-xs tracking-[0.2em] text-brand-700 bg-brand-100 border border-brand-700/20 px-4 py-1.5 rounded-full mb-3">
              Full Menu
            </span>
            <h2 className="font-display font-bold text-4xl sm:text-5xl text-ink leading-tight">
              Semua Menu <span className="text-brand-700">Gohan Bloc</span>
            </h2>
            <p className="text-sm text-ink-soft mt-2">
              Nama, foto, dan harga diambil langsung dari 8 poster menu resmi.
            </p>
          </div>

          {/* Toggle Cards vs Original Posters */}
          <div className="inline-flex bg-cream-50 p-1 rounded-full border-2 border-brand-950 shadow-pop-sm self-start">
            <button
              type="button"
              onClick={() => setViewMode('cards')}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-extrabold uppercase tracking-wider transition-all ${
                viewMode === 'cards'
                  ? 'bg-brand-700 text-cream-50'
                  : 'text-ink hover:text-brand-700'
              }`}
            >
              <LayoutGrid size={14} /> Katalog
            </button>
            <button
              type="button"
              onClick={() => setViewMode('sheets')}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-extrabold uppercase tracking-wider transition-all ${
                viewMode === 'sheets'
                  ? 'bg-brand-700 text-cream-50'
                  : 'text-ink hover:text-brand-700'
              }`}
            >
              <ImageIcon size={14} /> Poster Menu
            </button>
          </div>
        </div>

        {viewMode === 'cards' ? (
          <>
            {/* Category Tabs */}
            <div className="flex items-center gap-2.5 overflow-x-auto no-scrollbar pb-4 mb-8">
              {CATEGORIES.map((cat) => {
                const isActive = selectedCategory === cat.id
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => onSelectCategory(cat.id)}
                    className={`shrink-0 px-5 py-2.5 rounded-full text-xs font-extrabold uppercase tracking-[0.1em] border-2 border-brand-950 transition-all ${
                      isActive
                        ? 'bg-brand-700 text-cream-50 shadow-pop-sm'
                        : 'bg-cream-50 text-ink hover:bg-brand-100'
                    }`}
                  >
                    {cat.label}
                  </button>
                )
              })}
            </div>

            {/* Cards Grid */}
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedCategory}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="space-y-8"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                  {filteredItems.map((item) => {
                    const isBurger = item.category === 'beef-burger' || item.category === 'chicken-burger'

                    return (
                      <article
                        key={item.id}
                        className="bg-cream-50 rounded-[22px] border-2 border-brand-950 shadow-pop-sm p-4 flex flex-col justify-between group hover:-translate-y-1 transition-all"
                      >
                        <div>
                          {/* Real Photo */}
                          <div
                            className={`relative h-40 ${isBurger ? 'w-40 mx-auto rounded-full' : 'w-full rounded-2xl'} bg-cream-100 flex items-center justify-center p-2 mb-3.5 overflow-hidden`}
                          >
                            <img
                              src={item.image}
                              alt={item.name}
                              loading="lazy"
                              className={`${
                                isBurger
                                  ? 'h-full w-full rounded-full object-cover'
                                  : 'max-h-full max-w-full object-contain'
                              } blend-photo group-hover:scale-105 transition-transform duration-300`}
                            />
                            {item.bestSeller && (
                              <span className="absolute top-2 left-2 bg-sealred text-cream-50 font-display font-bold text-[9px] uppercase tracking-wider px-2.5 py-0.5 rounded-full border border-brand-950">
                                Best Seller
                              </span>
                            )}
                            {item.spicy && (
                              <span
                                className="absolute top-2 right-2 bg-amberpop text-cream-50 p-1 rounded-full border border-brand-950"
                                title="Spicy"
                              >
                                <Flame size={12} />
                              </span>
                            )}
                          </div>

                          <div className="flex items-start justify-between gap-2">
                            <h3 className="font-display font-bold text-lg text-brand-900 leading-tight">
                              {item.name}
                            </h3>
                            <span className="shrink-0 font-display font-bold text-base text-brand-700 bg-brand-100 px-2.5 py-0.5 rounded-full border border-brand-700/20">
                              {item.price}
                            </span>
                          </div>
                          <p className="text-xs text-ink-soft leading-relaxed mt-1.5">
                            {item.description}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => onAddToBag(item)}
                          className="mt-4 w-full inline-flex items-center justify-center gap-1.5 py-2.5 rounded-full bg-brand-700 text-cream-50 text-[11px] font-extrabold uppercase tracking-wider hover:bg-amberpop transition-colors"
                        >
                          <Plus size={14} /> Add to Bag
                        </button>
                      </article>
                    )
                  })}
                </div>

                {/* Add-ons Strip */}
                {activeAddons && (
                  <div className="bg-brand-100/70 rounded-[22px] border-2 border-brand-950 p-5 sm:p-6">
                    <h4 className="font-display font-bold text-lg text-brand-900 mb-3">
                      {activeAddons.title}
                    </h4>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {activeAddons.items.map((addon) => (
                        <div
                          key={addon.name}
                          className="bg-cream-50 rounded-xl border border-brand-950/25 px-3.5 py-2.5 flex items-center justify-between gap-2"
                        >
                          <span className="text-xs font-bold text-ink truncate">
                            {addon.name}
                          </span>
                          <span className="font-display font-bold text-xs text-brand-700 shrink-0">
                            {addon.price}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </>
        ) : (
          /* All 8 Original Official Menu Posters */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {MENU_SHEETS.map((sheet) => (
              <button
                key={sheet.id}
                type="button"
                onClick={() => setLightbox(sheet)}
                className="text-left bg-cream-50 rounded-[22px] border-2 border-brand-950 shadow-pop-sm overflow-hidden group hover:-translate-y-1 transition-all"
              >
                <div className="aspect-[3/4] overflow-hidden bg-cream-100">
                  <img
                    src={sheet.src}
                    alt={sheet.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-3.5 flex items-center justify-between">
                  <span className="font-display font-bold text-sm text-brand-900">
                    {sheet.title}
                  </span>
                  <span className="text-[11px] font-bold text-brand-700">Zoom ↗</span>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Poster Lightbox Modal */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-50 bg-brand-950/85 backdrop-blur-sm p-4 flex items-center justify-center"
          >
            <motion.div
              initial={{ scale: 0.92 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.92 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-2xl w-full bg-cream-50 rounded-2xl border-2 border-brand-950 p-3 max-h-[92vh] overflow-auto"
            >
              <button
                type="button"
                onClick={() => setLightbox(null)}
                className="sticky top-0 float-right p-2 rounded-full bg-brand-700 text-cream-50 hover:bg-amberpop z-10"
                aria-label="Tutup poster"
              >
                <X size={18} />
              </button>
              <img
                src={lightbox.src}
                alt={lightbox.title}
                className="w-full h-auto rounded-xl"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
