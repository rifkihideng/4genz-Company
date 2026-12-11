import { Suspense } from "react";
import { notFound } from "next/navigation";
import { ArticleContent } from "./article-content";
import { posts, type Post } from "@/app/lib/posts";
import { siteUrl } from "@/lib/site";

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

  if (!post) {
    return { title: "Artikel" };
  }

  const description =
    post.sections[0].paragraphs[0].slice(0, 155).trimEnd() +
    (post.sections[0].paragraphs[0].length > 155 ? "…" : "");
  const published = toIsoDate(post.date);

  return {
    title: post.title,
    description,
    alternates: {
      canonical: `/insights/${post.slug}`,
    },
    openGraph: {
      type: "article",
      title: post.title,
      description,
      url: `/insights/${post.slug}`,
      ...(published ? { publishedTime: published } : {}),
    },
  };
}

const monthMap: Record<string, string> = {
  Jan: "01",
  Feb: "02",
  Mar: "03",
  Apr: "04",
  Mei: "05",
  Jun: "06",
  Jul: "07",
  Agu: "08",
  Sep: "09",
  Okt: "10",
  Nov: "11",
  Des: "12",
};

function toIsoDate(date: string): string | null {
  const [month, year] = date.split(" ");
  const mm = monthMap[month];
  if (!mm || !year) return null;
  return `${year}-${mm}-01`;
}

function buildArticleJsonLd(post: Post) {
  const published = toIsoDate(post.date);
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.sections[0].paragraphs[0],
    ...(published ? { datePublished: published } : {}),
    inLanguage: "id",
    author: { "@type": "Organization", name: "4GENZ" },
    publisher: {
      "@type": "Organization",
      name: "4GENZ",
      logo: { "@type": "ImageObject", url: `${siteUrl}/logo-4genz.jpeg` },
    },
    mainEntityOfPage: `${siteUrl}/insights/${post.slug}`,
  };
}

function buildBreadcrumbJsonLd(post: Post) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Beranda", item: `${siteUrl}/` },
      {
        "@type": "ListItem",
        position: 2,
        name: "Wawasan",
        item: `${siteUrl}/#insights`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: post.title,
        item: `${siteUrl}/insights/${post.slug}`,
      },
    ],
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

  const articleJsonLd = buildArticleJsonLd(post);
  const breadcrumbJsonLd = buildBreadcrumbJsonLd(post);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <ArticleContent post={post} />
    </>
  );
}

