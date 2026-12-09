import { Suspense } from "react";
import { notFound } from "next/navigation";
import { ArticleContent } from "./article-content";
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

  return <ArticleContent post={post} />;
}

