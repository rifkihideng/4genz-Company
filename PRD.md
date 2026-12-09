# Product Requirements Document (PRD) — 4GENZ Company Profile

## 1. Ringkasan

Website company profile **4GENZ** — perusahaan teknologi independen — yang berfungsi sebagai etalase digital: memperkenalkan profil perusahaan, layanan, portofolio, galeri, dan wawasan, serta menyediakan kanal kontak dan formulir keluhan pelanggan.

## 2. Tujuan

- Meningkatkan kredibilitas dan visibilitas online 4GENZ.
- Menyediakan informasi lengkap tentang layanan dan profil perusahaan.
- Menjadi kanal resmi pengaduan/keluhan pelanggan.
- Mendukung SEO agar mudah ditemukan di mesin pencari.

## 3. Target Pengguna

- Calon klien yang mencari jasa pengembangan perangkat lunak/website.
- Klien eksisting yang ingin menyampaikan keluhan atau menghubungi tim.
- Kandidat mitra/kolaborator yang ingin mengenal 4GENZ.

## 4. Kebutuhan Fungsional

| ID | Fitur | Deskripsi |
|----|-------|-----------|
| F1 | Beranda (`/`) | Hero, tentang, layanan, pendekatan, portofolio, wawasan, FAQ, kontak |
| F2 | Profil perusahaan (`/company-profile`) | Visi, misi, nilai, dan tim |
| F3 | Galeri (`/galeri`) | Carousel dokumentasi |
| F4 | Wawasan (`/insights/[slug]`) | Artikel statis dengan `generateStaticParams` |
| F5 | Formulir keluhan (`/keluhan`) | Form validasi + submit ke `/api/keluhan` |
| F6 | Halaman 404 | `app/not-found.tsx` untuk URL tidak dikenal |
| F7 | Insiden keamanan (`/security-incident`) | Notice offline + langkah aman + `noindex` |
| F8 | Tema gelap/terang | Toggle + persist di `localStorage` |
| F9 | Navigasi responsif | Navbar atas (desktop) + bottom nav (mobile < 640px) |
| F10 | Loading screen | Animasi roket saat halaman pertama dibuka |

## 5. Kebutuhan Non-Fungsional

- **Performa:** animasi canvas hero ditunda setelah first paint; sprite dekoratif `fetchPriority=low`; gambar memakai `next/image`.
- **SEO:** metadata per halaman, Open Graph, Twitter card, title template `%s — 4GENZ`.
- **Aksesibilitas:** label form, atribut `aria-*`, `role="alert"`, dukungan keyboard, kontras warna.
- **Responsif:** mobile-first, mendukung safe-area iPhone (`viewportFit: cover`).
- **Keamanan:** halaman insiden tanpa detail teknis, `robots noindex`, kontak email terpusat.

## 6. Metrics Keberhasilan

- Halaman termuat < 3 detik (LCP) pada koneksi 4G.
- `npm run lint` dan `npx tsc --noEmit` lolos tanpa error.
- Semua route merespons status HTTP yang benar (200/404).
- Formulir keluhan berhasil mengirim dan menampilkan konfirmasi.

## 7. Di Luar Cakupan (Out of Scope)

- Backend penyimpanan keluhan (email/WhatsApp/database) — saat ini masih stub `console.log`.
- Autentikasi dan dashboard admin.
- Integrasi CMS untuk artikel.
