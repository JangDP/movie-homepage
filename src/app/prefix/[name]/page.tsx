import type { Metadata } from "next";
import Link from "next/link";

import { ArticleGrid } from "@/components/ArticleGrid";
import { prefixGroups } from "@/data/prefixes";
import { searchPosts } from "@/lib/content";

export async function generateMetadata({ params }: { params: Promise<{ name: string }> }): Promise<Metadata> {
  const { name } = await params;
  const decoded = decodeURIComponent(name);
  return { title: `[${decoded}] 글 모아보기`, description: `${decoded} 머리글이 붙은 글을 모아봅니다.` };
}

export default async function PrefixPage({ params }: { params: Promise<{ name: string }> }) {
  const { name } = await params;
  const decoded = decodeURIComponent(name);
  const articles = await searchPosts(decoded);

  return (
    <main className="min-h-screen pt-24">
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-6 space-y-3">
          <h1 className="text-3xl font-black text-[#262320] sm:text-4xl">[{decoded}]</h1>
          <p className="text-sm text-[#6d675c]">이 머리글이 붙은 글을 모아봅니다.</p>
        </div>
        <div className="mb-8 space-y-3">
          {prefixGroups.map((group) => (
            <div key={group.label} className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold text-[#6d675c]">{group.label}</span>
              {group.items.map((item) => (
                <Link key={item} href={`/prefix/${encodeURIComponent(item)}`} className={item === decoded ? "rounded-full bg-[#c8402a] px-3 py-1 text-sm font-bold text-white" : "rounded-full border border-[#e3ded2] bg-[#fffdf8] px-3 py-1 text-sm text-[#262320]"}>
                  {item}
                </Link>
              ))}
            </div>
          ))}
        </div>
        {articles.length ? (
          <ArticleGrid articles={articles} />
        ) : (
          <p className="rounded-xl border border-[#e3ded2] bg-[#fffdf8] px-5 py-10 text-center text-sm text-[#6d675c]">아직 이 머리글의 글이 없습니다.</p>
        )}
      </section>
    </main>
  );
}
