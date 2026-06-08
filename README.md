<div align="center">

# 🎓 XII RPL Memory — Class of 2026

**Website Kenangan Kelas XII RPL**  
*Sebuah persembahan digital untuk mengabadikan momen, semangat, dan kenangan tak terlupakan bersama.*

[![Next.js](https://img.shields.io/badge/Next.js-16.2-black?style=for-the-badge&logo=next.js)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-12-EE4B96?style=for-the-badge&logo=framer)](https://www.framer.com/motion)
[![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000000?style=for-the-badge&logo=vercel)](https://vercel.com)

</div>

---

## 📖 Tentang Proyek

**XII RPL Memory** adalah website kenangan interaktif yang dibuat khusus untuk mengabadikan perjalanan kelas **XII RPL angkatan 2026**. Website ini menampilkan profil seluruh siswa beserta kutipan inspiratif mereka, galeri momen berharga bersama, serta ucapan dari wali kelas.

Website ini dibangun dengan teknologi modern agar tampil elegan, cepat, dan responsif di semua perangkat — sebagai kenangan yang layak untuk diingat selamanya.

---

## ✨ Fitur Utama

| Fitur | Deskripsi |
|-------|-----------|
| 🎬 **Hero Animasi** | Seksi pembuka dengan efek marquee teks dan typewriter yang memukau |
| 👩‍🏫 **Profil Wali Kelas** | Halaman penghormatan untuk Bu Ratna Sugih Martini beserta kutipan beliau |
| 🎓 **Galeri Siswa** | Kartu profil interaktif untuk semua **26 siswa** XII RPL lengkap dengan foto & quote |
| 📸 **Galeri Momen** | Kumpulan foto kenangan kelas yang ditampilkan dalam layout yang menarik |
| 🌐 **Navbar Responsif** | Navigasi halaman yang smooth dan adaptif di semua ukuran layar |
| ✍️ **Efek Nama Interaktif** | Nama siswa dengan animasi fisika berbasis mouse |
| 💨 **Animasi Halus** | Transisi dan micro-animation menggunakan Framer Motion di seluruh halaman |

---

## 🛠️ Teknologi yang Digunakan

- **[Next.js 16](https://nextjs.org)** — Framework React untuk performa optimal dengan App Router
- **[React 19](https://react.dev)** — Library UI untuk komponen interaktif
- **[TypeScript](https://www.typescriptlang.org)** — Superset JavaScript dengan type safety
- **[Framer Motion](https://www.framer.com/motion)** — Library animasi deklaratif untuk React
- **CSS Modules** — Styling modular per komponen agar tidak terjadi konflik style
- **[Vercel](https://vercel.com)** — Platform deployment dengan CDN global

---

## 🗂️ Struktur Proyek

```
memory-web/
├── public/
│   └── images/           # Foto siswa, wali kelas, dan momen kelas
├── src/
│   ├── app/              # Layout & halaman utama (Next.js App Router)
│   ├── components/       # Komponen UI reusable
│   │   ├── Hero.tsx              # Seksi pembuka dengan animasi marquee
│   │   ├── Navbar.tsx            # Navigasi responsif
│   │   ├── Teacher.tsx           # Profil wali kelas
│   │   ├── Students.tsx          # Galeri kartu profil siswa
│   │   ├── Moments.tsx           # Galeri foto kenangan
│   │   ├── Footer.tsx            # Footer halaman
│   │   ├── InteractiveName.tsx   # Animasi nama dengan efek interaktif
│   │   ├── PhysicsWord.tsx       # Efek fisika pada teks
│   │   └── TypewriterEffect.tsx  # Animasi teks mengetik
│   └── data/
│       └── websiteData.json      # Data seluruh siswa, guru, & momen
└── ...config files
```

---

## 🚀 Cara Menjalankan Secara Lokal

**Prasyarat:** Node.js versi 18 atau lebih baru.

```bash
# 1. Clone repository ini
git clone https://github.com/<username>/kelas_rpl_memory.git

# 2. Masuk ke direktori project
cd kelas_rpl_memory/memory-web

# 3. Install semua dependensi
npm install

# 4. Jalankan server pengembangan
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser untuk melihat hasilnya.

---

## 👨‍🎓 Siswa XII RPL — Angkatan 2026

Website ini menampilkan profil dari **26 siswa** XII RPL, mulai dari:
Abie, Ahnaf, Alfino, Alif, Arkan, Daffa, Danish, Fahri, Fatih, Ghobab, Ijaz, Isabel, Farel, Raihan, Reinaldi, Abi Yazid, Alfan, Kenzo, Maulidan, Sholahudin, Munalula, Rafael, Satria, Tegar, Varen, hingga Wita.

Setiap siswa memiliki halaman profil dengan foto dan kutipan motivasi pilihan mereka sendiri.

---

## 👩‍🏫 Wali Kelas

**Ibu Ratna Sugih Martini**
> *"Jangan biarkan lelah menghentikan langkahmu. Dengan niat yang kuat dan usaha sungguh-sungguh, setiap kesulitan pasti ada kemudahan..."*

---

## 🌐 Live Demo

Website ini telah di-deploy di **Vercel** dan dapat diakses secara online. *(Tambahkan link deployment di sini)*

---

## 📄 Lisensi

Proyek ini dibuat untuk keperluan kenangan kelas dan bersifat non-komersial.  
© 2026 XII RPL — All Rights Reserved.

---

<div align="center">
  <i>Dibuat dengan ❤️ oleh siswa XII RPL sebagai kenangan yang tak terlupakan — Class of 2026</i>
</div>
