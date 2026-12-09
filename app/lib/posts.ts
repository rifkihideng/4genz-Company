export type Post = {
  slug: string;
  category: string;
  categoryEn: string;
  title: string;
  titleEn: string;
  date: string;
  body: string[];
  bodyEn: string[];
};

export const posts: Post[] = [
  {
    slug: "ai-percepat-pengembangan-produk",
    category: "AI",
    categoryEn: "AI",
    title: "Cara praktis memakai AI untuk mempercepat pengembangan produk",
    titleEn: "Practical ways to use AI to speed up product development",
    date: "Des 2026",
    body: [
      "AI generatif mengubah cara tim produk bekerja. Dari menulis boilerplate, membuat dokumentasi, hingga membantu riset, AI mengambil alih pekerjaan berulang sehingga tim bisa fokus pada keputusan penting.",
      "Kuncinya bukan mengganti manusia, melainkan mempercepat iterasi. Tim yang memakai AI dengan bijak bisa menguji ide lebih cepat dan merespons umpan balik pengguna lebih tangkas.",
      "Di 4GENZ, kami memakai AI untuk mempercepat pengembangan, tetapi tetap menjaga kualitas kode dan keamanan lewat review manual yang ketat.",
    ],
    bodyEn: [
      "Generative AI is changing how product teams work. From writing boilerplate and creating documentation to assisting research, AI takes over repetitive work so teams can focus on important decisions.",
      "The key is not replacing humans, but accelerating iteration. Teams that use AI wisely can test ideas faster and respond to user feedback more quickly.",
      "At 4GENZ, we use AI to speed up development while still maintaining code quality and security through strict manual review.",
    ],
  },
  {
    slug: "nextjs-app-router-performa-website",
    category: "Web",
    categoryEn: "Web",
    title: "Next.js App Router dan masa depan performa website",
    titleEn: "Next.js App Router and the future of website performance",
    date: "Nov 2026",
    body: [
      "Next.js App Router mengubah cara kita membangun website modern. Server Components memungkinkan halaman dirender sebagian di server, sehingga JavaScript yang dikirim ke browser jadi jauh lebih sedikit.",
      "Hasilnya: halaman lebih cepat, skor performa lebih baik, dan pengalaman pengguna lebih mulus — terutama di perangkat seluler.",
      "Kami memakai Next.js untuk proyek 4GENZ karena skalabel, ramah SEO, dan punya ekosistem yang sudah matang.",
    ],
    bodyEn: [
      "The Next.js App Router changes how we build modern websites. Server Components let pages be partially rendered on the server, so far less JavaScript is sent to the browser.",
      "The result: faster pages, better performance scores, and a smoother user experience, especially on mobile devices.",
      "We use Next.js for 4GENZ projects because it is scalable, SEO-friendly, and has a mature ecosystem.",
    ],
  },
  {
    slug: "desain-minimalis-era-ai",
    category: "Desain",
    categoryEn: "Design",
    title: "Desain minimalis di era AI: fokus pada pengalaman, bukan fitur",
    titleEn: "Minimalist design in the AI era: focus on experience, not features",
    date: "Okt 2026",
    body: [
      "Di era AI, desain yang baik bukan tentang banyak fitur, melainkan tentang kejelasan. Pengguna tidak butuh lebih banyak tombol — mereka butuh jalan paling cepat menuju tujuan.",
      "Prinsip minimalis membantu produk terasa ringan dan mudah dipahami, sekaligus menonjolkan hal yang paling penting.",
      "Kami percaya desain yang baik adalah desain yang tidak membuat pengguna berpikir dua kali.",
    ],
    bodyEn: [
      "In the AI era, good design is not about having many features, but about clarity. Users don't need more buttons — they need the fastest path to their goal.",
      "Minimalist principles help a product feel light and easy to understand while highlighting what matters most.",
      "We believe good design is design that doesn't make users think twice.",
    ],
  },
  {
    slug: "membangun-mvp-4-minggu",
    category: "Startup",
    categoryEn: "Startup",
    title: "Membangun MVP dalam 4 minggu: pelajaran dari proyek nyata",
    titleEn: "Building an MVP in 4 weeks: lessons from a real project",
    date: "Sep 2026",
    body: [
      "Membangun MVP dalam empat minggu bukan tentang memotong kualitas, melainkan tentang fokus. Tentukan satu masalah inti dan satu metrik keberhasilan.",
      "Dengan scope yang jelas, tim bisa merilis lebih cepat, belajar dari pengguna nyata, lalu iterasi berdasarkan data.",
      "Pelajaran terbesar: jangan menunggu sempurna. Rilis, ukur, perbaiki.",
    ],
    bodyEn: [
      "Building an MVP in four weeks is not about cutting quality, but about focus. Define one core problem and one success metric.",
      "With a clear scope, the team can release faster, learn from real users, and iterate based on data.",
      "The biggest lesson: don't wait for perfect. Ship, measure, improve.",
    ],
  },
  {
    slug: "checklist-keamanan-website-bisnis",
    category: "Keamanan",
    categoryEn: "Security",
    title: "Checklist keamanan dasar untuk website bisnis kecil",
    titleEn: "Basic security checklist for small business websites",
    date: "Agu 2026",
    body: [
      "Website bisnis kecil sering jadi target karena dianggap lemah. Padahal keamanan dasar bisa mencegah sebagian besar serangan.",
      "Gunakan HTTPS, perbarui dependensi secara rutin, batasi hak akses, dan lakukan backup berkala. Empat langkah itu sudah mengurangi risiko besar.",
      "Keamanan bukan proyek sekali jadi, melainkan kebiasaan yang harus dijaga sepanjang usia produk.",
    ],
    bodyEn: [
      "Small business websites are often targeted because they are seen as weak. Yet basic security can prevent most attacks.",
      "Use HTTPS, update dependencies regularly, limit access rights, and perform regular backups. Those four steps already reduce major risks.",
      "Security is not a one-time project, but a habit to maintain throughout the product's lifetime.",
    ],
  },
  {
    slug: "otomasi-proses-bisnis",
    category: "Otomasi",
    categoryEn: "Automation",
    title: "Otomasi proses bisnis: mulai dari mana?",
    titleEn: "Business process automation: where to start?",
    date: "Jul 2026",
    body: [
      "Otomasi membantu tim menghemat waktu untuk pekerjaan berulang: notifikasi, laporan, sinkronisasi data, hingga follow-up pelanggan.",
      "Mulailah dari proses yang paling sering dilakukan dan paling mudah diukur hasilnya. Jangan otomasi semuanya sekaligus.",
      "Dengan otomasi yang tepat, tim bisa fokus pada pekerjaan yang benar-benar membutuhkan kreativitas dan penilaian manusia.",
    ],
    bodyEn: [
      "Automation helps teams save time on repetitive work: notifications, reports, data synchronization, and customer follow-ups.",
      "Start with the processes that are done most often and whose results are easiest to measure. Don't automate everything at once.",
      "With the right automation, teams can focus on work that truly requires human creativity and judgment.",
    ],
  },
];
