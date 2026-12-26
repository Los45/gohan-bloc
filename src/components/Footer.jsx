import { Clock, Instagram, MapPin, Phone } from 'lucide-react'

export default function Footer() {
  return (
    <footer
      id="kunjungi"
      className="relative border-t border-washi-100/12 bg-dongker-950/95 pt-20 pb-12"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-14 border-b border-washi-100/10">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-5">
            <div className="flex items-center gap-3">
              <div className="hanko-seal w-10 h-10 rounded-sm flex items-center justify-center font-display text-sm select-none">
                飯塊
              </div>
              <div>
                <p className="font-display text-xl tracking-[0.18em] text-washi-50 font-semibold">
                  GOHAN BLOC
                </p>
                <p className="text-[10px] uppercase tracking-[0.28em] text-brass">
                  Coffee &amp; Kitchen
                </p>
              </div>
            </div>
            <p className="text-sm text-stone-muted leading-relaxed max-w-sm">
              Ruang singgah bernuansa biru dongker &amp; Japanese Wabi-Sabi Modern untuk
              pecinta kopi creamy, smash burger, beef rice bowl, dan toast hangat.
            </p>
          </div>

          {/* Info Columns */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-xs uppercase tracking-[0.26em] text-brass font-medium">
              Jam &amp; Lokasi
            </h4>
            <ul className="space-y-3 text-sm text-washi-200/80">
              <li className="flex items-start gap-3">
                <Clock size={16} className="text-brass shrink-0 mt-0.5" />
                <span>Setiap Hari · 10.00 – 23.00 WIB</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-brass shrink-0 mt-0.5" />
                <span>Gohan Bloc Space — Indonesia</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone size={16} className="text-brass shrink-0 mt-0.5" />
                <span>Tersedia Dine-In, Takeaway &amp; Delivery</span>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-xs uppercase tracking-[0.26em] text-brass font-medium">
              Menu Utama
            </h4>
            <ul className="space-y-2.5 text-sm text-stone-muted">
              <li>
                <a href="#menu" className="hover:text-brass transition-colors">
                  Coffee &amp; Milk Base
                </a>
              </li>
              <li>
                <a href="#menu" className="hover:text-brass transition-colors">
                  Signature Beef &amp; Chicken Burgers
                </a>
              </li>
              <li>
                <a href="#menu" className="hover:text-brass transition-colors">
                  Beef &amp; Chicken Rice Bowls
                </a>
              </li>
              <li>
                <a href="#combo-highlight" className="hover:text-brass transition-colors">
                  Gohan Combo Sets
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-muted">
          <p>© {new Date().getFullYear()} Gohan Bloc. Dirancang dengan estetika Wabi-Sabi Modern.</p>
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 text-washi-200/70">
              <Instagram size={14} className="text-brass" /> @gohanbloc
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
