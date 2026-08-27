# Portfolio Ramandha Akbar

Website portfolio personal yang dibuat untuk showcase kemampuan dan pengalaman kerja. Dirancang dengan dark theme modern untuk memberikan interaksi yang baik dengan perusahaan dan pengguna online.

## Tentang

Saya mahasiswa semester 5 Sistem Informasi dengan minat kuat di bidang teknologi, khususnya pengembangan web dan aplikasi. Senang mempelajari hal baru melalui praktik langsung — mulai dari membangun website menggunakan HTML, CSS, dan JavaScript.

Saat ini sedang mencari kesempatan untuk menerapkan dan mengembangkan kemampuan melalui program magang/PKL di perusahaan yang tepat.

### Skills yang saya miliki

- Front-end development dasar hingga menengah (HTML, CSS, JavaScript)
- Familiar dengan proses deployment project online
- Terbiasa belajar teknologi baru secara mandiri
- Menggunakan VS Code untuk development

## Fitur

- **Responsive design** - Terlihat bagus di mobile dan desktop
- **Typewriter effect** - Judul role yang berubah-ubah otomatis
- **Dark theme** - Design yang nyaman di mata dan modern
- **Smooth animations** - Efek scroll yang halus saat navigation
- **Scroll progress bar** - Visual progress indicator di atas halaman
- **Mobile menu** - Tombol hamburger untuk navigasi mobile
- **Contact buttons** - Tombol langsung untuk email & WhatsApp
- **Fast & lightweight** - Pure HTML/CSS/JS tanpa framework berat

## Struktur folder

```
├── index.html      - Struktur halaman
├── style.css       - Styling & design
├── script.js       - Fungsi interaktif
├── .nojekyll       - Config GitHub Pages
├── images/         - Foto dan gambar
└── README.md       - File ini
```

## Cara edit & customize

### Update informasi pribadi

Buka `index.html` dan ganti:
- Nama dan judul/role
- Bio/deskripsi di hero section
- Timeline/pengalaman kerja
- Daftar skills
- Project yang pernah dikerjain
- Contact info dan social media

### Ganti warna

Di `style.css` cari `:root` dan ubah warna-warnanya:

```css
:root {
    --bg: #0B1120;           /* Warna background */
    --text: #E7ECF5;         /* Warna text */
    --accent: #F2A65A;       /* Warna tombol/highlight */
    --accent-2: #5EEAD4;     /* Warna accent kedua */
}
```

### Ganti foto profil

Replace file `images/profile-photo.jpg` dengan foto mu sendiri.

### Tambah project baru

Buka `index.html` di bagian Projects, copy section project yang ada terus ubah:
- Foto project
- Judul project
- Deskripsi
- Tech yang digunain

## Fitur utama

### 1. Typewriter Effect
Judul role (Software Developer, Data Enthusiast, dsb) berubah otomatis. Bisa diubah di `script.js`:

```javascript
const roles = [
    "Information Systems Student",
    "Software Developer",
    "Data Enthusiast",
    "UI/UX Explorer"
];
```

### 2. Scroll Animations
Elemen otomatis muncul dengan animasi saat discroll. Fungsinya di `script.js` pakai Intersection Observer API.

### 3. Responsive Design
Udah tested di mobile, tablet, dan desktop. Breakpoints di 768px, 1024px, 1280px. Desain yang sama baiknya di berbagai ukuran layar.

### 4. Scroll Progress Bar
Progress bar di atas halaman menunjukin posisi scroll. Fungsinya di `script.js`.

### 5. Mobile Menu
Menu mobile yang bisa dibuka/ditutup dengan tombol hamburger. Navigasi yang friendly untuk mobile users.

### 6. Direct Contact
Tombol kontak langsung ke email dan WhatsApp untuk memudahkan perusahaan/user yang tertarik menghubungi.

## Teknologi yang digunakan

- **HTML** - Struktur halaman
- **CSS** - Styling & responsive design  
- **JavaScript** - Interaktif & animations
- **VS Code** - Text editor untuk development

## Deploy ke internet

### GitHub Pages (gratis & paling mudah)

1. Push kode ke GitHub
2. Settings → Pages
3. Source: Deploy from a branch
4. Branch: main, Folder: /(root)
5. Save
6. Tunggu 1-2 menit, selesai!

Hasilnya: `https://username.github.io/repository-name`

### Hosting lain

Bisa juga deploy ke:
- Netlify (drag & drop)
- Vercel (connect GitHub)
- Cloudflare Pages
- Firebase Hosting

Semua gratis untuk static site.

## Contact

- Email: ramandhaakbar04@gmail.com
- WhatsApp: +62 813-8727-3072
- Instagram: @ramandhaakbar
- GitHub: @ramandhaakbar04-cloud