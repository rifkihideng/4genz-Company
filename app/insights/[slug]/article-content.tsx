"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Footer from "@/app/components/Footer";
import Reveal from "@/app/components/Reveal";
import { useI18n } from "@/lib/i18n";
import type { Post } from "@/app/lib/posts";

export function ArticleContent({ post }: { post: Post }) {
  const { t, lang } = useI18n();
  const category = lang === "id" ? post.category : post.categoryEn;
  const title = lang === "id" ? post.title : post.titleEn;
  const body = lang === "id" ? post.body : post.bodyEn;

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
            <ArrowLeft size={16} /> {t("insights.back")}
          </Link>
        </nav>
      </header>

      {/* ARTICLE */}
      <Reveal>
        <article className="mx-auto max-w-[760px] px-5 py-16 sm:px-8 sm:py-20">
          <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#C9A87C] sm:text-xs">
            {category}
          </p>

          <h1 className="mt-4 text-4xl font-semibold leading-tight sm:text-5xl">
            {title}
          </h1>

          <p className="mt-4 text-sm text-neutral-400">{post.date}</p>

          <div className="mt-10 space-y-6 text-base leading-8 text-neutral-500 dark:text-neutral-400 sm:text-lg sm:leading-9">
            {body.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>
        </article>
      </Reveal>

      <Footer />
    </main>
  );
}
