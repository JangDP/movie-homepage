import type { Metadata } from "next";
import { ArticleGrid } from "@/components/ArticleGrid";
import { searchPosts } from "@/lib/content";
export const metadata: Metadata = { title: "영화 뉴스", description: "영화 소식" };
export default async function Page() {
  const articles = await searchPosts("영화");
  return (<main className="min-h-screen pt-24"><section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
  <div className="mb-8 space-y-3"><p className="text-xs font-bold uppercase tracking-[0.24em] text-[#c8402a]">시네마틱 유니버스</p><h1 className="text-3xl font-black text-[#262320] sm:text-4xl">영화 뉴스</h1><p className="max-w-2xl text-sm leading-6 text-[#6d675c]">산업 이슈, 캐스팅, 제작 소식, 박스오피스 흐름을 빠르게 전합니다.</p></div>
  {articles.length ? <ArticleGrid articles={articles} /> : <p className="rounded-xl border border-[#e3ded2] bg-[#fffdf8] px-5 py-10 text-center text-sm text-[#6d675c]">아직 글이 없습니다.</p>}
  </section></main>);
}
