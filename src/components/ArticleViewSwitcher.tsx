"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

import { siteConfig } from "@/data/site-config";
import { getCategory } from "@/lib/content";
import { formatPostDate, formatRelativeTime } from "@/lib/date-format";
import type { Article } from "@/types/site";

type ArticleViewMode = "grid" | "list" | "compact" | "video";

type ArticleViewSwitcherProps = {
  articles: Article[];
};

const storageKey = "cinescope-article-view-mode";

const viewOptions: Array<{
  value: ArticleViewMode;
  label: string;
  icon: "grid" | "list" | "compact" | "video";
}> = [
  { value: "grid", label: "그리드형", icon: "grid" },
  { value: "list", label: "목록형", icon: "list" },
  { value: "compact", label: "썸네일형", icon: "compact" },
  { value: "video", label: "영상형", icon: "video" },
];

function ViewIcon({ icon }: { icon: (typeof viewOptions)[number]["icon"] }) {
  if (icon === "grid") {
    return (
      <span className="grid size-5 grid-cols-2 gap-1" aria-hidden="true">
        <span className="rounded-sm bg-current" />
        <span className="rounded-sm bg-current" />
        <span className="rounded-sm bg-current" />
        <span className="rounded-sm bg-current" />
      </span>
    );
  }

  if (icon === "list") {
    return (
      <span className="grid size-5 gap-1" aria-hidden="true">
        <span className="h-1 rounded bg-current" />
        <span className="h-1 rounded bg-current" />
        <span className="h-1 rounded bg-current" />
      </span>
    );
  }

  if (icon === "compact") {
    return (
      <span className="grid size-5 gap-1" aria-hidden="true">
        <span className="h-2 rounded bg-current" />
        <span className="h-2 rounded bg-current opacity-60" />
      </span>
    );
  }

  return (
    <span className="relative flex size-5 items-center justify-center rounded bg-current" aria-hidden="true">
      <span className="ml-0.5 h-0 w-0 border-y-[5px] border-l-[7px] border-y-transparent border-l-black" />
    </span>
  );
}

function ArticleMeta({ article }: { article: Article }) {
  const relativeTime = formatRelativeTime(article.publishedAt);

  return (
    <div className="flex flex-wrap items-center gap-2 text-xs text-[#a79e8e]">
      <span>{formatPostDate(article.publishedAt)}</span>
      {relativeTime ? (
        <>
          <span aria-hidden="true">/</span>
          <span>{relativeTime}</span>
        </>
      ) : null}
      <span aria-hidden="true">/</span>
      <span>조회수 {article.viewCount ?? 0}</span>
    </div>
  );
}

function ArticleThumb({ article, sizes }: { article: Article; sizes: string }) {
  const imageSrc = article.image || siteConfig.appearance.heroImage;

  return (
    <Image
      src={imageSrc}
      alt={article.imageAlt || article.title}
      fill
      sizes={sizes}
      className="object-cover transition duration-500 group-hover:scale-105"
    />
  );
}

function ListArticle({ article }: { article: Article }) {
  const category = getCategory(article.category);

  return (
    <article className="group border-b border-[#e3ded2] py-5 last:border-b-0">
      <Link href={`/${article.category}/${article.slug}`} className="grid gap-4 sm:grid-cols-[180px_minmax(0,1fr)]">
        <div className="relative aspect-[16/10] overflow-hidden rounded-lg bg-[#f2eee5]">
          <ArticleThumb article={article} sizes="(max-width: 640px) 100vw, 180px" />
        </div>
        <div className="min-w-0">
          <p className="text-xs font-bold text-[#c8402a]">{category?.label ?? article.category}</p>
          <h3 className="mt-2 line-clamp-2 text-lg font-black leading-snug text-[#262320] group-hover:text-[#c8402a]">
            {article.title}
          </h3>
          <p className="mt-2 line-clamp-2 text-sm leading-6 text-[#6d675c]">{article.excerpt}</p>
          <div className="mt-3">
            <ArticleMeta article={article} />
          </div>
        </div>
      </Link>
    </article>
  );
}

function CompactArticle({ article }: { article: Article }) {
  return (
    <article className="group border-b border-[#e3ded2] py-5 last:border-b-0">
      <Link href={`/${article.category}/${article.slug}`} className="grid grid-cols-[minmax(0,1fr)_120px] gap-4 sm:grid-cols-[minmax(0,1fr)_170px]">
        <div className="min-w-0">
          <h3 className="line-clamp-2 text-lg font-black leading-snug text-[#262320] group-hover:text-[#c8402a]">
            {article.title}
          </h3>
          <p className="mt-2 line-clamp-2 text-sm leading-6 text-[#6d675c]">{article.excerpt}</p>
          <div className="mt-3">
            <ArticleMeta article={article} />
          </div>
        </div>
        <div className="relative aspect-square overflow-hidden rounded-lg bg-[#f2eee5] sm:aspect-[4/3]">
          <ArticleThumb article={article} sizes="170px" />
        </div>
      </Link>
    </article>
  );
}

function ImageArticle({ article }: { article: Article }) {
  return (
    <article className="group overflow-hidden rounded-lg border border-[#e3ded2] bg-[#fffdf8]">
      <Link href={`/${article.category}/${article.slug}`} className="block">
        <div className="relative aspect-square overflow-hidden bg-[#f2eee5] sm:aspect-[4/3]">
          <ArticleThumb article={article} sizes="(max-width: 640px) 50vw, 25vw" />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent p-3">
            <h3 className="line-clamp-2 text-sm font-black leading-snug text-white">{article.title}</h3>
          </div>
        </div>
      </Link>
    </article>
  );
}

function VideoArticle({ article }: { article: Article }) {
  return (
    <article className="group overflow-hidden rounded-lg border border-[#e3ded2] bg-[#fffdf8]">
      <Link href={`/${article.category}/${article.slug}`} className="block">
        <div className="relative aspect-video overflow-hidden bg-[#f2eee5]">
          <ArticleThumb article={article} sizes="(max-width: 640px) 50vw, 25vw" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
          <span className="absolute left-1/2 top-1/2 inline-flex size-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-red-700 text-white shadow-xl shadow-black/40 transition group-hover:scale-110">
            <span className="ml-1 h-0 w-0 border-y-[8px] border-l-[12px] border-y-transparent border-l-white" />
          </span>
          <h3 className="absolute inset-x-0 bottom-0 line-clamp-2 p-3 text-sm font-black leading-snug text-white">
            {article.title}
          </h3>
        </div>
      </Link>
    </article>
  );
}

function hasVideo(article: Article) {
  const body = article.body.toLowerCase();

  return body.includes("youtube.com") || body.includes("youtu.be") || body.includes("<iframe") || body.includes("data-youtube-video");
}

export function ArticleViewSwitcher({ articles }: ArticleViewSwitcherProps) {
  const videoArticles = articles.filter(hasVideo);
  const [viewMode, setViewMode] = useState<ArticleViewMode>("grid");

  useEffect(() => {
    const saved = window.localStorage.getItem(storageKey);
    const normalizedSaved = saved === "image" || saved === "card" ? "grid" : saved;

    if (normalizedSaved === "grid" || normalizedSaved === "list" || normalizedSaved === "compact" || normalizedSaved === "video") {
      setViewMode(normalizedSaved);
    }
  }, []);

  function changeViewMode(mode: ArticleViewMode) {
    setViewMode(mode);
    window.localStorage.setItem(storageKey, mode);
  }

  if (articles.length === 0) {
    return (
      <div className="rounded-lg border border-[#e3ded2] bg-[#fffdf8] p-8 text-center text-[#6d675c]">
        표시할 글이 없습니다.
      </div>
    );
  }

  return (
    <div className="grid gap-5">
      <div className="flex flex-col gap-4 rounded-lg border border-[#e3ded2] bg-[#fffdf8] p-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-xl font-black text-[#262320]">전체글</h3>
          <p className="mt-1 text-xs text-[#a79e8e]">원하는 보기 방식으로 글 목록을 확인하세요.</p>
        </div>
        <div className="flex items-center gap-2" aria-label="글 목록 보기 방식">
          {viewOptions.map((option) => {
            const active = viewMode === option.value;

            return (
              <button
                key={option.value}
                type="button"
                onClick={() => changeViewMode(option.value)}
                aria-pressed={active}
                title={option.label}
                className={`inline-flex size-10 items-center justify-center rounded border transition ${
                  active
                    ? "border-red-700 bg-red-700 text-white"
                    : "border-[#e3ded2] bg-[#fffdf8] text-[#6d675c] hover:border-[#c8402a] hover:text-[#c8402a]"
                }`}
              >
                <ViewIcon icon={option.icon} />
                <span className="sr-only">{option.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {viewMode === "list" ? (
        <div className="rounded-lg border border-[#e3ded2] bg-[#fffdf8] px-4 sm:px-5">
          {articles.map((article) => (
            <ListArticle key={article.id} article={article} />
          ))}
        </div>
      ) : null}

      {viewMode === "compact" ? (
        <div className="rounded-lg border border-[#e3ded2] bg-[#fffdf8] px-4 sm:px-5">
          {articles.map((article) => (
            <CompactArticle key={article.id} article={article} />
          ))}
        </div>
      ) : null}

      {viewMode === "grid" ? (
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
          {articles.map((article) => (
            <ImageArticle key={article.id} article={article} />
          ))}
        </div>
      ) : null}

      {viewMode === "video" ? (
        videoArticles.length > 0 ? (
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
            {videoArticles.map((article) => (
              <VideoArticle key={article.id} article={article} />
            ))}
          </div>
        ) : (
          <div className="rounded-lg border border-[#e3ded2] bg-[#fffdf8] p-8 text-center text-sm text-[#a79e8e]">
            아직 영상이 포함된 글이 없습니다.
          </div>
        )
      ) : null}
    </div>
  );
}
