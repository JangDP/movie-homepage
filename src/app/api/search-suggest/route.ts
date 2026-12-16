import { searchPosts, getFeaturedPosts } from "@/lib/content";
import { getPostsFromSupabase } from "@/lib/cms-repository";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const q = new URL(request.url).searchParams.get("q")?.trim() ?? "";
  const posts = q
    ? await searchPosts(q)
    : await getPostsFromSupabase({ status: "published", limit: 20 });

  const terms = new Set<string>();
  for (const post of posts) {
    for (const tag of post.tags ?? []) terms.add(tag);
    const bracket = post.title.match(/\[([^\]]+)\]/g) ?? [];
    for (const item of bracket) terms.add(item.replace(/[\[\]]/g, ""));
    terms.add(post.title);
  }
  if (!q) {
    for (const post of await getFeaturedPosts()) terms.add(post.title);
  }

  const suggestions = [...terms]
    .filter((term) => !q || term.toLowerCase().replace(/\s+/g, "").includes(q.toLowerCase().replace(/\s+/g, "")))
    .slice(0, 8);

  return Response.json({ suggestions });
}
