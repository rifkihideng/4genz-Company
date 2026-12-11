export type Section = {
  heading: string;
  paragraphs: string[];
};

export type Post = {
  slug: string;
  category: string;
  categoryEn: string;
  title: string;
  titleEn: string;
  date: string;
  lead: string;
  leadEn: string;
  quote: string;
  quoteEn: string;
  image: string;
  imageAlt: string;
  imageAltEn: string;
  sections: Section[];
  sectionsEn: Section[];
};

export const posts: Post[] = [
  {
    slug: "ai-percepat-pengembangan-produk",
    category: "AI",
    categoryEn: "AI",
    title: "Cara praktis memakai AI untuk mempercepat pengembangan produk",
    titleEn: "Practical ways to use AI to speed up product development",
    date: "Des 2026",
    lead:
      "AI bisa mengambil alih pekerjaan berulang dalam pengembangan produk. Tapi kecepatan itu hanya berarti jika kualitas dan keamanannya tetap terjaga lewat kendali manusia.",
    leadEn:
      "AI can take over repetitive work in product development. But that speed only matters if quality and security stay intact under human control.",
    quote:
      "Kecepatan yang diberikan AI hanya bernilai jika kualitasnya tetap bisa dipertanggungjawabkan.",
    quoteEn:
      "The speed AI gives you is only valuable if the quality remains accountable.",
    image: "/images/artikel/ai.jpg",
    imageAlt: "Lengan robot menawarkan secangkir kopi kepada seorang pria",
    imageAltEn: "A robotic arm offering a mug to a man",
    sections: [
      {
        heading: "Di mana AI paling membantu",
        paragraphs: [
          "Beberapa tahun lalu, menulis boilerplate, menyusun dokumentasi, dan menelusuri referensi library adalah pekerjaan yang menyita berjam-jam setiap minggu. Sekarang, sebagian besar pekerjaan itu bisa diserahkan kepada AI generatif, sehingga tim produk punya lebih banyak waktu untuk hal yang benar-benar menentukan: memahami masalah dan mengambil keputusan.",
          "Dampaknya paling terasa pada tahap awal pengembangan. Developer tidak lagi mengetik ulang struktur folder, file konfigurasi, dan template yang itu-itu saja. Cukup berikan konteks proyek, AI menyiapkan kerangkanya dalam hitungan detik, lalu tim tinggal menyesuaikan dengan kebutuhan.",
          "Dokumentasi juga menjadi lebih ringan untuk dikerjakan. AI membantu merapikan catatan rilis, menulis deskripsi fungsi, dan menyusun README, sehingga pengetahuan tim tidak lagi tersimpan hanya di kepala satu orang dan lebih mudah diwariskan.",
          "Riset pun berubah. AI mampu merangkum dokumentasi resmi, membandingkan beberapa pendekatan, dan memberikan perspektif awal sebelum tim mengambil keputusan. Tentu saja, hasilnya tetap harus diverifikasi — AI mempersingkat proses, bukan menggantikan penilaian.",
        ],
      },
      {
        heading: "Batasan AI",
        paragraphs: [
          "Di sinilah banyak tim keliru. AI terdengar fasih, tetapi ia tidak selalu benar. Kode yang dihasilkan bisa terlihat rapi namun menyimpan celah keamanan, jawaban yang diberikan bisa terdengar meyakinkan namun keliru, dan saran yang diberikan bisa saja tidak sesuai konteks bisnis.",
          "Karena itu, perlakukan AI sebagai asisten yang cekatan, bukan sumber kebenaran. Keputusan akhir tetap berada di tangan manusia yang memahami produk, pengguna, dan konsekuensi dari setiap pilihan teknis.",
        ],
      },
      {
        heading: "Praktik terbaik",
        paragraphs: [
          "Agar hasilnya konsisten, mulailah dengan konteks yang jelas: jelaskan tujuan, batasan, dan gaya yang diinginkan. Pecah tugas besar menjadi langkah-langkah kecil agar setiap bagian lebih mudah diperiksa.",
          "Yang paling penting, jangan pernah melewatkan review manual untuk bagian yang berhubungan dengan keamanan dan logika inti. Kecepatan yang diberikan AI hanya bernilai jika kualitasnya tetap bisa dipertanggungjawabkan.",
        ],
      },
      {
        heading: "Cara 4GENZ memakainya",
        paragraphs: [
          "Di 4GENZ, kami memakai AI untuk mempercepat pengembangan, tetapi dengan aturan yang jelas: setiap perubahan tetap melalui review manual yang ketat. Dengan cara ini, kami bisa merilis produk lebih cepat tanpa mengorbankan kualitas kode dan keamanan.",
          "Pada akhirnya, AI bukan tentang mengganti manusia, melainkan tentang memberi ruang bagi tim untuk bekerja pada hal-hal yang lebih bernilai.",
        ],
      },
    ],
    sectionsEn: [
      {
        heading: "Where AI helps the most",
        paragraphs: [
          "A few years ago, writing boilerplate, maintaining documentation, and digging through library references consumed hours of a developer's week. Today, much of that grunt work can be handed to generative AI, giving product teams more time for what actually matters: understanding the problem and making decisions.",
          "The impact is most visible early in development. Developers no longer retype the same folder structures, config files, and templates. With the right context, AI can scaffold a project in seconds, and the team only needs to adapt it.",
          "Documentation becomes less of a burden too. AI helps tidy release notes, describe functions, and draft README files, so knowledge is no longer locked inside one person's head and is easier to pass on.",
          "Research has changed as well. AI can summarize official documentation, compare approaches, and offer a starting perspective before the team commits to a decision. The results still need verification — AI shortens the process; it does not replace judgment.",
        ],
      },
      {
        heading: "AI's limits",
        paragraphs: [
          "This is where many teams go wrong. AI sounds fluent, but it is not always right. Generated code can look clean yet hide security flaws; answers can sound confident yet be wrong; suggestions can miss the business context entirely.",
          "Treat AI as a capable assistant, not a source of truth. The final call belongs to the person who understands the product, the users, and the consequences of each technical choice.",
        ],
      },
      {
        heading: "Best practices",
        paragraphs: [
          "For consistent results, start with clear context: explain the goal, the constraints, and the style you want. Break large tasks into small steps so each one is easier to review.",
          "Most importantly, never skip manual review on anything touching security or core logic. The speed AI gives you is only valuable if the quality remains accountable.",
        ],
      },
      {
        heading: "How 4GENZ uses it",
        paragraphs: [
          "At 4GENZ, we use AI to move faster, but with one clear rule: every change still goes through strict manual review. That way we ship sooner without sacrificing code quality or security.",
          "In the end, AI is not about replacing people. It is about giving the team room to work on the things that matter more.",
        ],
      },
    ],
  },
  {
    slug: "nextjs-app-router-performa-website",
    category: "Web",
    categoryEn: "Web",
    title: "Next.js App Router dan masa depan performa website",
    titleEn: "Next.js App Router and the future of website performance",
    date: "Nov 2026",
    lead:
      "Server Components menggeser beban render dari browser ke server. Hasilnya halaman lebih ringan, lebih cepat, dan lebih mudah terbaca mesin pencari.",
    leadEn:
      "Server Components shift the rendering load from the browser to the server. The result is lighter, faster pages that are easier for search engines to read.",
    quote:
      "Kesalahan kecil bisa membuat halaman mengirim JavaScript lebih banyak dari yang seharusnya.",
    quoteEn:
      "A small mistake can end up shipping more JavaScript than necessary.",
    image: "/images/artikel/web.jpg",
    imageAlt: "Tangkapan layar editor kode dengan kode TypeScript",
    imageAltEn: "Code editor screenshot with TypeScript code",
    sections: [
      {
        heading: "Cara kerja Server Components",
        paragraphs: [
          "Next.js App Router membawa perubahan mendasar dalam cara kita membangun website modern. Dengan Server Components, sebagian besar proses render bisa dilakukan di server, sehingga JavaScript yang dikirim ke browser jauh lebih sedikit daripada sebelumnya.",
          "Sebelumnya, hampir semua interaksi membutuhkan JavaScript yang berjalan di sisi klien. Kini banyak pekerjaan diselesaikan di server, dan browser hanya menerima hasil akhir yang sudah siap ditampilkan. Beban kerja pun bergeser dari perangkat pengguna ke server.",
        ],
      },
      {
        heading: "Manfaat performa",
        paragraphs: [
          "Dampaknya langsung terasa pada kecepatan. Halaman pertama kali dimuat terasa lebih ringan, dan pengguna dengan koneksi lambat tidak perlu menunggu unduhan JavaScript yang besar.",
          "App Router juga memperkenalkan pola baru seperti layout bersarang dan streaming. Bagian halaman bisa muncul secara bertahap, sehingga pengguna melihat konten lebih cepat alih-alih menatap layar kosong.",
        ],
      },
      {
        heading: "SEO dan kurva belajar",
        paragraphs: [
          "Dari sisi SEO, render di server membuat konten lebih mudah dibaca mesin pencari. Halaman lebih cepat terindeks dan memiliki peluang ranking yang lebih baik — hal yang sulit dicapai jika konten baru muncul setelah JavaScript dijalankan.",
          "Namun, ada kurva belajar yang perlu dilalui. Server Components, Client Components, dan data fetching di server harus dipahami dengan benar agar logika tidak salah tempat. Kesalahan kecil bisa membuat halaman mengirim JavaScript lebih banyak dari yang seharusnya.",
        ],
      },
      {
        heading: "Kesimpulan",
        paragraphs: [
          "Setelah melewati proses adaptasi, manfaatnya nyata: halaman lebih cepat, skor performa lebih baik, dan pengalaman pengguna lebih mulus, terutama di perangkat seluler.",
          "Karena itulah kami memilih Next.js untuk proyek 4GENZ — skalabel, ramah SEO, dan didukung ekosistem yang sudah matang.",
        ],
      },
    ],
    sectionsEn: [
      {
        heading: "How Server Components work",
        paragraphs: [
          "The Next.js App Router is a fundamental shift in how modern websites are built. With Server Components, most rendering happens on the server, so the JavaScript shipped to the browser is far smaller than before.",
          "Previously, nearly every interaction depended on client-side JavaScript. Now much of the work is done on the server, and the browser simply receives the finished result. The workload shifts from the user's device to the server.",
        ],
      },
      {
        heading: "Performance benefits",
        paragraphs: [
          "The impact shows up immediately in speed. Initial page loads feel lighter, and users on slow connections no longer wait for a large JavaScript bundle.",
          "The App Router also introduces patterns like nested layouts and streaming, so parts of a page can appear gradually instead of keeping the user staring at a blank screen.",
        ],
      },
      {
        heading: "SEO and the learning curve",
        paragraphs: [
          "For SEO, server rendering makes content easier for search engines to read. Pages get indexed faster and have a better shot at ranking well — something hard to achieve when content only appears after JavaScript runs.",
          "That said, there is a learning curve. Server Components, Client Components, and server-side data fetching must be understood so logic lands in the right place. A small mistake can end up shipping more JavaScript than necessary.",
        ],
      },
      {
        heading: "Conclusion",
        paragraphs: [
          "Once the team adapts, the benefits are real: faster pages, better performance scores, and a smoother experience, especially on mobile.",
          "That is why we build 4GENZ projects with Next.js — it scales well, plays nicely with SEO, and has a mature ecosystem behind it.",
        ],
      },
    ],
  },
  {
    slug: "desain-minimalis-era-ai",
    category: "Desain",
    categoryEn: "Design",
    title: "Desain minimalis di era AI: fokus pada pengalaman, bukan fitur",
    titleEn: "Minimalist design in the AI era: focus on experience, not features",
    date: "Okt 2026",
    lead:
      "Ketika siapa pun bisa membuat antarmuka dengan AI, kejelasan menjadi pembeda. Desain yang baik bukan soal banyak fitur, melainkan soal memilih apa yang dihilangkan.",
    leadEn:
      "When anyone can build an interface with AI, clarity becomes the differentiator. Good design is not about more features, but about choosing what to remove.",
    quote:
      "Memilih untuk tidak menampilkan sesuatu sering kali lebih sulit daripada menambahkan semuanya.",
    quoteEn:
      "Choosing not to show something is often harder than adding everything.",
    image: "/images/artikel/design.jpg",
    imageAlt: "Meja kerja minimalis dengan monitor, tanaman, dan cahaya matahari",
    imageAltEn: "Minimalist workspace with a monitor, a plant, and sunlight",
    sections: [
      {
        heading: "Kejelasan di atas segalanya",
        paragraphs: [
          "Di era AI, siapa pun bisa membuat antarmuka dalam hitungan menit. Justru karena itu, desain yang baik tidak lagi diukur dari banyaknya fitur, melainkan dari kejelasannya. Pengguna tidak butuh lebih banyak tombol — mereka butuh jalan paling cepat menuju tujuan.",
          "Ketika semua orang bisa menghasilkan tampilan, pembeda sesungguhnya ada pada keputusan apa yang sengaja dihilangkan. Memilih untuk tidak menampilkan sesuatu sering kali lebih sulit daripada menambahkan semuanya.",
        ],
      },
      {
        heading: "Prinsip minimalis",
        paragraphs: [
          "Prinsip minimalis membantu produk terasa ringan dan mudah dipahami. Ruang kosong bukan pemborosan; ia memberi napas dan menuntun mata pengguna ke hal yang paling penting.",
          "Layar yang penuh elemen memaksa otak bekerja lebih keras. Sebaliknya, hierarki yang jelas dan satu aksi utama per layar membuat pengguna langsung tahu apa yang harus dilakukan tanpa berpikir panjang.",
          "Namun, minimalis bukan berarti kosong. Setiap elemen yang tersisa harus punya alasan kuat untuk berada di sana.",
        ],
      },
      {
        heading: "Peran AI dalam desain",
        paragraphs: [
          "AI bisa membantu proses desain: menghasilkan variasi, menyusun konten, dan menguji keterbacaan. Tugas-tugas yang dulu memakan waktu itu kini jauh lebih cepat.",
          "Tetapi keputusan akhir tetap berada di tangan desainer yang memahami konteks pengguna. AI memberi bahan baku; manusia yang memilih mana yang layak dipakai.",
        ],
      },
      {
        heading: "Keyakinan kami",
        paragraphs: [
          "Kami percaya desain yang baik adalah desain yang tidak membuat pengguna berpikir dua kali. Ketika produk terasa mudah dipahami, pengguna bisa fokus pada tujuannya, bukan pada antarmukanya.",
        ],
      },
    ],
    sectionsEn: [
      {
        heading: "Clarity above all",
        paragraphs: [
          "In the AI era, anyone can generate an interface in minutes. Precisely because of that, good design is no longer measured by how many features it has, but by how clear it is. Users don't need more buttons — they need the fastest path to their goal.",
          "When everyone can produce a screen, the real differentiator is deciding what to leave out. Choosing not to show something is often harder than adding everything.",
        ],
      },
      {
        heading: "Minimalist principles",
        paragraphs: [
          "Minimalist principles make a product feel light and easy to understand. Whitespace is not waste; it gives the interface room to breathe and guides the eye to what matters.",
          "A crowded screen forces the brain to work harder. Clear hierarchy and one primary action per screen let users know what to do without thinking twice.",
          "But minimalism is not emptiness. Every element that remains must earn its place.",
        ],
      },
      {
        heading: "AI's role in design",
        paragraphs: [
          "AI can support the design process: generating variations, drafting copy, and testing readability. That work is now dramatically faster.",
          "Still, the final decision belongs to the designer who understands the user's context. AI supplies the raw material; the human decides what is worth keeping.",
        ],
      },
      {
        heading: "What we believe",
        paragraphs: [
          "We believe good design is design that doesn't make users think twice. When a product feels effortless, users can focus on their goal instead of the interface.",
        ],
      },
    ],
  },
  {
    slug: "membangun-mvp-4-minggu",
    category: "Startup",
    categoryEn: "Startup",
    title: "Membangun MVP dalam 4 minggu: pelajaran dari proyek nyata",
    titleEn: "Building an MVP in 4 weeks: lessons from a real project",
    date: "Sep 2026",
    lead:
      "Empat minggu cukup untuk meluncurkan MVP — asalkan tim berani fokus pada satu masalah, satu metrik, dan menunda segala sesuatu yang belum saatnya.",
    leadEn:
      "Four weeks is enough to ship an MVP — as long as the team dares to focus on one problem, one metric, and postpone everything that isn't ready.",
    quote:
      "Disiplin untuk berkata 'belum saatnya' adalah bagian dari pekerjaan.",
    quoteEn:
      "The discipline to say 'not yet' is part of the job.",
    image: "/images/artikel/mvp.jpg",
    imageAlt: "Tim startup memegang tablet bertuliskan STARTUP",
    imageAltEn: "A startup team holding a tablet that reads STARTUP",
    sections: [
      {
        heading: "Minggu 1: riset dan validasi",
        paragraphs: [
          "Membangun MVP dalam empat minggu bukan tentang memotong kualitas, melainkan tentang fokus. Sebelum menulis satu baris kode pun, tentukan satu masalah inti dan satu metrik keberhasilan.",
          "Minggu pertama habiskan untuk riset dan validasi. Pastikan masalahnya nyata, bukan sekadar asumsi, dan ada orang yang benar-benar bersedia memakai solusinya. Wawancarai calon pengguna, amati cara mereka bekerja hari ini, dan catat hal yang paling menyakitkan.",
        ],
      },
      {
        heading: "Minggu 2–3: alur inti dan pengalaman",
        paragraphs: [
          "Minggu kedua fokus pada alur inti. Buat hanya fitur yang dibutuhkan pengguna untuk menyelesaikan satu tugas utama, dan tunda sisanya. Setiap fitur tambahan adalah risiko yang bisa menunda peluncuran.",
          "Minggu ketiga adalah waktu untuk merapikan pengalaman. Kecepatan, pesan error yang jelas, dan alur onboarding sederhana sering kali lebih menentukan daripada fitur tambahan.",
        ],
      },
      {
        heading: "Minggu 4: pengujian dan peluncuran",
        paragraphs: [
          "Minggu keempat untuk pengujian dan peluncuran kecil. Rilis ke kelompok pengguna terbatas, kumpulkan umpan balik, dan ukur satu metrik yang sudah ditentukan sejak awal.",
          "Dengan scope yang jelas, tim bisa merilis lebih cepat, belajar dari pengguna nyata, lalu beriterasi berdasarkan data — bukan berdasarkan tebakan.",
        ],
      },
      {
        heading: "Pelajaran terbesar",
        paragraphs: [
          "Hambatan terbesar biasanya bukan teknis, melainkan keinginan untuk terus menambah fitur. Disiplin untuk berkata 'belum saatnya' adalah bagian dari pekerjaan.",
          "Pelajaran terbesarnya sederhana: jangan menunggu sempurna. Rilis, ukur, perbaiki.",
        ],
      },
    ],
    sectionsEn: [
      {
        heading: "Week 1: research and validation",
        paragraphs: [
          "Building an MVP in four weeks is not about cutting quality — it is about focus. Before writing a single line of code, define one core problem and one success metric.",
          "Spend the first week on research and validation. Make sure the problem is real, not an assumption, and that people are actually willing to use the solution. Interview potential users, watch how they work today, and note what hurts the most.",
        ],
      },
      {
        heading: "Weeks 2–3: core flow and experience",
        paragraphs: [
          "In week two, focus on the core flow. Build only what users need to complete one main task and postpone the rest. Every extra feature is a risk that can delay the launch.",
          "Week three is for polishing the experience. Speed, clear error messages, and a simple onboarding flow often matter more than additional features.",
        ],
      },
      {
        heading: "Week 4: testing and launch",
        paragraphs: [
          "Week four is for testing and a small launch. Release to a limited group of users, collect feedback, and measure the single metric you defined from the start.",
          "With a clear scope, the team can release faster, learn from real users, and iterate on data rather than guesswork.",
        ],
      },
      {
        heading: "The biggest lesson",
        paragraphs: [
          "The biggest obstacle is rarely technical; it is the urge to keep adding features. The discipline to say 'not yet' is part of the job.",
          "The biggest lesson is simple: don't wait for perfect. Ship, measure, improve.",
        ],
      },
    ],
  },
  {
    slug: "checklist-keamanan-website-bisnis",
    category: "Keamanan",
    categoryEn: "Security",
    title: "Checklist keamanan dasar untuk website bisnis kecil",
    titleEn: "Basic security checklist for small business websites",
    date: "Agu 2026",
    lead:
      "Keamanan website tidak harus rumit. Empat langkah dasar — HTTPS, pembaruan rutin, pembatasan akses, dan backup — sudah cukup mencegah sebagian besar serangan.",
    leadEn:
      "Website security doesn't have to be complicated. Four basic steps — HTTPS, regular updates, limited access, and backups — are enough to stop most attacks.",
    quote:
      "Backup yang tidak bisa dipulihkan sama sekali tidak berguna.",
    quoteEn:
      "A backup that cannot be restored is worthless.",
    image: "/images/artikel/security.jpg",
    imageAlt: "Workstation keamanan dengan terminal hijau di dua monitor",
    imageAltEn: "Security workstation with green terminal on two monitors",
    sections: [
      {
        heading: "Mengapa keamanan dasar penting",
        paragraphs: [
          "Website bisnis kecil sering dianggap sasaran empuk. Padahal, sebagian besar serangan sebenarnya bisa dicegah hanya dengan menerapkan praktik keamanan dasar yang sering kali diabaikan.",
        ],
      },
      {
        heading: "HTTPS dan dependensi",
        paragraphs: [
          "Langkah pertama adalah HTTPS. Sertifikat yang aktif mengenkripsi data antara browser dan server, sehingga informasi pelanggan tidak mudah disadap di tengah jalan.",
          "Langkah kedua, perbarui dependensi secara rutin. Kerentanan di pustaka pihak ketiga adalah pintu masuk yang paling sering dimanfaatkan penyerang, dan pembaruan rutin menutup celah itu sebelum dieksploitasi.",
        ],
      },
      {
        heading: "Akses dan backup",
        paragraphs: [
          "Langkah ketiga, batasi hak akses. Berikan akses admin hanya kepada orang yang benar-benar membutuhkan, dan aktifkan autentikasi dua faktor untuk akun penting.",
          "Langkah keempat, lakukan backup berkala dan pastikan proses pemulihannya pernah diuji. Backup yang tidak bisa dipulihkan sama sekali tidak berguna.",
        ],
      },
      {
        heading: "Langkah tambahan dan kebiasaan",
        paragraphs: [
          "Selain empat langkah itu, pantau aktivitas yang mencurigakan, pasang header keamanan dasar, dan jangan pernah menyimpan kredensial di dalam kode.",
          "Keamanan bukan proyek sekali jadi, melainkan kebiasaan yang harus dijaga sepanjang usia produk. Semakin dini dimulai, semakin kecil risikonya di kemudian hari.",
        ],
      },
    ],
    sectionsEn: [
      {
        heading: "Why basic security matters",
        paragraphs: [
          "Small business websites are often seen as easy targets. Yet most attacks can be prevented simply by applying basic security practices that are too often ignored.",
        ],
      },
      {
        heading: "HTTPS and dependencies",
        paragraphs: [
          "The first step is HTTPS. An active certificate encrypts traffic between the browser and the server, so customer information cannot be easily intercepted.",
          "The second step is to update dependencies regularly. Vulnerabilities in third-party libraries are the most common entry point attackers exploit, and routine updates close those gaps before they are abused.",
        ],
      },
      {
        heading: "Access and backups",
        paragraphs: [
          "The third step is to limit access rights. Give admin access only to those who truly need it, and turn on two-factor authentication for important accounts.",
          "The fourth step is to back up regularly and actually test the recovery process. A backup that cannot be restored is worthless.",
        ],
      },
      {
        heading: "Extra steps and habits",
        paragraphs: [
          "Beyond those four steps, watch for suspicious activity, set basic security headers, and never store credentials in the codebase.",
          "Security is not a one-time project but a habit to maintain throughout the product's lifetime. The earlier it starts, the smaller the risk later.",
        ],
      },
    ],
  },
  {
    slug: "otomasi-proses-bisnis",
    category: "Otomasi",
    categoryEn: "Automation",
    title: "Otomasi proses bisnis: mulai dari mana?",
    titleEn: "Business process automation: where to start?",
    date: "Jul 2026",
    lead:
      "Otomasi yang baik dimulai dari pemetaan, bukan dari alat. Pahami dulu alur kerja, lalu otomasi proses yang paling sering dan paling mudah diukur.",
    leadEn:
      "Good automation starts with mapping, not with tools. Understand the workflow first, then automate the processes that are most frequent and easiest to measure.",
    quote:
      "Otomasi yang hanya dimengerti satu orang akan menjadi beban ketika orang itu pergi.",
    quoteEn:
      "An automation only one person understands becomes a burden the day that person leaves.",
    image: "/images/artikel/automation.jpg",
    imageAlt: "Lengan robot industri di laboratorium otomasi",
    imageAltEn: "Industrial robotic arms in an automation lab",
    sections: [
      {
        heading: "Mulai dengan pemetaan",
        paragraphs: [
          "Otomasi membantu tim menghemat waktu untuk pekerjaan berulang: notifikasi, laporan, sinkronisasi data, hingga follow-up pelanggan. Namun, mengotomasi tanpa perencanaan justru menciptakan kekacauan baru.",
          "Langkah pertama adalah memetakan alur kerja yang ada. Catat siapa melakukan apa, seberapa sering, dan berapa lama waktu yang dihabiskan. Dari peta itu, Anda akan melihat proses mana yang paling banyak menyita waktu.",
        ],
      },
      {
        heading: "Pilih proses dan alat",
        paragraphs: [
          "Mulailah dari proses yang paling sering dilakukan dan paling mudah diukur hasilnya. Jangan mencoba mengotomasi semuanya sekaligus — itu resep kegagalan.",
          "Pilih alat yang sudah terhubung dengan sistem yang ada. Sering kali, integrasi sederhana antara formulir, spreadsheet, dan email sudah cukup untuk menghilangkan pekerjaan manual yang melelahkan.",
        ],
      },
      {
        heading: "Ukur dan dokumentasikan",
        paragraphs: [
          "Setelah berjalan, ukur dampaknya: berapa jam yang tersimpan, berapa banyak kesalahan yang berkurang, dan apakah tim puas dengan alur baru.",
          "Dokumentasikan setiap otomasi agar mudah dipahami dan dipelihara oleh orang lain di tim. Otomasi yang hanya dimengerti satu orang akan menjadi beban ketika orang itu pergi.",
        ],
      },
      {
        heading: "Fokus pada pekerjaan manusia",
        paragraphs: [
          "Pada akhirnya, tujuan otomasi bukan menggantikan orang, melainkan membebaskan mereka dari pekerjaan yang mekanis. Dengan otomasi yang tepat, tim bisa fokus pada pekerjaan yang benar-benar membutuhkan kreativitas dan penilaian manusia.",
        ],
      },
    ],
    sectionsEn: [
      {
        heading: "Start by mapping",
        paragraphs: [
          "Automation helps teams save time on repetitive work: notifications, reports, data sync, and customer follow-ups. But automating without a plan only creates new chaos.",
          "The first step is to map the existing workflow. Note who does what, how often, and how much time it takes. From that map, you will see which processes eat the most time.",
        ],
      },
      {
        heading: "Choose processes and tools",
        paragraphs: [
          "Start with the processes that happen most often and whose results are easiest to measure. Don't try to automate everything at once — that is a recipe for failure.",
          "Choose tools that already connect to your existing systems. Often, simple integrations between forms, spreadsheets, and email are enough to remove tedious manual work.",
        ],
      },
      {
        heading: "Measure and document",
        paragraphs: [
          "Once it is running, measure the impact: how many hours are saved, how many errors are reduced, and whether the team is happy with the new flow.",
          "Document every automation so it is easy for others to understand and maintain. An automation only one person understands becomes a burden the day that person leaves.",
        ],
      },
      {
        heading: "Focus on human work",
        paragraphs: [
          "In the end, the point of automation is not to replace people, but to free them from mechanical tasks. Done right, it lets the team focus on work that truly requires human creativity and judgment.",
        ],
      },
    ],
  },
];
