import type { Metadata } from "next";
import { ArticleGrid } from "@/components/ArticleGrid";
import { searchPosts } from "@/lib/content";
export const metadata: Metadata = { title: "시사회 / 이벤트", description: "시사회 이벤트" };
export default async function Page() {
  const articles = await searchPosts("이벤트");
  return (<main className="min-h-screen pt-24"><section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
  <h1 className="mb-8 text-3xl font-black text-[#262320]">시사회 / 이벤트</h1>
  {articles.length ? <ArticleGrid articles={articles} /> : <p className="rounded-xl border border-[#e3ded2] bg-[#fffdf8] px-5 py-10 text-center text-sm text-[#6d675c]">아직 글이 없습니다.</p>}
  </section></main>);
}
