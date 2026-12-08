export type Post = {
  slug: string;
  category: string;
  title: string;
  date: string;
  body: string[];
};

export const posts: Post[] = [
  {
    slug: "ai-percepat-pengembangan-produk",
    category: "AI",
    title: "Cara praktis memakai AI untuk mempercepat pengembangan produk",
    date: "Des 2026",
    body: [
      "AI generatif mengubah cara tim produk bekerja. Dari menulis boilerplate, membuat dokumentasi, hingga membantu riset, AI mengambil alih pekerjaan berulang sehingga tim bisa fokus pada keputusan penting.",
      "Kuncinya bukan mengganti manusia, melainkan mempercepat iterasi. Tim yang memakai AI dengan bijak bisa menguji ide lebih cepat dan merespons umpan balik pengguna lebih tangkas.",
      "Di 4GENZ, kami memakai AI untuk mempercepat pengembangan, tetapi tetap menjaga kualitas kode dan keamanan lewat review manual yang ketat.",
    ],
  },
  {
    slug: "nextjs-app-router-performa-website",
    category: "Web",
    title: "Next.js App Router dan masa depan performa website",
    date: "Nov 2026",
    body: [
      "Next.js App Router mengubah cara kita membangun website modern. Server Components memungkinkan halaman dirender sebagian di server, sehingga JavaScript yang dikirim ke browser jadi jauh lebih sedikit.",
      "Hasilnya: halaman lebih cepat, skor performa lebih baik, dan pengalaman pengguna lebih mulus — terutama di perangkat seluler.",
      "Kami memakai Next.js untuk proyek 4GENZ karena skalabel, ramah SEO, dan punya ekosistem yang sudah matang.",
    ],
  },
  {
    slug: "desain-minimalis-era-ai",
    category: "Desain",
    title: "Desain minimalis di era AI: fokus pada pengalaman, bukan fitur",
    date: "Okt 2026",
    body: [
      "Di era AI, desain yang baik bukan tentang banyak fitur, melainkan tentang kejelasan. Pengguna tidak butuh lebih banyak tombol — mereka butuh jalan paling cepat menuju tujuan.",
      "Prinsip minimalis membantu produk terasa ringan dan mudah dipahami, sekaligus menonjolkan hal yang paling penting.",
      "Kami percaya desain yang baik adalah desain yang tidak membuat pengguna berpikir dua kali.",
    ],
  },
  {
    slug: "membangun-mvp-4-minggu",
    category: "Startup",
    title: "Membangun MVP dalam 4 minggu: pelajaran dari proyek nyata",
    date: "Sep 2026",
    body: [
      "Membangun MVP dalam empat minggu bukan tentang memotong kualitas, melainkan tentang fokus. Tentukan satu masalah inti dan satu metrik keberhasilan.",
      "Dengan scope yang jelas, tim bisa merilis lebih cepat, belajar dari pengguna nyata, lalu iterasi berdasarkan data.",
      "Pelajaran terbesar: jangan menunggu sempurna. Rilis, ukur, perbaiki.",
    ],
  },
  {
    slug: "checklist-keamanan-website-bisnis",
    category: "Keamanan",
    title: "Checklist keamanan dasar untuk website bisnis kecil",
    date: "Agu 2026",
    body: [
      "Website bisnis kecil sering jadi target karena dianggap lemah. Padahal keamanan dasar bisa mencegah sebagian besar serangan.",
      "Gunakan HTTPS, perbarui dependensi secara rutin, batasi hak akses, dan lakukan backup berkala. Empat langkah itu sudah mengurangi risiko besar.",
      "Keamanan bukan proyek sekali jadi, melainkan kebiasaan yang harus dijaga sepanjang usia produk.",
    ],
  },
  {
    slug: "otomasi-proses-bisnis",
    category: "Otomasi",
    title: "Otomasi proses bisnis: mulai dari mana?",
    date: "Jul 2026",
    body: [
      "Otomasi membantu tim menghemat waktu untuk pekerjaan berulang: notifikasi, laporan, sinkronisasi data, hingga follow-up pelanggan.",
      "Mulailah dari proses yang paling sering dilakukan dan paling mudah diukur hasilnya. Jangan otomasi semuanya sekaligus.",
      "Dengan otomasi yang tepat, tim bisa fokus pada pekerjaan yang benar-benar membutuhkan kreativitas dan penilaian manusia.",
    ],
  },
];
