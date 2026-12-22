import type { Metadata } from "next";
import { ArticleGrid } from "@/components/ArticleGrid";
import { getPostsByCategory } from "@/lib/content";
export const metadata: Metadata = { title: "OTT 뉴스", description: "OTT 소식" };
export default async function Page() {
  const articles = await getPostsByCategory("ott");
  return (<main className="min-h-screen pt-24"><section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
  <div className="mb-8 space-y-3"><p className="text-xs font-bold uppercase tracking-[0.24em] text-[#c8402a]">시네마틱 유니버스</p><h1 className="text-3xl font-black text-[#262320] sm:text-4xl">OTT 뉴스</h1><p className="max-w-2xl text-sm leading-6 text-[#6d675c]">넷플릭스·디즈니+ 등 OTT 신작과 공개 소식을 전합니다.</p></div>
  {articles.length ? <ArticleGrid articles={articles} /> : <p className="rounded-xl border border-[#e3ded2] bg-[#fffdf8] px-5 py-10 text-center text-sm text-[#6d675c]">아직 글이 없습니다.</p>}
  </section></main>);
}
