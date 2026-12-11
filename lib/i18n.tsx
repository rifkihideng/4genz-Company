"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type Lang = "id" | "en";

const dictionaries: Record<Lang, Record<string, string>> = {
  id: {
    // Navbar & navigasi
    "nav.beranda": "Beranda",
    "nav.tentang": "Tentang",
    "nav.layanan": "Layanan",
    "nav.portofolio": "Portofolio",
    "nav.galeri": "Galeri",
    "nav.keluhan": "Keluhan",
    "nav.kontak": "Kontak",
    "nav.faq": "FAQ",
    "nav.hubungiKami": "Hubungi Kami",

    // Footer
    "footer.desc":
      "Perusahaan teknologi independen yang membangun solusi digital untuk generasi berikutnya.",
    "footer.menu": "Menu",
    "footer.kontak": "Kontak",
    "footer.alamat": "Jl. Jalur Sutera Bar. Alam Sutera No.38K 7th Floor, RT.003/RW.006",
    "footer.jam": "Senin–Jumat, 09.00–17.00",
    "footer.copyright": "© 2026 4GENZ. Hak cipta dilindungi.",
    "footer.tagline": "Membangun Solusi Digital untuk Generasi Berikutnya.",

    // Hero
    "hero.badge": "Perusahaan Teknologi Independen",
    "hero.line1": "Membangun solusi",
    "hero.line2": "digital untuk",
    "hero.line3": "generasi berikutnya.",
    "hero.desc":
      "Kami mengubah ide menjadi pengalaman digital yang bermakna melalui teknologi, kreativitas, dan kolaborasi.",
    "hero.cta": "Jelajahi 4GENZ",

    "loading.desc": "Membangun solusi digital untuk generasi berikutnya.",

    // Tentang
    "about.label": "01 / Tentang Kami",
    "about.title": "Teknologi dengan perspektif yang berbeda.",
    "about.desc":
      "4GENZ adalah perusahaan teknologi yang digerakkan oleh generasi baru pemikir dan pembangun. Kami percaya teknologi harus membuat segalanya lebih sederhana, menciptakan peluang, dan menghidupkan ide.",

    // Layanan
    "services.label": "02 / Layanan Kami",
    "services.title": "Layanan kami.",
    "services.1.title": "Pengembangan Perangkat Lunak",
    "services.1.desc":
      "Solusi perangkat lunak andal yang dirancang sesuai kebutuhan dan tujuan bisnis Anda.",
    "services.2.title": "Pengembangan Website",
    "services.2.desc":
      "Website modern dan responsif yang menghubungkan brand dengan audiensnya.",
    "services.3.title": "Solusi Digital",
    "services.3.desc":
      "Pengalaman digital praktis yang mengubah tantangan kompleks menjadi peluang.",

    // Pendekatan
    "approach.label": "03 / Pendekatan Kami",
    "approach.title": "Dari ide menuju dampak yang berarti.",
    "approach.desc":
      "Setiap solusi hebat dimulai dari pemahaman. Kami bekerja secara kolaboratif, mengeksplorasi kemungkinan, dan membangun pengalaman digital dengan tujuan yang jelas.",

    // Portofolio
    "portfolio.label": "04 / Karya Pilihan",
    "portfolio.title": "Ide menjadi pengalaman nyata.",
    "portfolio.item1.tag": "Tampilan Proyek / 01",
    "portfolio.item1.title": "Kemungkinan kreatif.",
    "portfolio.item2.tag": "Tampilan Proyek / 02",
    "portfolio.item2.title": "Dirancang untuk dampak.",
    "portfolio.placeholder": "Pratinjau proyek masih placeholder.",

    // Wawasan
    "insights.label": "05 / Wawasan",
    "insights.title": "Pemikiran & wawasan.",
    "insights.cta": "Hubungi kami",
    "insights.readMore": "Baca selengkapnya",
    "insights.back": "Kembali ke Wawasan",
    "insights.toc": "Daftar Isi",

    // Testimoni
    "testimonials.label": "Testimoni",
    "testimonials.title": "Kata mereka tentang 4GENZ.",
    "testimonials.desc": "Cerita nyata dari klien yang sudah bekerja sama dengan kami.",

    // Kontak
    "contact.label": "06 / Kontak",
    "contact.line1": "Punya ide?",
    "contact.line2": "Mari kita wujudkan",
    "contact.line3": "bersama.",
    "contact.cta": "Hubungi kami",

    // FAQ
    "faq.label": "07 / FAQ",
    "faq.title": "Pertanyaan yang sering diajukan.",
    "faq.1.q": "Berapa biaya sebuah proyek?",
    "faq.1.a":
      "Setiap proyek berbeda. Biaya tergantung pada cakupan, fitur, dan tenggat waktu. Setelah panggilan penjajakan singkat, kami akan mengirimkan estimasi yang jelas tanpa biaya tersembunyi.",
    "faq.2.q": "Bagaimana proses kerjanya?",
    "faq.2.a":
      "Kami mulai dengan percakapan untuk memahami tujuan Anda, lalu lanjut ke desain, pengembangan, pengujian, dan peluncuran. Anda akan mendapat pembaruan rutin di setiap tahap.",
    "faq.3.q": "Berapa lama pengerjaan proyek?",
    "faq.3.a":
      "Landing page sederhana bisa selesai 1–2 minggu, sedangkan aplikasi web yang lebih besar biasanya 1–3 bulan. Kami akan menyepakati tenggat waktu yang realistis sebelum memulai.",
    "faq.4.q": "Apakah ada dukungan setelah peluncuran?",
    "faq.4.a":
      "Ya. Kami menyediakan paket pemeliharaan dan dukungan berkelanjutan agar produk Anda tetap aman, terbarui, dan berjalan lancar setelah diluncurkan.",

    // CTA
    "cta.label": "Mari berkolaborasi",
    "cta.title": "Siap membangun sesuatu bersama?",
    "cta.desc":
      "Ceritakan ide Anda dan kami bantu wujudkan menjadi produk digital yang nyata.",
    "cta.button": "Mulai proyek",

    // Profil perusahaan
    "cp.header": "Generasi baru pemikir, pembangun, dan pemecah masalah.",
    "cp.role": "Perusahaan Teknologi Independen",
    "cp.desc":
      "4GENZ adalah tim kecil yang terdiri dari developer dan desainer. Kami membangun perangkat lunak dan website dengan pendekatan sederhana: dengarkan dulu, jaga agar tetap jelas, dan hasilkan karya yang benar-benar digunakan. Tanpa istilah berlebihan, hanya produk yang jujur dan bermanfaat.",
    "cp.visi": "Visi",
    "cp.visi.desc":
      "Membangun teknologi yang memberdayakan generasi berikutnya untuk mewujudkan ide menjadi kenyataan.",
    "cp.misi": "Misi",
    "cp.misi.desc":
      "Menghadirkan solusi digital yang bermakna melalui teknologi, kreativitas, dan kolaborasi.",

    "cp.values.label": "Nilai-Nilai Dasar Perusahaan",
    "cp.values.title": "Prinsip yang kami pegang.",
    "cp.values.desc":
      "4GENZ menjunjung nilai-nilai dasar yang menjadi budaya kerja kami: Inovasi, Kolaborasi, Integritas, dan Dampak, pedoman utama dalam setiap karya dan keputusan.",
    "cp.value.inovasi": "Inovasi",
    "cp.value.inovasi.desc":
      "Berani mencoba cara baru untuk menyelesaikan masalah, tanpa takut gagal.",
    "cp.value.inovasi.1": "Berani mencoba",
    "cp.value.inovasi.1.desc":
      "Kami berani mencoba pendekatan baru untuk menyelesaikan masalah.",
    "cp.value.inovasi.2": "Terus belajar",
    "cp.value.inovasi.2.desc":
      "Kami aktif mencari pengetahuan agar karya kami terus berkembang.",
    "cp.value.inovasi.3": "Berpikir maju",
    "cp.value.inovasi.3.desc":
      "Kami berfokus pada solusi yang relevan untuk masa depan.",
    "cp.value.kolaborasi": "Kolaborasi",
    "cp.value.kolaborasi.desc":
      "Hasil terbaik lahir dari kerja tim yang saling mendukung dan terbuka.",
    "cp.value.kolaborasi.1": "Terbuka",
    "cp.value.kolaborasi.1.desc":
      "Kami berkomunikasi secara jujur dan terbuka.",
    "cp.value.kolaborasi.2": "Saling mendukung",
    "cp.value.kolaborasi.2.desc": "Kami tumbuh bersama sebagai satu tim.",
    "cp.value.kolaborasi.3": "Sinergis",
    "cp.value.kolaborasi.3.desc":
      "Kami menjaga semangat kebersamaan untuk mencapai tujuan bersama.",
    "cp.value.integritas": "Integritas",
    "cp.value.integritas.desc":
      "Jujur, transparan, dan konsisten dalam setiap keputusan.",
    "cp.value.integritas.1": "Jujur",
    "cp.value.integritas.1.desc":
      "Kejujuran menjadi landasan dalam setiap tindakan.",
    "cp.value.integritas.2": "Konsisten",
    "cp.value.integritas.2.desc":
      "Kami memastikan perkataan dan perbuatan selaras.",
    "cp.value.integritas.3": "Bertanggung jawab",
    "cp.value.integritas.3.desc":
      "Kami memegang komitmen dan aturan yang berlaku.",
    "cp.value.dampak": "Dampak",
    "cp.value.dampak.desc":
      "Setiap karya harus memberi manfaat nyata bagi pengguna dan lingkungan.",
    "cp.value.dampak.1": "Berorientasi hasil",
    "cp.value.dampak.1.desc":
      "Kami memastikan setiap karya memberi manfaat nyata.",
    "cp.value.dampak.2": "Peduli",
    "cp.value.dampak.2.desc":
      "Kami berperan aktif bagi pengguna dan lingkungan.",
    "cp.value.dampak.3": "Bermakna",
    "cp.value.dampak.3.desc":
      "Kami membangun teknologi yang menyederhanakan hidup.",

    "cp.history.label": "Sejarah & Latar Belakang",
    "cp.history.title": "Dari ide kecil menjadi tim yang berdampak.",
    "cp.history.desc":
      "4GENZ adalah perusahaan teknologi independen yang didirikan pada 2026. Kami lahir dari keyakinan bahwa teknologi terbaik adalah yang menyederhanakan hidup, bukan mempersulitnya, dibangun dengan satu prinsip: dengarkan dulu, lalu wujudkan.",
    "cp.history.2026.title": "4GENZ didirikan",
    "cp.history.2026.desc":
      "Perusahaan teknologi independen ini resmi berdiri pada 2026 dengan misi membangun teknologi yang jujur, sederhana, dan bermanfaat.",

    "cp.team.label": "Tim Kami",
    "cp.team.title": "Orang-orang di balik 4GENZ.",
    "cp.team.desc":
      "Tim lintas fungsi yang terdiri dari engineer, desainer, dan pemecah masalah yang peduli pada pekerjaan, dan orang-orang yang kami layani.",
    "cp.team.teknik": "Teknik",
    "cp.team.teknik.desc":
      "Membangun perangkat lunak andal dan skalabel dengan kode yang bersih dan mudah dirawat.",
    "cp.team.desain": "Desain",
    "cp.team.desain.desc":
      "Merancang antarmuka yang sederhana, mudah digunakan, dan menyenangkan.",
    "cp.team.strategi": "Strategi",
    "cp.team.strategi.desc":
      "Mengubah tujuan bisnis menjadi rencana produk yang jelas dan dapat dieksekusi.",

    // Galeri
    "gallery.label": "Galeri / Dokumentasi",
    "gallery.title": "Momen di balik layar 4GENZ.",
    "gallery.desc":
      "Sekilas dokumentasi kegiatan tim kami — dari sesi kerja hingga peluncuran proyek. Foto-foto di bawah masih placeholder dan bisa diganti dengan dokumentasi asli.",
    "gallery.aria": "Galeri dokumentasi 4GENZ",
    "gallery.prev": "Slide sebelumnya",
    "gallery.next": "Slide berikutnya",
    "gallery.goto": "Ke slide",
    "gallery.slide1.title": "Dokumentasi 01",
    "gallery.slide1.caption": "Suasana kerja tim saat sesi pengembangan produk.",
    "gallery.slide2.title": "Dokumentasi 02",
    "gallery.slide2.caption": "Diskusi desain dan riset pengalaman pengguna.",
    "gallery.slide3.title": "Dokumentasi 03",
    "gallery.slide3.caption": "Sesi kolaborasi lintas tim di studio 4GENZ.",
    "gallery.slide4.title": "Dokumentasi 04",
    "gallery.slide4.caption": "Demo produk bersama mitra dan klien.",
    "gallery.slide5.title": "Dokumentasi 05",
    "gallery.slide5.caption": "Merayakan peluncuran proyek bersama tim.",

    // Keluhan
    "keluhan.label": "Layanan / Keluhan",
    "keluhan.title": "Sampaikan keluhan Anda.",
    "keluhan.desc":
      "Ada kendala atau pengalaman yang kurang menyenangkan? Ceritakan di sini — tim kami akan menindaklanjutinya secepat mungkin.",
    "keluhan.image.badge": "Layanan Pelanggan",
    "keluhan.image.caption":
      "Tim kami siap mendengarkan dan menindaklanjuti keluhan Anda.",
    "form.nama": "Nama Lengkap",
    "form.nama.placeholder": "Nama Anda",
    "form.email": "Email",
    "form.email.placeholder": "nama@email.com",
    "form.noHp": "Nomor HP / WhatsApp",
    "form.noHp.placeholder": "08xx xxxx xxxx",
    "form.kategori": "Kategori Keluhan",
    "form.kategori.placeholder": "Pilih kategori",
    "form.kategori.layanan": "Layanan",
    "form.kategori.website": "Website",
    "form.kategori.produk": "Produk",
    "form.kategori.pembayaran": "Pembayaran",
    "form.kategori.lainnya": "Lainnya",
    "form.tanggal": "Tanggal Kejadian",
    "form.subjek": "Subjek",
    "form.subjek.placeholder": "Ringkasan singkat keluhan Anda",
    "form.deskripsi": "Deskripsi Keluhan",
    "form.deskripsi.placeholder": "Ceritakan kendala Anda secara detail...",
    "form.lampiran": "Lampiran (opsional)",
    "form.lampiran.hint": "JPG, PNG, atau PDF — maksimal 5MB.",
    "form.setuju": "Saya menyetujui data ini digunakan untuk menindaklanjuti keluhan.",
    "form.submit": "Kirim Keluhan",
    "form.submitting": "Mengirim...",
    "form.success.title": "Terima kasih!",
    "form.success.desc":
      "Keluhan Anda sudah kami terima. Tim kami akan menindaklanjutinya melalui email yang Anda cantumkan.",
    "form.success.again": "Kirim keluhan lain",
    "form.error.nama": "Nama lengkap wajib diisi.",
    "form.error.email.required": "Email wajib diisi.",
    "form.error.email.invalid": "Format email tidak valid.",
    "form.error.kategori": "Pilih kategori keluhan.",
    "form.error.subjek": "Subjek wajib diisi.",
    "form.error.deskripsi.required": "Deskripsi keluhan wajib diisi.",
    "form.error.deskripsi.min": "Deskripsi minimal 20 karakter.",
    "form.error.setuju": "Centang persetujuan data untuk melanjutkan.",
    "form.error.lampiran.format": "Format harus JPG, PNG, atau PDF.",
    "form.error.lampiran.size": "Ukuran file maksimal 5MB.",
    "form.error.submit": "Gagal mengirim keluhan.",
    "form.error.generic":
      "Terjadi kesalahan saat mengirim. Coba lagi beberapa saat.",

    // Insiden keamanan
    "sec.label": "Insiden keamanan",
    "sec.title": "Situs sedang offline untuk sementara",
    "sec.desc":
      "Kami mendeteksi aktivitas akses tidak sah pada sistem kami. Demi keamanan, situs kami matikan sementara sambil tim kami menyelidiki dan memulihkan layanan. Kami akan menyampaikan informasi lebih lanjut begitu hasilnya jelas.",
    "sec.stepsTitle": "Yang sebaiknya kamu lakukan",
    "sec.step1":
      "Jangan login atau memasukkan data pribadi di situs ini sampai ada pengumuman resmi.",
    "sec.step2":
      "Jika kamu memakai kata sandi yang sama di layanan lain, segera ganti kata sandi tersebut.",
    "sec.step3":
      "Waspadai email, SMS, atau pesan yang mengatasnamakan kami dan meminta data atau pembayaran.",
    "sec.step4": "Aktifkan verifikasi dua langkah (2FA) pada akun pentingmu.",
    "sec.contact": "Hubungi tim keamanan",
    "sec.status": "Lihat halaman status",
    "sec.updated": "Terakhir diperbarui:",

    // 404
    "nf.title": "Halaman tidak ditemukan",
    "nf.desc":
      "Halaman yang kamu cari mungkin sudah dipindahkan, dihapus, atau alamatnya salah ketik.",
    "nf.home": "Kembali ke beranda",
    "nf.back": "Halaman sebelumnya",
  },

  en: {
    "nav.beranda": "Home",
    "nav.tentang": "About",
    "nav.layanan": "Services",
    "nav.portofolio": "Portfolio",
    "nav.galeri": "Gallery",
    "nav.keluhan": "Complaints",
    "nav.kontak": "Contact",
    "nav.faq": "FAQ",
    "nav.hubungiKami": "Contact Us",

    "footer.desc":
      "An independent technology company building digital solutions for the next generation.",
    "footer.menu": "Menu",
    "footer.kontak": "Contact",
    "footer.alamat": "Jl. Jalur Sutera Bar. Alam Sutera No.38K 7th Floor, RT.003/RW.006",
    "footer.jam": "Monday–Friday, 09.00–17.00",
    "footer.copyright": "© 2026 4GENZ. All rights reserved.",
    "footer.tagline": "Building Digital Solutions for the Next Generation.",

    "hero.badge": "Independent Technology Company",
    "hero.line1": "Building digital",
    "hero.line2": "solutions for the",
    "hero.line3": "next generation.",
    "hero.desc":
      "We turn ideas into meaningful digital experiences through technology, creativity, and collaboration.",
    "hero.cta": "Explore 4GENZ",

    "loading.desc": "Building digital solutions for the next generation.",

    "about.label": "01 / About Us",
    "about.title": "Technology with a different perspective.",
    "about.desc":
      "4GENZ is a technology company driven by a new generation of thinkers and builders. We believe technology should make things simpler, create opportunities, and bring ideas to life.",

    "services.label": "02 / Our Services",
    "services.title": "Our services.",
    "services.1.title": "Software Development",
    "services.1.desc":
      "Reliable software solutions designed to fit your business needs and goals.",
    "services.2.title": "Website Development",
    "services.2.desc":
      "Modern, responsive websites that connect your brand with its audience.",
    "services.3.title": "Digital Solutions",
    "services.3.desc":
      "Practical digital experiences that turn complex challenges into opportunities.",

    "approach.label": "03 / Our Approach",
    "approach.title": "From idea to meaningful impact.",
    "approach.desc":
      "Every great solution starts with understanding. We work collaboratively, explore possibilities, and build digital experiences with a clear purpose.",

    "portfolio.label": "04 / Selected Work",
    "portfolio.title": "Ideas become real experiences.",
    "portfolio.item1.tag": "Project View / 01",
    "portfolio.item1.title": "Creative possibilities.",
    "portfolio.item2.tag": "Project View / 02",
    "portfolio.item2.title": "Designed for impact.",
    "portfolio.placeholder": "Project previews are still placeholders.",

    "insights.label": "05 / Insights",
    "insights.title": "Thoughts & insights.",
    "insights.cta": "Contact us",
    "insights.readMore": "Read more",
    "insights.back": "Back to Insights",
    "insights.toc": "On this page",

    "testimonials.label": "Testimonials",
    "testimonials.title": "What they say about 4GENZ.",
    "testimonials.desc": "Real stories from clients who have worked with us.",

    "contact.label": "06 / Contact",
    "contact.line1": "Have an idea?",
    "contact.line2": "Let's make it",
    "contact.line3": "together.",
    "contact.cta": "Contact us",

    "faq.label": "07 / FAQ",
    "faq.title": "Frequently asked questions.",
    "faq.1.q": "How much does a project cost?",
    "faq.1.a":
      "Every project is different. Cost depends on scope, features, and deadlines. After a short discovery call, we'll send a clear estimate with no hidden fees.",
    "faq.2.q": "How does the process work?",
    "faq.2.a":
      "We start with a conversation to understand your goals, then move to design, development, testing, and launch. You'll get regular updates at every stage.",
    "faq.3.q": "How long does a project take?",
    "faq.3.a":
      "A simple landing page can be done in 1–2 weeks, while larger web apps usually take 1–3 months. We'll agree on a realistic deadline before starting.",
    "faq.4.q": "Is there support after launch?",
    "faq.4.a":
      "Yes. We provide maintenance and ongoing support packages so your product stays secure, up to date, and running smoothly after launch.",

    "cta.label": "Let's collaborate",
    "cta.title": "Ready to build something together?",
    "cta.desc":
      "Tell us your idea and we'll help turn it into a real digital product.",
    "cta.button": "Start a project",

    "cp.header": "A new generation of thinkers, builders, and problem solvers.",
    "cp.role": "Independent Technology Company",
    "cp.desc":
      "4GENZ is a small team of developers and designers. We build software and websites with a simple approach: listen first, keep it clear, and deliver work that is actually used. No unnecessary jargon, just honest and useful products.",
    "cp.visi": "Vision",
    "cp.visi.desc":
      "Building technology that empowers the next generation to turn ideas into reality.",
    "cp.misi": "Mission",
    "cp.misi.desc":
      "Delivering meaningful digital solutions through technology, creativity, and collaboration.",

    "cp.values.label": "Company Core Values",
    "cp.values.title": "The principles we hold.",
    "cp.values.desc":
      "4GENZ upholds the core values that shape our working culture: Innovation, Collaboration, Integrity, and Impact, the main guide in every work and decision.",
    "cp.value.inovasi": "Innovation",
    "cp.value.inovasi.desc":
      "Daring to try new ways to solve problems without fear of failure.",
    "cp.value.inovasi.1": "Dare to try",
    "cp.value.inovasi.1.desc":
      "We dare to try new approaches to solve problems.",
    "cp.value.inovasi.2": "Keep learning",
    "cp.value.inovasi.2.desc":
      "We actively seek knowledge so our work keeps improving.",
    "cp.value.inovasi.3": "Think ahead",
    "cp.value.inovasi.3.desc":
      "We focus on solutions that are relevant for the future.",
    "cp.value.kolaborasi": "Collaboration",
    "cp.value.kolaborasi.desc":
      "The best results come from a team that supports each other openly.",
    "cp.value.kolaborasi.1": "Open",
    "cp.value.kolaborasi.1.desc":
      "We communicate honestly and openly.",
    "cp.value.kolaborasi.2": "Supportive",
    "cp.value.kolaborasi.2.desc": "We grow together as one team.",
    "cp.value.kolaborasi.3": "Synergistic",
    "cp.value.kolaborasi.3.desc":
      "We keep the spirit of togetherness to reach shared goals.",
    "cp.value.integritas": "Integrity",
    "cp.value.integritas.desc":
      "Honest, transparent, and consistent in every decision.",
    "cp.value.integritas.1": "Honest",
    "cp.value.integritas.1.desc":
      "Honesty is the foundation of every action.",
    "cp.value.integritas.2": "Consistent",
    "cp.value.integritas.2.desc":
      "We make sure words and actions align.",
    "cp.value.integritas.3": "Accountable",
    "cp.value.integritas.3.desc":
      "We honor our commitments and the rules that apply.",
    "cp.value.dampak": "Impact",
    "cp.value.dampak.desc":
      "Every work must bring real benefits to users and the environment.",
    "cp.value.dampak.1": "Result-oriented",
    "cp.value.dampak.1.desc":
      "We make sure every work brings real benefits.",
    "cp.value.dampak.2": "Caring",
    "cp.value.dampak.2.desc":
      "We play an active role for users and the environment.",
    "cp.value.dampak.3": "Meaningful",
    "cp.value.dampak.3.desc":
      "We build technology that simplifies life.",

    "cp.history.label": "History & Background",
    "cp.history.title": "From a small idea to a team that makes an impact.",
    "cp.history.desc":
      "4GENZ is an independent technology company founded in 2026. We were born from the belief that the best technology simplifies life, not complicates it, built on one principle: listen first, then make it real.",
    "cp.history.2026.title": "4GENZ was founded",
    "cp.history.2026.desc":
      "This independent technology company was officially established in 2026 with a mission to build technology that is honest, simple, and useful.",

    "cp.team.label": "Our Team",
    "cp.team.title": "The people behind 4GENZ.",
    "cp.team.desc":
      "A cross-functional team of engineers, designers, and problem solvers who care about the work, and the people we serve.",
    "cp.team.teknik": "Engineering",
    "cp.team.teknik.desc":
      "Building reliable, scalable software with clean and maintainable code.",
    "cp.team.desain": "Design",
    "cp.team.desain.desc":
      "Designing interfaces that are simple, easy to use, and delightful.",
    "cp.team.strategi": "Strategy",
    "cp.team.strategi.desc":
      "Turning business goals into clear, executable product plans.",

    "gallery.label": "Gallery / Documentation",
    "gallery.title": "Moments behind the scenes of 4GENZ.",
    "gallery.desc":
      "A glimpse of our team's documentation, from work sessions to project launches. The photos below are still placeholders and can be replaced with real documentation.",
    "gallery.aria": "4GENZ documentation gallery",
    "gallery.prev": "Previous slide",
    "gallery.next": "Next slide",
    "gallery.goto": "Go to slide",
    "gallery.slide1.title": "Documentation 01",
    "gallery.slide1.caption": "Team work atmosphere during a product development session.",
    "gallery.slide2.title": "Documentation 02",
    "gallery.slide2.caption": "Design discussion and user experience research.",
    "gallery.slide3.title": "Documentation 03",
    "gallery.slide3.caption": "Cross-team collaboration session at 4GENZ studio.",
    "gallery.slide4.title": "Documentation 04",
    "gallery.slide4.caption": "Product demo with partners and clients.",
    "gallery.slide5.title": "Documentation 05",
    "gallery.slide5.caption": "Celebrating a project launch with the team.",

    "keluhan.label": "Services / Complaints",
    "keluhan.title": "Share your complaint.",
    "keluhan.desc":
      "Having trouble or an unpleasant experience? Tell us here and our team will follow up as soon as possible.",
    "keluhan.image.badge": "Customer Service",
    "keluhan.image.caption":
      "Our team is ready to listen and follow up on your feedback.",
    "form.nama": "Full Name",
    "form.nama.placeholder": "Your name",
    "form.email": "Email",
    "form.email.placeholder": "name@email.com",
    "form.noHp": "Phone / WhatsApp",
    "form.noHp.placeholder": "08xx xxxx xxxx",
    "form.kategori": "Complaint Category",
    "form.kategori.placeholder": "Select category",
    "form.kategori.layanan": "Service",
    "form.kategori.website": "Website",
    "form.kategori.produk": "Product",
    "form.kategori.pembayaran": "Payment",
    "form.kategori.lainnya": "Other",
    "form.tanggal": "Date of Occurrence",
    "form.subjek": "Subject",
    "form.subjek.placeholder": "A short summary of your complaint",
    "form.deskripsi": "Complaint Description",
    "form.deskripsi.placeholder": "Tell us your issue in detail...",
    "form.lampiran": "Attachment (optional)",
    "form.lampiran.hint": "JPG, PNG, or PDF — up to 5MB.",
    "form.setuju": "I agree that this data will be used to follow up on my complaint.",
    "form.submit": "Submit Complaint",
    "form.submitting": "Sending...",
    "form.success.title": "Thank you!",
    "form.success.desc":
      "We have received your complaint. Our team will follow up via the email you provided.",
    "form.success.again": "Submit another complaint",
    "form.error.nama": "Full name is required.",
    "form.error.email.required": "Email is required.",
    "form.error.email.invalid": "Invalid email format.",
    "form.error.kategori": "Select a complaint category.",
    "form.error.subjek": "Subject is required.",
    "form.error.deskripsi.required": "Complaint description is required.",
    "form.error.deskripsi.min": "Description must be at least 20 characters.",
    "form.error.setuju": "Check the data consent box to continue.",
    "form.error.lampiran.format": "Format must be JPG, PNG, or PDF.",
    "form.error.lampiran.size": "File size must be up to 5MB.",
    "form.error.submit": "Failed to send the complaint.",
    "form.error.generic":
      "Something went wrong while sending. Please try again later.",

    "sec.label": "Security incident",
    "sec.title": "Site is temporarily offline",
    "sec.desc":
      "We detected unauthorized access activity on our system. For safety, we have temporarily taken the site offline while our team investigates and restores the service. We will share more information once the results are clear.",
    "sec.stepsTitle": "What you should do",
    "sec.step1":
      "Do not log in or enter personal data on this site until there is an official announcement.",
    "sec.step2":
      "If you use the same password on other services, change that password immediately.",
    "sec.step3":
      "Be wary of emails, SMS, or messages claiming to be from us and asking for data or payment.",
    "sec.step4": "Enable two-step verification (2FA) on your important accounts.",
    "sec.contact": "Contact security team",
    "sec.status": "View status page",
    "sec.updated": "Last updated:",

    "nf.title": "Page not found",
    "nf.desc":
      "The page you are looking for may have been moved, deleted, or the address was mistyped.",
    "nf.home": "Back to home",
    "nf.back": "Previous page",
  },
};

type I18nValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (key: string) => string;
};

const LanguageContext = createContext<I18nValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("id");

  // Sinkronkan bahasa tersimpan hanya setelah hydration agar tidak terjadi
  // perbedaan HTML server vs klien (hydrate mismatch).
  useEffect(() => {
    try {
      const stored = localStorage.getItem("lang");
      if (stored === "id" || stored === "en") {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setLangState(stored);
      }
    } catch {
      // Abaikan — localStorage mungkin tidak tersedia.
    }
  }, []);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      localStorage.setItem("lang", next);
    } catch {
      // Abaikan — localStorage mungkin tidak tersedia.
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const t = useCallback(
    (key: string) =>
      dictionaries[lang][key] ?? dictionaries.id[key] ?? key,
    [lang],
  );

  const value = useMemo(() => ({ lang, setLang, t }), [lang, setLang, t]);

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useI18n() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useI18n harus dipakai di dalam LanguageProvider");
  return ctx;
}
