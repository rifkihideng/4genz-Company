import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import Footer from "@/app/components/Footer";
import { posts } from "@/app/lib/posts";

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  return {
    title: post ? post.title : "Artikel",
    description: post ? post.body[0] : undefined,
  };
}

function ArticleSkeleton() {
  return (
    <main className="min-h-screen bg-[#F8F8F6] text-[#171717] dark:bg-[#0B0B0F] dark:text-[#F5F5F5]">
      <div className="mx-auto max-w-[760px] px-5 py-16 sm:px-8 sm:py-20">
        <div className="h-3 w-20 animate-pulse rounded bg-[#C9A87C]/30" />
        <div className="mt-6 h-10 w-full animate-pulse rounded bg-black/10 dark:bg-white/10" />
        <div className="mt-4 h-4 w-28 animate-pulse rounded bg-black/10 dark:bg-white/10" />
        <div className="mt-10 space-y-4">
          <div className="h-4 w-full animate-pulse rounded bg-black/10 dark:bg-white/10" />
          <div className="h-4 w-5/6 animate-pulse rounded bg-black/10 dark:bg-white/10" />
          <div className="h-4 w-4/6 animate-pulse rounded bg-black/10 dark:bg-white/10" />
        </div>
      </div>
    </main>
  );
}

export default function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<ArticleSkeleton />}>
      <Article params={params} />
    </Suspense>
  );
}

async function Article({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <main className="min-h-screen bg-[#F8F8F6] text-[#171717] dark:bg-[#0B0B0F] dark:text-[#F5F5F5]">
      {/* NAVBAR */}
      <header className="sticky top-0 z-50 border-b border-black/10 bg-[#F8F8F6]/95 backdrop-blur dark:border-white/10 dark:bg-[#0B0B0F]/95">
        <nav className="mx-auto flex h-[72px] max-w-[1280px] items-center justify-between px-5 sm:px-8 lg:px-10">
          <Link href="/" className="text-2xl font-black tracking-[-0.08em]">
            4GENZ<span className="text-[#C9A87C]">.</span>
          </Link>

          <Link
            href="/#insights"
            className="inline-flex items-center gap-2 text-sm font-medium text-neutral-600 transition hover:text-[#C9A87C] dark:text-neutral-300"
          >
            <ArrowLeft size={16} /> Kembali ke Wawasan
          </Link>
        </nav>
      </header>

      {/* ARTICLE */}
      <article className="mx-auto max-w-[760px] px-5 py-16 sm:px-8 sm:py-20">
        <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#C9A87C] sm:text-xs">
          {post.category}
        </p>

        <h1 className="mt-4 text-4xl font-semibold leading-tight sm:text-5xl">
          {post.title}
        </h1>

        <p className="mt-4 text-sm text-neutral-400">{post.date}</p>

        <div className="mt-10 space-y-6 text-base leading-8 text-neutral-500 dark:text-neutral-400 sm:text-lg sm:leading-9">
          {post.body.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>
      </article>

      <Footer />
    </main>
  );
}

