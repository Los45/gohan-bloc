import { useState } from 'react'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import PhilosophySection from './components/PhilosophySection'
import MenuSection from './components/MenuSection'
import ComboHighlightSection from './components/ComboHighlightSection'
import Footer from './components/Footer'
import { MENU_ITEMS } from './data/menuData'

export default function App() {
  const [activeItem, setActiveItem] = useState(MENU_ITEMS[0])

  return (
    <div className="relative min-h-screen bg-dongker-950 text-washi-100">
      {/* Subtle Wabi-Sabi Washi paper texture overlay */}
      <div className="washi-grain" aria-hidden="true" />

      <Navbar />

      <main>
        <HeroSection activeItem={activeItem} onSelectItem={setActiveItem} />
        <PhilosophySection />
        <MenuSection activeItem={activeItem} onSelectItem={setActiveItem} />
        <ComboHighlightSection onSelectItem={setActiveItem} />
      </main>

      <Footer />
    </div>
  )
}
