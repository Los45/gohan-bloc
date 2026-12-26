import { motion } from 'framer-motion'

const PILLARS = [
  {
    jp: '藍染',
    title: 'Aizome Dongker',
    desc: 'Palet biru dongker terinspirasi pewarna indigo Jepang klasik — tenang, dalam, dan berkarakter di setiap sudut pengalaman digital Gohan Bloc.',
  },
  {
    jp: '間',
    title: 'Ma — Ruang Bernapas',
    desc: 'Harmoni ruang kosong yang memberi fokus pada setiap cangkir kopi, burger smash, dan semangkuk rice bowl hangat tanpa distraksi berlebih.',
  },
  {
    jp: '渋み',
    title: 'Shibumi — Rasa Otentik',
    desc: 'Bahan pilihan dengan racikan saus khas Gohan: mulai dari Gula Aren, Kyoto Matcha, sambal pedas Gohan, hingga BBQ peeper sauce.',
  },
]

export default function PhilosophySection() {
  return (
    <section id="filosofi" className="relative py-24 lg:py-32 border-t border-washi-100/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.75 }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-3 mb-4">
              <span className="h-[1px] w-8 bg-brass/70" />
              <span className="text-[11px] uppercase tracking-[0.28em] text-brass">
                Filosofi Design
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl text-washi-50 leading-tight">
              Keindahan dalam Ketidaksempurnaan{' '}
              <span className="font-serif italic text-brass-light font-normal">
                Wabi-Sabi
              </span>
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.75, delay: 0.12 }}
            className="text-sm text-stone-muted max-w-md leading-relaxed"
          >
            Setiap detail di Gohan Bloc dirancang sebagai titik jeda di tengah hiruk pikuk kota —
            memadukan kerajinan kopi, sajian mengenyangkan, dan ketenangan estetika modern Jepang.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PILLARS.map((pillar, idx) => (
            <motion.article
              key={pillar.title}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7, delay: idx * 0.12 }}
              className="wabi-card p-8 rounded-sm transition-all duration-300 group"
            >
              <div className="flex items-start justify-between mb-6">
                <span className="font-display text-4xl text-brass/80 group-hover:text-brass transition-colors">
                  {pillar.jp}
                </span>
                <span className="font-mono text-xs text-washi-200/35">0{idx + 1}</span>
              </div>
              <h3 className="font-display text-xl text-washi-50 tracking-wide mb-3">
                {pillar.title}
              </h3>
              <p className="text-sm text-stone-muted leading-relaxed">{pillar.desc}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
