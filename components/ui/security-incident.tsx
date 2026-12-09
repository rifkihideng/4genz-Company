interface SecurityIncidentProps {
  contactEmail?: string;
  statusUrl?: string;
  updatedAt?: string;
}

const steps = [
  "Jangan login atau memasukkan data pribadi di situs ini sampai ada pengumuman resmi.",
  "Jika kamu memakai kata sandi yang sama di layanan lain, segera ganti kata sandi tersebut.",
  "Waspadai email, SMS, atau pesan yang mengatasnamakan kami dan meminta data atau pembayaran.",
  "Aktifkan verifikasi dua langkah (2FA) pada akun pentingmu.",
];

export const SecurityIncident = ({
  contactEmail = "security@example.com",
  statusUrl,
  updatedAt,
}: SecurityIncidentProps) => {
  return (
    <main className="flex min-h-screen items-center justify-center bg-zinc-50 px-6 py-12 dark:bg-black">
      <section
        role="alert"
        className="w-full max-w-xl rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm sm:p-10 dark:border-zinc-800 dark:bg-zinc-950"
      >
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-red-200 bg-red-50 text-red-600 dark:border-red-900 dark:bg-red-950/50 dark:text-red-400">
          <svg width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            <path d="M12 8v5" />
            <circle cx="12" cy="16.5" r="0.5" fill="currentColor" />
          </svg>
        </div>

        <p className="mt-6 text-xs font-semibold uppercase tracking-widest text-red-600 dark:text-red-400">
          Insiden keamanan
        </p>
        <h1 className="mt-2 text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-white">
          Situs sedang offline untuk sementara
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
          Kami mendeteksi aktivitas akses tidak sah pada sistem kami. Demi keamanan, situs kami
          matikan sementara sambil tim kami menyelidiki dan memulihkan layanan. Kami akan
          menyampaikan informasi lebih lanjut begitu hasilnya jelas.
        </p>

        <h2 className="mt-8 text-sm font-semibold text-zinc-900 dark:text-white">
          Yang sebaiknya kamu lakukan
        </h2>
        <ul className="mt-3 space-y-2">
          {steps.map((step) => (
            <li key={step} className="flex gap-3 text-sm text-zinc-600 dark:text-zinc-400">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-400 dark:bg-zinc-500" />
              <span>{step}</span>
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a
            href={`mailto:${contactEmail}`}
            className="inline-flex min-h-11 items-center justify-center rounded-xl border border-zinc-900 bg-zinc-900 px-6 text-sm font-semibold text-white transition-colors hover:bg-zinc-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 dark:border-white dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
          >
            Hubungi tim keamanan
          </a>
          {statusUrl && (
            <a
              href={statusUrl}
              className="inline-flex min-h-11 items-center justify-center rounded-xl border border-zinc-300 bg-white px-6 text-sm font-semibold text-zinc-700 transition-colors hover:bg-zinc-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-900"
            >
              Lihat halaman status
            </a>
          )}
        </div>

        {updatedAt && (
          <p className="mt-6 text-xs text-zinc-500 dark:text-zinc-500">
            Terakhir diperbarui: {updatedAt}
          </p>
        )}
      </section>
    </main>
  );
};
