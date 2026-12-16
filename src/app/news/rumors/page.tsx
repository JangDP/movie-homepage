import type { Metadata } from "next";

import { ArticleGrid } from "@/components/ArticleGrid";
import { searchPosts } from "@/lib/content";

export const metadata: Metadata = {
  title: "영화 루머",
  description: "확인되지 않은 영화 캐스팅·제작 루머를 출처와 함께 모아봅니다. 루머는 확정된 사실이 아닙니다.",
  alternates: { canonical: "/news/rumors" },
};

export default async function RumorsPage() {
  const articles = await searchPosts("루머");

  return (
    <main className="min-h-screen pt-24">
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-8 space-y-3">
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#c8402a]">Rumors</p>
          <h1 className="text-3xl font-black text-[#262320] sm:text-4xl">영화 루머</h1>
          <p className="max-w-2xl text-sm leading-6 text-[#6d675c]">
            아직 확정되지 않은 소식을 출처와 함께 전합니다. 루머는 확정된 사실이 아니니 참고로만 봐주세요.
          </p>
        </div>
        {articles.length ? (
          <ArticleGrid articles={articles} />
        ) : (
          <p className="rounded-xl border border-[#e3ded2] bg-[#fffdf8] px-5 py-10 text-center text-sm text-[#6d675c]">
            아직 루머 글이 없습니다.
          </p>
        )}
      </section>
    </main>
  );
}
