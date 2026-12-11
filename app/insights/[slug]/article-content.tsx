"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Footer from "@/app/components/Footer";
import { useI18n } from "@/lib/i18n";
import type { Post } from "@/app/lib/posts";

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function ArticleContent({ post }: { post: Post }) {
  const { t, lang } = useI18n();
  const category = lang === "id" ? post.category : post.categoryEn;
  const title = lang === "id" ? post.title : post.titleEn;
  const lead = lang === "id" ? post.lead : post.leadEn;
  const quote = lang === "id" ? post.quote : post.quoteEn;
  const imageAlt = lang === "id" ? post.imageAlt : post.imageAltEn;
  const sections = lang === "id" ? post.sections : post.sectionsEn;

  return (
    <main className="min-h-screen bg-[#F8F8F6] text-[#171717] dark:bg-[#0B0B0F] dark:text-[#F5F5F5]">
      {/* NAVBAR */}
      <header className="sticky top-0 z-50 border-b border-black/10 bg-[#F8F8F6]/95 backdrop-blur dark:border-white/10 dark:bg-[#0B0B0F]/95">
        <nav className="mx-auto flex h-[72px] max-w-[1280px] items-center justify-between px-5 sm:px-8 lg:px-10">
          <Link href="/" className="font-display text-2xl font-black tracking-[-0.08em]">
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
      <article className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 sm:py-20">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_260px] lg:gap-16">
            {/* Main content */}
            <div className="mx-auto w-full max-w-[760px]">
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#C9A87C] sm:text-xs">
                {category}
              </p>

              <h1 className="mt-4 text-4xl font-semibold leading-tight sm:text-5xl">
                {title}
              </h1>

              <p className="mt-4 text-sm text-neutral-400">{post.date}</p>

              <p className="mt-6 text-lg leading-8 text-neutral-600 dark:text-neutral-300 sm:text-xl sm:leading-9">
                {lead}
              </p>

              {post.image ? (
                <figure className="mt-8 overflow-hidden rounded-2xl border border-black/10 dark:border-white/10">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={post.image}
                    alt={imageAlt}
                    className="block max-h-[480px] w-full object-cover object-center"
                  />
                </figure>
              ) : null}

              <div className="mt-10 space-y-10">
                {sections.map((section, i) => (
                  <div key={section.heading}>
                    <section>
                      <h2
                        id={slugify(section.heading)}
                        className="scroll-mt-28 text-2xl font-semibold leading-snug sm:text-3xl"
                      >
                        {section.heading}
                      </h2>
                      <div className="mt-4 space-y-5 text-base leading-8 text-neutral-500 dark:text-neutral-400 sm:text-lg sm:leading-9">
                        {section.paragraphs.map((paragraph, idx) => (
                          <p key={idx}>{paragraph}</p>
                        ))}
                      </div>
                    </section>

                    {i === 0 && (
                      <blockquote className="mt-10 border-l-2 border-[#C9A87C] pl-6 text-xl font-medium italic leading-9 text-neutral-700 dark:text-neutral-200">
                        “{quote}”
                      </blockquote>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Table of contents */}
            <aside className="hidden lg:block">
              <div className="sticky top-24">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-400">
                  {t("insights.toc")}
                </p>
                <nav className="mt-4 flex flex-col gap-2 border-l border-black/10 dark:border-white/10">
                  {sections.map((section) => (
                    <a
                      key={section.heading}
                      href={`#${slugify(section.heading)}`}
                      className="-ml-px border-l border-transparent pl-4 text-sm leading-6 text-neutral-500 transition hover:border-[#C9A87C] hover:text-[#C9A87C] dark:text-neutral-400"
                    >
                      {section.heading}
                    </a>
                  ))}
                </nav>
              </div>
            </aside>
          </div>
      </article>

      <Footer />
    </main>
  );
}
