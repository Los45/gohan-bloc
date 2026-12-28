import { asset } from '../asset'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

export default function StorySection() {
  return (
    <section id="story" className="py-16 sm:py-24 bg-cream-100 overflow-hidden">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 text-center">
        <span className="inline-block font-display font-bold uppercase text-xs tracking-[0.2em] text-brand-700 bg-brand-100 border border-brand-700/20 px-4 py-1.5 rounded-full mb-8">
          Our Story
        </span>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="font-display font-bold uppercase text-3xl sm:text-5xl lg:text-[3.85rem] leading-[1.18] tracking-tight text-ink space-y-2 sm:space-y-3"
        >
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <span>GOOD FOOD</span>
            <span className="inline-flex w-20 h-11 sm:w-28 sm:h-14 rounded-2xl bg-cream-50 border-2 border-brand-950 shadow-pop-sm overflow-hidden p-1 rotate-2">
              <img
                loading="lazy"
                decoding="async"
                src={asset('/menu/items/kuro-beef.jpg')}
                alt="Kuro Beef Rice Bowl"
                className="w-full h-full object-cover rounded-xl blend-photo"
              />
            </span>
          </div>

          <div>
            <span className="text-brand-700">LIFTS A MOOD</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <span>WE</span>
            <span className="inline-flex w-20 h-11 sm:w-28 sm:h-14 rounded-2xl bg-cream-50 border-2 border-brand-950 shadow-pop-sm overflow-hidden p-1 -rotate-2">
              <img
                loading="lazy"
                decoding="async"
                src={asset('/menu/items/matcha-toast.jpg')}
                alt="Matcha French Toast"
                className="w-full h-full object-cover rounded-xl blend-photo"
              />
            </span>
            <span>TOOK THAT</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <span>SERIOUSLY!</span>
            <span className="inline-flex w-20 h-11 sm:w-28 sm:h-14 rounded-2xl bg-cream-50 border-2 border-brand-950 shadow-pop-sm overflow-hidden p-1 rotate-3">
              <img
                loading="lazy"
                decoding="async"
                src={asset('/menu/items/gohan-fire-chicken.jpg')}
                alt="Gohan Fire Chicken Burger"
                className="w-full h-full object-cover rounded-xl blend-photo"
              />
            </span>
          </div>
        </motion.div>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-6">
          <p className="font-display font-bold text-sm sm:text-base text-brand-700 -rotate-2 max-w-[230px]">
            Fun on the outside. Serious about what&apos;s inside.
          </p>
          <a
            href="#menu"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-brand-700 text-cream-50 text-xs font-extrabold uppercase tracking-[0.12em] shadow-pop hover:bg-brand-800 transition-all"
          >
            Explore All Menu <ArrowRight size={15} />
          </a>
        </div>
      </div>
    </section>
  )
}
