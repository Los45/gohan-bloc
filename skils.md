# GOHANBLOC — Project Skills, Design System, Workflow & Todo List

Dokumentasi teknis dan kreatif resmi untuk landing page **GOHANBLOC** (`#1 Smashed Burger in S-Town` — Coffee, Burgers, Rice Bowls & Toast).

---

## 1. Ringkasan Proyek

| Properti | Detail |
| :--- | :--- |
| **Nama Brand** | **GOHANBLOC** |
| **Tagline** | `#1 Smashed Burger in S-Town` · `Bold Flavor, Real Mood` |
| **Tujuan** | Landing page responsif, playful, modern, cepat, menampilkan foto produk asli & katalog lengkap beserta harga resmi |
| **Tech Stack** | React 18, Vite 5, Tailwind CSS 3.4, Framer Motion 11, Lucide React |
| **Repository** | `https://github.com/Los45/gohan-bloc` (branch `main`, private) |
| **Issue Desain** | `https://github.com/Los45/gohan-bloc/issues/1` |
| **Catatan Lokal** | File `promnt` **tidak** di-commit / di-push (sudah dikecualikan di `.gitignore`) |

> **Riwayat Evolusi Desain**
> 1. **v1 (Arsip)**: Konsep *Japanese Wabi-Sabi Modern* biru dongker dengan model 3D interaktif (Three.js / R3F). Commit lokal awal: `f90d02b`.
> 2. **v2 (Aktif)**: Desain **Bold Playful Royal Blue & Warm Cream** tanpa 3D, diganti penuh dengan **foto asli dari 8 poster menu** + logo resmi **GOHANBLOC** + font flared serif **`Fraunces`** (ukuran bundle turun dari `1,225 kB` → **`308 kB`**, build ~3× lebih cepat).

---

## 2. Todo List

### Selesai
- [x] Setup proyek React 18 + Vite 5 + Tailwind CSS + Framer Motion + Lucide React
- [x] Menambahkan `.gitignore` (mengecualikan `node_modules/`, `dist/`, dan catatan lokal `promnt`)
- [x] Menyalin 8 poster menu asli ke `public/menu/`
- [x] Melakukan crop 36 foto produk satuan ke `public/menu/items/` (termasuk penyesuaian ulang batas atas cup & bowl agar bebas teks terpotong)
- [x] Memasang logo resmi `gohan-wordmark.jpg` di Navbar & Footer dan `gohan-badge.jpg` di Hero
- [x] Menerapkan palet warna biru royal `#0038A8` + krem hangat `#FFF6E6` + aksen amber `#F28C28`
- [x] Menyelaraskan tipografi display ke **`Fraunces`** (`SOFT 100`, `WONK 1`) + **`Plus Jakarta Sans`**
- [x] Menghapus seluruh komponen 3D (`src/components/three/`) dan komponen lama (`PhilosophySection.jsx`, `ComboHighlightSection.jsx`)
- [x] Membangun seluruh section landing page v2:
  - [x] `Navbar.jsx` (wordmark resmi, bag counter, CTA `ORDER NOW →`, drawer mobile)
  - [x] `HeroSection.jsx` (`BOLD FLAVOR / REAL MOOD`, foto Smashzilla, badge `#1 Smashed Burger in S-Town`, floating card Gohan Aren, marquee ticker)
  - [x] `MoodSection.jsx` (4 kartu accordion interaktif: Coffee, Big, Shared, Cold Mood)
  - [x] `StorySection.jsx` (`GOOD FOOD LIFTS A MOOD` dengan foto menu inline)
  - [x] `SignatureSection.jsx` (gelombang SVG biru, 3 arch card: Big Fries, Smashzilla *Fan Fav!*, Gohan Aren)
  - [x] `MenuSection.jsx` (katalog 8 kategori + add-on + toggle mode `Katalog` / `Poster Menu` dengan lightbox zoom)
  - [x] `PromisesSection.jsx` (`FUN TO EAT, SERIOUS TO MAKE` dengan foto Gohan Fire Chicken)
  - [x] `Footer.jsx` (banner CTA biru dengan foto peeking Smashzilla & Big Fries + footer biru tua)
- [x] Verifikasi `npm run build` sukses tanpa error/warning
- [x] Membuat GitHub Issue `#1` dan komentar detail commit awal (`f90d02b`)

### Berikutnya / Pengembangan Lanjutan
- [ ] Push commit lokal `main` ke GitHub (login Git Credential Manager di browser dari terminal lokal)
- [ ] Commit & push perubahan **desain v2** (logo resmi, font `Fraunces`, penghapusan 3D, aset gambar `public/brand/` & `public/menu/`)
- [ ] Opsional: bersihkan dependency Three.js yang sudah tidak terpakai di `package.json` (`three`, `@react-three/fiber`, `@react-three/drei`)
- [ ] Opsional: lengkapi **drawer keranjang belanja** (saat ini `bagCount` bertambah & menampilkan toast notifikasi)
- [ ] Opsional: tambahkan integrasi tombol pesan langsung ke **WhatsApp / GoFood / GrabFood / ShopeeFood**
- [ ] Opsional: ganti informasi alamat outlet, jam operasional final, dan nomor kontak resmi di `Footer.jsx`
- [ ] Opsional: konversi gambar `.jpg` di `public/menu/` dan `public/brand/` ke `.webp` atau PNG transparan agar ukuran lebih ringan dan tepi produk semakin rapi
- [ ] Opsional: tambahkan Open Graph meta tag (`og:image`, `og:title`) untuk preview link saat dibagikan ke WhatsApp/Instagram
- [ ] Deploy produksi (Vercel / Netlify / Cloudflare Pages)

---

## 3. Design System

### 3.1 Palet Warna (`tailwind.config.js`)

| Token | Hex | Kegunaan |
| :--- | :--- | :--- |
| `brand-950` | `#051A4D` | Shadow pop, marquee ticker, footer strip, border tegas |
| `brand-900` | `#07246B` | Judul kartu, teks di atas pill krem |
| `brand-800` | `#032E8A` | Hover tombol biru |
| `brand-700` | `#0038A8` | **Warna utama** — Hero, Signature Picks, Footer CTA, tombol utama (disamakan dengan logo resmi) |
| `brand-600` | `#0D4AC2` | Aksen gradien / hover terang |
| `brand-500` | `#1D61E0` | Ambient glow di belakang Hero |
| `brand-100` | `#E2ECFF` | Pill badge label section, latar kotak add-on & harga |
| `cream-50` | `#FFFCF5` | Latar kartu, frame foto produk, arch card |
| `cream-100` | `#FFF6E6` | **Latar utama halaman**, Navbar, gelombang transisi |
| `cream-200` | `#F7EBD5` | Variasi krem lembut |
| `cream-300` | `#EEDAB8` | Border/aksen krem hangat |
| `amberpop` | `#F28C28` | Aksen kontras (Cold Mood, tombol hover, dot marquee, badge) |
| `amberpop-light` | `#F9B05C` | Highlight teks di atas biru |
| `amberpop-dark` | `#D47112` | Teks aksen kecil di atas krem |
| `ink` | `#0D1C3D` | Warna teks utama di atas latar krem |
| `ink-soft` | `#3A4A6B` | Warna teks sekunder / deskripsi menu |
| `sealred` | `#D12B2B` | Badge `BEST SELLER` pada kartu katalog |

### 3.2 Tipografi & Font (`index.html`, `src/index.css`)

| Peran | Font Family | Weight & Setting | Pemakaian |
| :--- | :--- | :--- | :--- |
| **Display / Heading** | **`Fraunces`** (Google Fonts) | `700–900`, `font-variation-settings: 'SOFT' 100, 'WONK' 1;`, `letter-spacing: -0.02em` | Headline hero (`BOLD FLAVOR / REAL MOOD`), judul section, judul kartu, harga, badge. Karakter *flared retro-serif* & lekukan hurufnya diselaraskan dengan wordmark **`GOHANBLOC`**. |
| **Body / UI** | **`Plus Jakarta Sans`** (Google Fonts) | `400, 500, 600, 700, 800` | Navigasi, deskripsi menu, paragraf, tombol uppercase (`tracking-[0.12em]`) |

URL Google Fonts aktif di `index.html`:
```html
https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght,SOFT,WONK@9..144,700..900,100,1&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap
```

### 3.3 Gaya Visual, Shadow & Shape
- **Hard Pop Shadow**:
  - `shadow-pop`: `0 6px 0 #051A4D`
  - `shadow-pop-sm`: `0 4px 0 #051A4D`
  - `shadow-pop-cream`: `0 6px 0 rgba(255, 246, 230, 0.2)`
- **Outlined Display Text**: `.text-stroke-cream` (`color: transparent; -webkit-text-stroke: 2.5px #fff6e6;`)
- **Arch Card**: `.arch-card` (`border-radius: 28px 28px 18px 18px;`) untuk kartu *Signature Picks*
- **Blend Mode Foto Produk**: `.blend-photo` (`mix-blend-mode: multiply;`) agar latar putih/krem foto produk & wordmark menyatu mulus di atas permukaan krem tanpa kotak kasar
- **Border Konsisten**: `border-2` / `border-[3px] border-brand-950` memberi kesan stiker retro tegas
- **Animasi CSS**:
  - `.animate-marquee`: ticker horizontal tak berujung `24s linear infinite` (pause saat hover)
  - `.animate-float-slow`: efek mengambang halus `4.5s ease-in-out infinite` untuk foto hero
- **Motion Grafik (Framer Motion)**:
  - Entry hero fade + slide + scale
  - `layout` spring animation pada 4 kartu accordion `MoodSection`
  - `AnimatePresence mode="wait"` saat berpindah tab kategori menu
  - Modal lightbox zoom pada tab `Poster Menu`
  - Toast notifikasi dinamis saat klik `Add to Bag`

### 3.4 Aturan Responsivitas
- **Mobile (`< 640px`)**: Navbar hamburger drawer, accordion mood tersusun vertikal, katalog 1 kolom, poster menu 1 kolom.
- **Tablet (`640px–1023px`)**: Katalog 2 kolom, Signature Picks tetap rapi, modal lightbox adaptif.
- **Desktop (`>= 1024px`)**: Hero 3 kolom (`Copy` – `Burger` – `Mini Card`), Mood accordion 4 panel horizontal, Signature Picks 3 kolom dengan kartu tengah sedikit menonjol (`md:-mt-6`), Katalog 3–4 kolom, Footer corner peeking photos aktif.

---

## 4. Inventaris Aset

### 4.1 Aset Brand (`public/brand/`)

| File | Sumber & Keterangan | Dipakai Di |
| :--- | :--- | :--- |
| `gohan-wordmark.jpg` | Crop wordmark resmi **`GOHANBLOC`** biru `#0038A8` di atas krem | `Navbar.jsx` (multiply blend), `Footer.jsx` (dalam pill krem) |
| `gohan-badge.jpg` | Crop emblem biru **`#1 SMASHED BURGER IN S-TOWN`** dengan ikon burger `GOHAN BLOC` | `HeroSection.jsx` (stiker hero kanan atas) |

### 4.2 Poster Menu Asli (`public/menu/` — 8 File)

| File | Kategori | Dimensi |
| :--- | :--- | :--- |
| `coffee-base.jpg` | Coffee Base | `1169 × 1536` |
| `milk-choco-tea.jpg` | Milk, Choco & Tea Base | `1170 × 1577` |
| `beef-burgers.jpg` | Signature Beef Burger | `1170 × 1490` |
| `chicken-burgers.jpg` | Chicken Burgers | `1170 × 1547` |
| `beef-rice-bowl.jpg` | Beef Rice Bowl | `1170 × 1566` |
| `chicken-rice-bowl.jpg` | Chicken Rice Bowl | `1170 × 1560` |
| `snack-toast.jpg` | Snack & Toast | `1169 × 1573` |
| `combo.jpg` | Gohan Combo | `1170 × 1511` |

### 4.3 Foto Produk Satuan (`public/menu/items/` — 36 File)

| Grup | File |
| :--- | :--- |
| **Beef Burger** | `smashzilla.jpg`, `mr-smash-tan.jpg`, `master-peeper.jpg`, `son-goten.jpg` |
| **Chicken Burger** | `gohan-crunch.jpg`, `gohan-beast.jpg`, `gohan-fire-chicken.jpg` |
| **Beef Rice Bowl** | `kuro-beef.jpg`, `tare-beef.jpg`, `kara-beef.jpg`, `shiro-beef.jpg` |
| **Chicken Rice Bowl** | `gohan-strike.jpg`, `gohan-garlic.jpg`, `gohan-black.jpg`, `gohan-yaki.jpg` |
| **Coffee Base** | `gohan-aren.jpg`, `pista-bloc.jpg`, `caramel-gold.jpg`, `scotch-cream.jpg`, `golden-hour.jpg`, `cafelatte.jpg`, `americano.jpg` |
| **Milk, Choco & Tea** | `crimson-velvet.jpg`, `kyoto-matcha.jpg`, `mystic-taro.jpg`, `caramel-choko.jpg`, `lychee-kocha.jpg` |
| **Snack & Toast** | `matcha-toast.jpg`, `choco-toast.jpg`, `kame-toast.jpg`, `gohan-platter.jpg`, `big-fries.jpg` |
| **Gohan Combo** | `super-saiyan.jpg`, `the-smash-beast.jpg`, `warrior-combo.jpg`, `legendary-set.jpg` |

*(Catatan: beberapa varian serupa yang tidak di-crop terpisah seperti `small-fries`, `wedges`, `gohan-hame-toast`, `summer-kick`, `morning-glory`, `espresso`, `choko-creamy`, `pista-choko-nuts`, `gohan-kocha`, `natsu-lemon`, `ultimate-combo`, `supreme-meal` saat ini berbagi foto perwakilan terdekat atau poster kategori.)*

---

## 5. Struktur Direktori Proyek

```text
gohan block/
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── postcss.config.js
├── tailwind.config.js
├── vite.config.js
├── skils.md                        # File dokumentasi ini
├── promnt                          # Catatan lokal pribadi (di-ignore Git)
├── public/
│   ├── brand/
│   │   ├── gohan-badge.jpg
│   │   └── gohan-wordmark.jpg
│   └── menu/
│       ├── *.jpg                   # 8 poster menu asli
│       └── items/*.jpg             # 36 foto produk hasil crop
└── src/
    ├── main.jsx
    ├── index.css
    ├── App.jsx
    ├── data/
    │   └── menuData.js             # CATEGORIES, MENU_SHEETS, MOOD_CARDS, SIGNATURE_PICKS, MENU_ITEMS, ADDONS
    └── components/
        ├── Navbar.jsx
        ├── HeroSection.jsx
        ├── MoodSection.jsx
        ├── StorySection.jsx
        ├── SignatureSection.jsx
        ├── MenuSection.jsx
        ├── PromisesSection.jsx
        └── Footer.jsx
```

---

## 6. Ringkasan Data Menu & Harga Resmi (`src/data/menuData.js`)

- **Signature Beef Burger**: Smashzilla (`45K`), Mr.Smash-tan (`28K`), Master Peeper (`32K`), Son-Goten (`30K`) · Add-on: Single Cheese (`+4K`), Single Smash Patty (`+13K`), Scrambled Egg (`+5K`), Sunny Side Up (`+5K`)
- **Chicken Burgers**: Gohan Crunch (`19K`), Gohan Beast (`22K`), Gohan Fire Chicken (`22K`) · Add-on: Single Cheese (`+4K`), Chicken Crispy (`+10K`), Scrambled Egg (`+5K`), Sunny Side Up (`+5K`)
- **Coffee Base**: Creamy Coffee Milk (`18K`), Coffee Mocktail (`22K`), Espresso (`10K`), Cafelatte (`15K`), Americano (`15K`) · Extra: Extra Shot (`+5K`), Upsize 16oz (`+6K`), Oat Milk (`+7K`)
- **Milk, Choco & Tea Base**: Milk Base (`19K`), Choco Base (`21K`), Gohan Kocha (`8K`), Natsu Lemon (`13K`), Lychee Kocha (`15K`), Mineral Water (`5K`), Temulawak (`15K`), Soft Drink 250ml (`10K`), Soft Drink 350ml (`13K`)
- **Beef Rice Bowl**: Kuro Beef, Tare Beef, Kara Beef, Shiro Beef (semua `30K`) · Add-on: Beef Shortplate (`+10K`), Scrambled Egg (`+5K`), Sunny Side Up (`+5K`)
- **Chicken Rice Bowl**: Gohan Strike (`18K`), Gohan Garlic (`18K`), Gohan Black (`20K`), Gohan Yaki (`18K`) · Add-on: Chicken Crispy (`+10K`), Scrambled Egg (`+5K`), Sunny Side Up (`+5K`)
- **Snack & Toast**: Matcha/Choco French Toast (`17K`), Gohan Kame/Hame Toast (`27K`), Gohan Platter (`20K`), Small Fries (`13K`), Big Fries (`20K`), Wedges (`15K`) · Sauce Add-on (`+2K`)
- **Gohan Combo**: Super Saiyan (`45K`), Warrior Combo (`55K`), Ultimate Combo (`70K`), Supreme Meal (`80K`), The Smash Beast (`85K`), Legendary Set (`100K`)

---

## 7. Workflow Pengembangan

### 7.1 Menjalankan Lokal
```powershell
npm install
npm run dev
```

### 7.2 Menambah / Mengubah Menu
1. Simpan gambar poster baru di `public/menu/` dan/atau crop foto produk di `public/menu/items/` (JPG rasio bersih tanpa teks terpotong).
2. Tambahkan / perbarui entri pada `MENU_ITEMS` (dan `ADDONS` bila perlu) di `src/data/menuData.js`.
3. Gunakan path absolut `/menu/items/<nama-file>.jpg` pada field `image`.
4. Jalankan `npm run build` untuk memastikan tidak ada error.

### 7.3 Mengubah Logo / Font / Warna
- **Logo**: Ganti file di `public/brand/gohan-wordmark.jpg` dan `public/brand/gohan-badge.jpg` (otomatis terpasang di Navbar, Hero, dan Footer).
- **Font**: Ubah `<link>` Google Fonts di `index.html`, token `fontFamily` di `tailwind.config.js`, dan pengaturan variable font `.font-display` di `src/index.css`.
- **Warna**: Ubah token `colors.brand`, `colors.cream`, `colors.amberpop`, `colors.ink` di `tailwind.config.js` — seluruh komponen mengikuti token tersebut secara otomatis.

### 7.4 Build & Verifikasi Produksi
```powershell
npm run build
npm run preview
```
Hasil build terakhir (v2):
- `dist/index.html` — `1.06 kB` (`0.59 kB` gzip)
- `dist/assets/index-*.css` — `26.75 kB` (`5.57 kB` gzip)
- `dist/assets/index-*.js` — `308.23 kB` (`94.88 kB` gzip)

### 7.5 Workflow Git & GitHub
1. **Pastikan `promnt` tidak ikut di-commit** (cek dengan `git status` — file sudah ada di `.gitignore`).
2. Stage & commit perubahan:
   ```powershell
   git add -A
   git status
   git commit -m "feat: redesign Gohan Bloc with bold blue theme, real menu photos, and official branding"
   ```
3. Push ke GitHub (jalankan di terminal lokal Anda agar login browser Git Credential Manager bisa diselesaikan):
   ```powershell
   git push -u origin main
   ```
4. Catat ringkasan perubahan di GitHub Issue `#1` (`https://github.com/Los45/gohan-bloc/issues/1`).
