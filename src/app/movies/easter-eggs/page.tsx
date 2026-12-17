import type { Metadata } from "next";

import { ArticleGrid } from "@/components/ArticleGrid";
import { searchPosts } from "@/lib/content";

export const metadata: Metadata = {
  title: "떡밥/이스터에그",
  description: "영화 속 숨은 떡밥과 이스터에그를 모아봅니다.",
  alternates: { canonical: "/movies/easter-eggs" },
};

export default async function Page() {
  const articles = await searchPosts("이스터에그");

  return (
    <main className="min-h-screen pt-24">
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-8 space-y-3">
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#c8402a]">Easter Eggs</p>
          <h1 className="text-3xl font-black text-[#262320] sm:text-4xl">떡밥/이스터에그</h1>
          <p className="max-w-2xl text-sm leading-6 text-[#6d675c]">
            영화 속 숨은 떡밥과 이스터에그를 모아봅니다.
          </p>
        </div>
        <div aria-label="광고 영역 (상단 배너)" className="mb-8 flex h-24 w-full items-center justify-center rounded-xl border border-dashed border-black/20 bg-black/[0.03] text-xs font-bold tracking-wide opacity-50">
          광고 영역 (상단 배너)
        </div>
        {articles.length ? (
          <ArticleGrid articles={articles} />
        ) : (
          <p className="rounded-xl border border-[#e3ded2] bg-[#fffdf8] px-5 py-10 text-center text-sm text-[#6d675c]">
            아직 글이 없습니다.
          </p>
        )}
        <div aria-label="광고 영역 (하단 배너)" className="mt-8 flex h-24 w-full items-center justify-center rounded-xl border border-dashed border-black/20 bg-black/[0.03] text-xs font-bold tracking-wide opacity-50">
          광고 영역 (하단 배너)
        </div>
      </section>
    </main>
  );
}
