import { NextResponse } from "next/server";


type SupabaseRpcOptions = {
  functionName: string;
  body: Record<string, unknown>;
};

function supabaseRestUrl() {
  const rawUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;

  if (!rawUrl) {
    return null;
  }

  const withProtocol = rawUrl.trim().startsWith("http") ? rawUrl.trim() : `https://${rawUrl.trim()}`;

  return `${new URL(withProtocol).origin}/rest/v1`;
}

async function callSupabaseRpc<T>({ functionName, body }: SupabaseRpcOptions) {
  const baseUrl = supabaseRestUrl();
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!baseUrl || !anonKey) {
    return { data: null as T | null, error: "Supabase 환경변수가 설정되지 않았습니다." };
  }

  const response = await fetch(`${baseUrl}/rpc/${functionName}`, {
    method: "POST",
    headers: {
      apikey: anonKey,
      Authorization: `Bearer ${anonKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
    cache: "no-store",
  });

  if (!response.ok) {
    return { data: null as T | null, error: await response.text() };
  }

  return { data: (await response.json()) as T, error: null };
}

// 간단한 스팸 방어: 같은 IP의 짧은 시간 반복 등록 제한 + 명백한 스팸 문구 차단.
// 링크 포함 댓글의 승인 대기는 supabase-comment-spam-guard.sql 적용 시 RPC에서 처리한다.
const recentPosts = new Map<string, number[]>();
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 3;
const SPAM_PATTERNS = [
  /카지노|바카라|토토|배팅|먹튀|슬롯|홀덤/i,
  /비아그라|시알리스|성인용품|조건만남/i,
  /대출상담|급전|작업대출/i,
  /(https?:\/\/|www\.)[^\s]*(\s+(https?:\/\/|www\.)[^\s]*){2,}/i,
];

function isRateLimited(request: Request) {
  const ip =
    request.headers.get("cf-connecting-ip") ??
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    "unknown";
  const now = Date.now();
  const hits = (recentPosts.get(ip) ?? []).filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
  if (hits.length >= RATE_LIMIT_MAX) return true;
  hits.push(now);
  recentPosts.set(ip, hits);
  if (recentPosts.size > 1000) recentPosts.clear();
  return false;
}

export async function POST(request: Request) {
  const payload = (await request.json().catch(() => null)) as {
    postId?: string;
    authorName?: string;
    body?: string;
    isSecret?: boolean;
    password?: string;
  } | null;

  const postId = payload?.postId?.trim();
  const authorName = payload?.authorName?.trim();
  const body = payload?.body?.trim();
  const isSecret = Boolean(payload?.isSecret);
  const password = payload?.password?.trim() ?? "";

  if (!postId || !authorName || !body) {
    return NextResponse.json({ ok: false, message: "이름과 댓글 내용을 입력해 주세요." }, { status: 400 });
  }

  if (authorName.length > 50 || body.length > 2000) {
    return NextResponse.json({ ok: false, message: "이름은 50자, 댓글은 2000자 이내로 입력해 주세요." }, { status: 400 });
  }

  if (SPAM_PATTERNS.some((pattern) => pattern.test(body) || pattern.test(authorName))) {
    return NextResponse.json({ ok: false, message: "등록할 수 없는 내용이 포함되어 있습니다." }, { status: 400 });
  }

  if (isRateLimited(request)) {
    return NextResponse.json({ ok: false, message: "댓글을 너무 자주 등록하고 있습니다. 잠시 후 다시 시도해 주세요." }, { status: 429 });
  }

  if (isSecret && password.length < 4) {
    return NextResponse.json({ ok: false, message: "비밀글 비밀번호는 4자 이상 입력해 주세요." }, { status: 400 });
  }

  const { data, error } = await callSupabaseRpc<unknown[]>({
    functionName: "create_public_comment",
    body: {
      target_post_id: postId,
      visitor_name: authorName,
      comment_body: body,
      secret: isSecret,
      secret_password: isSecret ? password : null,
    },
  });

  if (error) {
    return NextResponse.json({ ok: false, message: `댓글 저장 실패: ${error}` }, { status: 500 });
  }

  return NextResponse.json({ ok: true, comment: data?.[0] ?? null });
}
