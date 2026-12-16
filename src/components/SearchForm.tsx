import { SearchBox } from "@/components/SearchBox";
import { ArticleGrid } from "@/components/ArticleGrid";
import { searchPosts } from "@/lib/content";

type SearchFormProps = {
  query?: string;
};

export async function SearchForm({ query = "" }: SearchFormProps) {
  const results = await searchPosts(query);

  return (
    <div className="space-y-8">
      <SearchBox large defaultValue={query} />
      <div className="flex items-center justify-between gap-3 border-b border-zinc-900 pb-4">
        <p className="text-sm text-zinc-400">
          {query ? `"${query}" 검색 결과` : "전체 글"} {results.length}개
        </p>
      </div>
      <ArticleGrid articles={results} />
    </div>
  );
}
