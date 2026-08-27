# PORTOFOLIO BUILD BY RAMANDHA AKBAR

Saya mahasiswa dengan minat kuat di bidang teknologi, khususnya pengembangan web dan aplikasi. Saya senang mempelajari hal baru melalui praktik langsung — mulai dari membangun website menggunakan HTML, CSS, dan JavaScript.

Saat ini saya sedang mencari kesempatan untuk menerapkan dan mengembangkan kemampuan tersebut melalui program magang, agar dapat berkontribusi sekaligus belajar langsung dari lingkungan kerja profesional.

## Skills

- Pengembangan front-end dasar hingga menengah (HTML, CSS, JavaScript)
- Familiar dengan proses deployment project, termasuk portofolio pribadi yang telah dipublikasikan secara online
- Terbiasa belajar teknologi baru secara mandiri untuk terus mengembangkan kemampuan

Website personal ini dibuat untuk mendapatkan interaksi dengan perusahaan dan pengguna online. Menggunakan aplikasi VS Code dan desain mandiri untuk hasil yang memuaskan.

Terima kasih telah meluangkan waktu untuk melihat profil ini. Saya terbuka untuk peluang kolaborasi maupun kesempatan magang ke depannya.

## Fitur

- Tampilan responsive (mobile dan desktop)
- Web bisa langsung diakses via mobile dan desktop PC
- Tombol khusus untuk kontak langsung
- Scroll progress indicator
- Smooth animations saat navigation
- Dark theme yang modern dan nyaman

## Teknologi

- HTML
- CSS
- JavaScript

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