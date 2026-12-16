import { SearchForm } from "@/components/SearchForm";

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;

  return (
    <main className="min-h-screen pt-24">
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-8 space-y-3">
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-red-500">
            Search
          </p>
          <h1 className="text-3xl font-black text-[#262320] sm:text-4xl">영화 콘텐츠 검색</h1>
          <p className="max-w-2xl text-sm leading-6 text-[#6d675c]">
            뉴스, 리뷰, 가이드, 추천 글을 키워드로 찾아보세요.
          </p>
        </div>
        <SearchForm query={q ?? ""} />
      </section>
    </main>
  );
}
