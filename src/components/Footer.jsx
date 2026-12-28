import { asset } from '../asset'
import { ArrowRight } from 'lucide-react'

export default function Footer() {
  return (
    <footer id="contact" className="relative bg-brand-700 text-cream-50 overflow-hidden">
      {/* Top Organic Wave */}
      <div className="leading-none -mt-1">
        <svg viewBox="0 0 1440 70" className="w-full h-10 sm:h-16 block" preserveAspectRatio="none">
          <path
            d="M0,0 L1440,0 L1440,35 C1200,82 960,10 720,42 C480,74 240,12 0,38 Z"
            fill="#FFF6E6"
          />
        </svg>
      </div>

      {/* Big Bold CTA Banner */}
      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 pt-10 pb-20 text-center">
        <span className="inline-block font-display font-bold uppercase text-xs tracking-[0.2em] text-amberpop-light mb-3">
          Don&apos;t Listen To Your Mind
        </span>
        <h2 className="font-display font-bold uppercase text-4xl sm:text-6xl lg:text-7xl leading-[0.95] text-cream-50 max-w-4xl mx-auto">
          Your Mood Is Calling,
          <span className="block text-stroke-cream mt-1">Pick Up!</span>
        </h2>
        <p className="text-sm sm:text-base text-cream-100/85 mt-4 max-w-md mx-auto">
          Kopi segar, burger smash hangat, dan rice bowl mantap setiap hari 10.00 – 23.00 WIB.
        </p>

        <div className="mt-8">
          <a
            href="#menu"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-cream-50 text-brand-900 font-extrabold text-xs uppercase tracking-[0.14em] shadow-pop hover:bg-amberpop hover:text-cream-50 transition-all"
          >
            Place An Order <ArrowRight size={16} />
          </a>
        </div>

        {/* Peeking Real Photos on Desktop Bottom Corners */}
        <div className="hidden lg:block absolute -bottom-6 -left-6 w-52 h-44 rounded-3xl bg-cream-50 border-[3px] border-brand-950 p-2 shadow-pop rotate-6">
          <img
            src={asset('/menu/items/smashzilla.jpg')}
            alt="Smashzilla"
            className="w-full h-full object-contain blend-photo"
          />
        </div>
        <div className="hidden lg:block absolute -bottom-6 -right-6 w-52 h-44 rounded-3xl bg-cream-50 border-[3px] border-brand-950 p-2 shadow-pop -rotate-6">
          <img
            src={asset('/menu/items/big-fries.jpg')}
            alt="Big Fries"
            className="w-full h-full object-contain blend-photo"
          />
        </div>
      </div>

      {/* Bottom Dark Navy Strip */}
      <div className="relative z-10 bg-brand-950 border-t-2 border-brand-950 py-5 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <a
            href="#home"
            className="inline-flex items-center bg-cream-100 px-3.5 py-1.5 rounded-full hover:scale-105 transition-transform"
            aria-label="GOHANBLOC"
          >
            <img
              src={asset('/brand/gohan-wordmark-navy.png')}
              alt="GOHANBLOC"
              className="h-5 w-auto object-contain blend-photo"
            />
          </a>
          <div className="flex items-center gap-6 font-bold uppercase tracking-[0.14em] text-cream-100/80">
            <a href="#home" className="hover:text-amberpop transition-colors">Home</a>
            <a href="#menu" className="hover:text-amberpop transition-colors">Menus</a>
            <a href="#story" className="hover:text-amberpop transition-colors">Our Story</a>
            <a href="#contact" className="hover:text-amberpop transition-colors">Contact</a>
          </div>
          <span className="text-cream-100/60">© {new Date().getFullYear()} GOHANBLOC · @gohanbloc</span>
        </div>
      </div>
    </footer>
  )
}
