export type LitePostRow = {
  id: string;
  slug: string;
  title: string;
  excerpt: string | null;
  category_id: string;
  published_at: string | null;
  thumbnail_url: string | null;
};

function supabaseRestBase() {
  const raw = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  if (!raw) {
    return null;
  }
  try {
    // The env value may include a path (e.g. /rest/v1); PostgREST rejects
    // doubled paths with PGRST125, so keep only the origin.
    const withProtocol = raw.startsWith("http") ? raw : `https://${raw}`;
    return `${new URL(withProtocol).origin}/rest/v1`;
  } catch {
    return null;
  }
}

function supabaseHeaders() {
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!key) {
    return null;
  }

  return {
    apikey: key,
    Authorization: `Bearer ${key}`,
  };
}

export async function fetchPublishedPostsLite(limit?: number) {
  const base = supabaseRestBase();
  const headers = supabaseHeaders();

  if (!base || !headers) {
    return [];
  }

  const search = new URLSearchParams({
    select: "id,slug,title,excerpt,category_id,published_at,thumbnail_url",
    status: "eq.published",
    order: "published_at.desc",
  });

  if (limit) {
    search.set("limit", String(limit));
  }

  try {
    const response = await fetch(`${base}/posts?${search.toString()}`, {
      headers,
      cache: "no-store",
    });

    if (!response.ok) {
      return [];
    }

    return (await response.json()) as LitePostRow[];
  } catch {
    return [];
  }
}
