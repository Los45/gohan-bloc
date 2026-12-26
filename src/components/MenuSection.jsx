import { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Flame, Rotate3d, Sparkles, X } from 'lucide-react'
import { ADDONS, CATEGORIES, MENU_ITEMS } from '../data/menuData'
import ShowcaseCanvas from './three/ShowcaseCanvas'

export default function MenuSection({ activeItem, onSelectItem }) {
  const [selectedCategory, setSelectedCategory] = useState('coffee')
  const [mobileModalItem, setMobileModalItem] = useState(null)

  const currentCategory = CATEGORIES.find((c) => c.id === selectedCategory)

  const filteredItems = useMemo(
    () => MENU_ITEMS.filter((item) => item.category === selectedCategory),
    [selectedCategory]
  )

  // Group items by subgroup inside the category
  const groupedItems = useMemo(() => {
    const groups = {}
    filteredItems.forEach((item) => {
      if (!groups[item.group]) groups[item.group] = []
      groups[item.group].push(item)
    })
    return Object.entries(groups)
  }, [filteredItems])

  const activeAddons = useMemo(() => {
    if (selectedCategory === 'coffee') return { title: 'Extra Coffee', items: ADDONS.coffee }
    if (selectedCategory === 'beef-burger') return { title: 'Add-on Burger', items: ADDONS.beefBurger }
    if (selectedCategory === 'chicken-burger') return { title: 'Add-on Chicken Burger', items: ADDONS.chickenBurger }
    if (selectedCategory === 'beef-bowl') return { title: 'Add-on Beef Bowl', items: ADDONS.beefBowl }
    if (selectedCategory === 'chicken-bowl') return { title: 'Add-on Chicken Bowl', items: ADDONS.chickenBowl }
    if (selectedCategory === 'toast-snack') return { title: 'Dipping Sauce', items: ADDONS.sauces }
    return null
  }, [selectedCategory])

  const handleCardClick = (item) => {
    onSelectItem(item)
    if (window.innerWidth < 1024) {
      setMobileModalItem(item)
    }
  }

  return (
    <section
      id="menu"
      className="relative py-24 lg:py-32 border-t border-washi-100/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
        >
          <div>
            <div className="inline-flex items-center gap-3 mb-3">
              <span className="h-[1px] w-8 bg-brass/70" />
              <span className="text-[11px] uppercase tracking-[0.28em] text-brass">
                Katalog Menu 3D
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl text-washi-50">
              Pilih Sajian,{' '}
              <span className="font-serif italic text-brass-light font-normal">
                Putar dalam 3D
              </span>
            </h2>
          </div>
          <p className="text-sm text-stone-muted max-w-sm leading-relaxed">
            Seluruh nama dan harga disesuaikan langsung dari buku menu resmi Gohan Bloc.
            Klik item mana saja untuk mengubah tampilan model 3D interaktif.
          </p>
        </motion.div>

        {/* Category Filter Tabs */}
        <div className="flex items-center gap-2.5 overflow-x-auto no-scrollbar pb-4 mb-10 border-b border-washi-100/10">
          {CATEGORIES.map((cat) => {
            const active = cat.id === selectedCategory
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`relative shrink-0 px-4 py-2.5 rounded-sm text-xs uppercase tracking-[0.16em] transition-all duration-300 flex items-center gap-2 ${
                  active
                    ? 'text-dongker-950 font-semibold'
                    : 'text-washi-200/75 hover:text-washi-50 border border-washi-100/10 bg-dongker-900/50'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="menuTabActive"
                    className="absolute inset-0 bg-brass rounded-sm"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative z-10 font-display text-[11px] opacity-80">
                  {cat.jp}
                </span>
                <span className="relative z-10">{cat.label}</span>
              </button>
            )
          })}
        </div>

        {/* Main Split Layout: Menu Grid + Sticky 3D Preview Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Menu Items Column */}
          <div className="lg:col-span-7 space-y-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedCategory}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35 }}
                className="space-y-10"
              >
                <div className="flex items-baseline justify-between">
                  <h3 className="font-display text-2xl text-washi-50 flex items-center gap-3">
                    <span className="text-brass text-lg">{currentCategory?.jp}</span>
                    {currentCategory?.label}
                  </h3>
                  <span className="text-xs text-stone-muted hidden sm:inline">
                    {currentCategory?.subtitle}
                  </span>
                </div>

                {groupedItems.map(([groupName, items]) => (
                  <div key={groupName} className="space-y-4">
                    {groupedItems.length > 1 && (
                      <h4 className="text-[11px] uppercase tracking-[0.24em] text-brass/90 pb-2 border-b border-washi-100/10">
                        {groupName}
                      </h4>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {items.map((item) => {
                        const isSelected = activeItem?.id === item.id
                        return (
                          <motion.button
                            key={item.id}
                            type="button"
                            onClick={() => handleCardClick(item)}
                            whileHover={{ y: -2 }}
                            whileTap={{ scale: 0.99 }}
                            className={`text-left wabi-card p-5 rounded-sm transition-all duration-300 relative overflow-hidden group ${
                              isSelected
                                ? 'border-brass ring-1 ring-brass/40 bg-dongker-700/75'
                                : ''
                            }`}
                          >
                            {/* Subtle corner accent on active */}
                            {isSelected && (
                              <span className="absolute top-0 right-0 w-10 h-10 bg-brass/15 rounded-bl-full" />
                            )}

                            <div className="flex items-start justify-between gap-3 mb-2">
                              <div>
                                <h5 className="font-display text-lg text-washi-50 tracking-wide group-hover:text-brass-light transition-colors flex items-center gap-1.5">
                                  {item.name}
                                  {item.spicy && (
                                    <Flame
                                      size={14}
                                      className="text-hanko inline shrink-0"
                                      aria-label="Pedas"
                                    />
                                  )}
                                </h5>
                                {item.bestSeller && (
                                  <span className="inline-block mt-1 px-2 py-0.5 text-[9px] uppercase tracking-[0.18em] hanko-seal rounded-sm font-semibold">
                                    Best Seller
                                  </span>
                                )}
                              </div>

                              <span className="shrink-0 font-mono text-sm font-semibold px-3 py-1 rounded-full bg-dongker-950/80 border border-brass/40 text-brass">
                                {item.price}
                              </span>
                            </div>

                            <p className="text-xs text-stone-muted leading-relaxed mt-2">
                              {item.description}
                            </p>

                            <div className="mt-4 flex items-center justify-between text-[10px] uppercase tracking-[0.18em] text-washi-200/50 group-hover:text-brass transition-colors">
                              <span className="inline-flex items-center gap-1">
                                <Rotate3d size={12} />
                                {isSelected ? 'Sedang ditampilkan 3D' : 'Lihat model 3D'}
                              </span>
                              <span className="font-mono opacity-60">→</span>
                            </div>
                          </motion.button>
                        )
                      })}
                    </div>
                  </div>
                ))}

                {/* Add-ons Box */}
                {activeAddons && (
                  <div className="wabi-card p-6 rounded-sm border-dashed border-brass/35">
                    <h4 className="text-[11px] uppercase tracking-[0.24em] text-brass mb-4 flex items-center gap-2">
                      <Sparkles size={13} /> {activeAddons.title}
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {activeAddons.items.map((addon) => (
                        <div
                          key={addon.name}
                          className="flex items-center justify-between text-xs py-2 px-3 rounded-sm bg-dongker-950/60 border border-washi-100/10"
                        >
                          <span className="text-washi-100 flex items-center gap-2">
                            {addon.name}
                            {addon.bestSeller && (
                              <span className="w-1.5 h-1.5 rounded-full bg-hanko" title="Best Seller" />
                            )}
                          </span>
                          <span className="font-mono text-brass font-medium">
                            {addon.price}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Sticky Desktop 3D Stage */}
          <div className="hidden lg:block lg:col-span-5 sticky top-28">
            <div className="wabi-card rounded-sm overflow-hidden p-5">
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-washi-100/10">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.24em] text-brass">
                    Pratinjau 3D Interaktif
                  </span>
                  <h3 className="font-display text-2xl text-washi-50 mt-1">
                    {activeItem?.name}
                  </h3>
                </div>
                <span className="px-3.5 py-1.5 rounded-full bg-dongker-950/90 border border-brass/50 font-mono text-sm text-brass font-semibold">
                  {activeItem?.price}
                </span>
              </div>

              <div className="h-[390px] relative mt-2">
                <ShowcaseCanvas item={activeItem} />
              </div>

              <div className="pt-4 border-t border-washi-100/10 space-y-2">
                <p className="text-xs text-stone-muted leading-relaxed">
                  {activeItem?.description}
                </p>
                <div className="flex items-center justify-between text-[11px] text-washi-200/55 pt-1">
                  <span className="inline-flex items-center gap-1.5">
                    <Rotate3d size={13} className="text-brass" /> Drag untuk rotasi bebas
                  </span>
                  {activeItem?.bestSeller && (
                    <span className="text-hanko font-medium uppercase tracking-[0.18em] text-[10px]">
                      ★ Best Seller
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile 3D Preview Modal */}
      <AnimatePresence>
        {mobileModalItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 lg:hidden bg-dongker-950/90 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setMobileModalItem(null)}
          >
            <motion.div
              initial={{ scale: 0.92, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.92, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md wabi-card rounded-sm p-5 relative"
            >
              <button
                onClick={() => setMobileModalItem(null)}
                className="absolute top-4 right-4 p-1.5 text-washi-200/70 hover:text-brass"
                aria-label="Tutup preview 3D"
              >
                <X size={20} />
              </button>
              <span className="text-[10px] uppercase tracking-[0.24em] text-brass">
                {mobileModalItem.group}
              </span>
              <h3 className="font-display text-2xl text-washi-50 pr-8">
                {mobileModalItem.name}
              </h3>
              <div className="h-[300px] my-2">
                <ShowcaseCanvas item={mobileModalItem} />
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-washi-100/10">
                <span className="text-xs text-stone-muted max-w-[70%]">
                  {mobileModalItem.description}
                </span>
                <span className="font-mono text-sm font-semibold px-3 py-1 rounded-full bg-dongker-950 border border-brass/50 text-brass">
                  {mobileModalItem.price}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
