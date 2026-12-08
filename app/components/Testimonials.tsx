import Reveal from "./Reveal";

const testimonials = [
  {
    name: "Ahmad Fauzi",
    initials: "AF",
    role: "Founder, TokoBangun",
    quote:
      "Dari briefing pertama sampai website-nya live, semuanya jelas. Toko online kami sekarang jauh lebih cepat dan tampilannya pas banget sama brand kami.",
  },
  {
    name: "Dewi Lestari",
    initials: "DL",
    role: "Marketing Manager, Bumi Organik",
    quote:
      "Saya suka karena tiap minggu ada update progres. Jadi nggak ada istilah hilang kabar, dan revisi juga selalu ditanggapi cepat.",
  },
  {
    name: "Budi Santoso",
    initials: "BS",
    role: "Owner, JasaLogistik",
    quote:
      "Laporan yang biasanya kami susun tiga jam sekarang tinggal lima belas menit. Penghematan waktu yang langsung terasa di lapangan.",
  },
  {
    name: "Maya Anggraini",
    initials: "MA",
    role: "Product Manager, Edutek",
    quote:
      "Platform belajar kami dipakai ribuan siswa bersamaan dan nggak pernah down pas jam ujian. Padahal dulu sering banget lemot.",
  },
  {
    name: "Fajar Hidayat",
    initials: "FH",
    role: "CTO, FinPay",
    quote:
      "Kami cuma cerita masalah bisnis, mereka yang terjemahkan jadi solusi teknis. Kodenya rapi dan gampang dirawat tim internal.",
  },
  {
    name: "Rina Kusuma",
    initials: "RK",
    role: "Operations Lead, KlinikSehat",
    quote:
      "Sistem antrian online-nya bikin pasien nggak numpuk di ruang tunggu. Staf kami jadi bisa lebih fokus ke pelayanan.",
  },
  {
    name: "Hendra Wijaya",
    initials: "HW",
    role: "Founder, Kulinerin",
    quote:
      "Setelah website dirombak, pesanan online naik sekitar 40%. Desainnya nggak cuma cantik, tapi bener-bener mikirin alur pembeli.",
  },
  {
    name: "Putri Ayu",
    initials: "PA",
    role: "Brand Manager, StyleCo",
    quote:
      "Mereka jujur soal biaya dan timeline sejak awal. Nggak ada biaya tambahan mendadak di tengah proyek.",
  },
];

function TestimonialCard({ t }: { t: (typeof testimonials)[number] }) {
  return (
    <figure className="mr-5 flex w-[320px] shrink-0 flex-col rounded-2xl border border-black/10 bg-white p-6 dark:border-white/10 dark:bg-[#14141A] sm:w-[380px]">
      <blockquote className="text-sm leading-7 text-neutral-600 dark:text-neutral-300">
        &ldquo;{t.quote}&rdquo;
      </blockquote>

      <figcaption className="mt-5 flex items-center gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#C9A87C]/10 text-sm font-semibold text-[#C9A87C]">
          {t.initials}
        </span>
        <span className="min-w-0">
          <span className="block text-sm font-semibold">{t.name}</span>
          <span className="block text-xs text-neutral-400">{t.role}</span>
        </span>
      </figcaption>
    </figure>
  );
}

function MarqueeRow({
  items,
  reverse = false,
}: {
  items: typeof testimonials;
  reverse?: boolean;
}) {
  const list = [...items, ...items];

  return (
    <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] [-webkit-mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
      <div
        className="flex w-max hover:[animation-play-state:paused]"
        style={{
          animation: `${reverse ? "tm-right" : "tm-left"} 42s linear infinite`,
        }}
      >
        {list.map((t, i) => (
          <TestimonialCard key={i} t={t} />
        ))}
      </div>
    </div>
  );
}

export default function Testimonials() {
  const rowOne = testimonials.slice(0, 4);
  const rowTwo = testimonials.slice(4);

  return (
    <section
      id="testimoni"
      className="px-5 py-20 sm:px-8 sm:py-24 lg:px-10 lg:py-28"
    >
      <div className="mx-auto max-w-[1280px]">
        <Reveal>
          <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#C9A87C] sm:text-xs">
            Testimoni
          </p>

          <h2 className="mt-6 max-w-2xl text-4xl font-semibold leading-tight sm:text-5xl">
            Kata mereka tentang 4GENZ.
          </h2>

          <p className="mt-4 max-w-xl text-sm leading-8 text-neutral-500 dark:text-neutral-400 sm:text-base">
            Cerita nyata dari klien yang sudah bekerja sama dengan kami.
          </p>
        </Reveal>
      </div>

      <div className="-mx-5 mt-12 space-y-5 sm:-mx-8 lg:-mx-10">
        <style>{`@keyframes tm-left{from{transform:translateX(0)}to{transform:translateX(-50%)}}@keyframes tm-right{from{transform:translateX(-50%)}to{transform:translateX(0)}}`}</style>
        <MarqueeRow items={rowOne} />
        <MarqueeRow items={rowTwo} reverse />
      </div>
    </section>
  );
}
