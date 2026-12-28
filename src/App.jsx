import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import MoodSection from './components/MoodSection'
import StorySection from './components/StorySection'
import SignatureSection from './components/SignatureSection'
import MenuSection from './components/MenuSection'
import PromisesSection from './components/PromisesSection'
import Footer from './components/Footer'

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState('beef-burger')
  const [bagCount, setBagCount] = useState(0)
  const [toast, setToast] = useState(null)

  const handlePickCategory = (categoryId) => {
    setSelectedCategory(categoryId)
    document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })
  }

  const handleAddToBag = (item) => {
    setBagCount((c) => c + 1)
    setToast(`${item.name} (${item.price}) ditambahkan!`)
    window.clearTimeout(window.__gohanToast)
    window.__gohanToast = window.setTimeout(() => setToast(null), 2200)
  }

  return (
    <div className="min-h-screen bg-cream-100 text-ink">
      <Navbar bagCount={bagCount} />

      <main>
        <HeroSection />
        <MoodSection onPickCategory={handlePickCategory} />
        <StorySection />
        <SignatureSection onAddToBag={handleAddToBag} />
        <MenuSection
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          onAddToBag={handleAddToBag}
        />
        <PromisesSection />
      </main>

      <Footer />

      {/* Playful Toast Notification */}
      {/* Pembungkus yang menengahkan: framer-motion menimpa transform, jadi jangan pakai translate */}
      <div
        role="status"
        className="pointer-events-none fixed inset-x-0 bottom-6 z-50 flex justify-center px-4"
      >
        <AnimatePresence>
          {toast && (
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.92 }}
              className="max-w-full text-center bg-brand-950 text-cream-50 font-display font-bold text-xs sm:text-sm px-5 py-3 rounded-full border-2 border-amberpop shadow-pop"
            >
              {toast}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
