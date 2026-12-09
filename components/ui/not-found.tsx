"use client";

interface NotFoundProps {
  homeHref?: string;
}

export const NotFound = ({ homeHref = "/" }: NotFoundProps) => {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-zinc-50 px-6 text-center dark:bg-black">
      <p className="text-sm font-medium uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
        Error 404
      </p>

      <h1 className="mt-2 select-none text-8xl font-bold tracking-tight text-zinc-900 sm:text-9xl dark:text-white">
        4<span className="inline-block animate-bounce text-zinc-400 dark:text-zinc-500">0</span>4
      </h1>

      <h2 className="mt-6 text-xl font-semibold text-zinc-900 dark:text-white">
        Halaman tidak ditemukan
      </h2>
      <p className="mt-2 max-w-md text-sm text-zinc-600 dark:text-zinc-400">
        Halaman yang kamu cari mungkin sudah dipindahkan, dihapus, atau alamatnya salah ketik.
      </p>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <a
          href={homeHref}
          className="inline-flex min-h-11 items-center justify-center rounded-xl border border-zinc-900 bg-zinc-900 px-6 text-sm font-semibold text-white transition-colors hover:bg-zinc-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 dark:border-white dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
        >
          Kembali ke beranda
        </a>
        <button
          type="button"
          onClick={() => window.history.back()}
          className="inline-flex min-h-11 items-center justify-center rounded-xl border border-zinc-300 bg-white px-6 text-sm font-semibold text-zinc-700 transition-colors hover:bg-zinc-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-900"
        >
          Halaman sebelumnya
        </button>
      </div>
    </main>
  );
};
