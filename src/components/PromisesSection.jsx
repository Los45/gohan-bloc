import { asset } from '../asset'
import { motion } from 'framer-motion'
import { ArrowRight, ChefHat, Leaf, PackageCheck } from 'lucide-react'

export default function PromisesSection() {
  return (
    <section className="py-20 sm:py-24 bg-cream-100 border-t-2 border-brand-950/10 overflow-hidden">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block font-display font-bold uppercase text-xs tracking-[0.2em] text-brand-700 bg-brand-100 border border-brand-700/20 px-4 py-1.5 rounded-full mb-4">
            Our Promises
          </span>
          <h2 className="font-display font-bold uppercase text-4xl sm:text-5xl text-ink leading-[1.02]">
            Fun To Eat
            <span className="block text-brand-700">Serious To Make</span>
          </h2>
        </div>

        {/* Center Photo with 3 Callouts */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Callout */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            className="lg:col-span-4 space-y-6 text-center lg:text-right"
          >
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-brand-700 font-display font-bold text-xl">
                <span>Made Fresh</span>
                <ChefHat size={20} />
              </div>
              <p className="text-xs sm:text-sm text-ink-soft leading-relaxed">
                Dimasak saat kamu pesan, bukan sebelumnya — biar juicy &amp; hangat sampai gigitan terakhir.
              </p>
            </div>
            <a
              href="#menu"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-brand-700 text-cream-50 text-xs font-extrabold uppercase tracking-[0.12em] shadow-pop-sm hover:bg-amberpop transition-colors"
            >
              Get One Right Now <ArrowRight size={14} />
            </a>
          </motion.div>

          {/* Center Real Menu Photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            className="lg:col-span-4 flex justify-center"
          >
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-[36px] bg-cream-50 border-[3px] border-brand-950 shadow-pop p-4 flex items-center justify-center rotate-2">
              <img
                loading="lazy"
                decoding="async"
                src={asset('/menu/items/gohan-fire-chicken.jpg')}
                alt="Gohan Fire Chicken Burger"
                className="w-full h-full object-contain rounded-2xl blend-photo"
              />
            </div>
          </motion.div>

          {/* Right Callouts */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            className="lg:col-span-4 space-y-8 text-center lg:text-left"
          >
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-brand-700 font-display font-bold text-xl">
                <Leaf size={20} />
                <span>Real Ingredients</span>
              </div>
              <p className="text-xs sm:text-sm text-ink-soft leading-relaxed">
                Beef shortplate, ayam crispy tanpa tulang, gula aren asli, dan Kyoto matcha pilihan.
              </p>
            </div>

            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-brand-700 font-display font-bold text-xl">
                <PackageCheck size={20} />
                <span>Packed With Care</span>
              </div>
              <p className="text-xs sm:text-sm text-ink-soft leading-relaxed">
                Panas tetap hangat, dingin tetap segar. Packaging rapi Gohan Bloc siap menemani harimu.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
