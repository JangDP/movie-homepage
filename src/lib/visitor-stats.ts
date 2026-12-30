import { supabase } from "@/lib/supabase";

export type VisitorStatsRow = {
  id: string;
  date: string;
  page_views: number;
  unique_visitors: number;
  created_at: string | null;
  updated_at: string | null;
};

export function getKoreaDateKey(date = new Date()) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Seoul",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}

export function addDays(dateKey: string, days: number) {
  const date = new Date(`${dateKey}T00:00:00+09:00`);
  date.setDate(date.getDate() + days);
  return getKoreaDateKey(date);
}

export function getDateRange(days: number, endDateKey = getKoreaDateKey()) {
  return Array.from({ length: days }, (_, index) => addDays(endDateKey, index - days + 1));
}

export function isLikelyBot(userAgent: string) {
  return /bot|crawler|spider|crawling|googlebot|bingbot|yeti|naverbot|daum|slurp|duckduckbot|baiduspider|facebookexternalhit|twitterbot|preview/i.test(
    userAgent,
  );
}

export function normalizePublicPath(pathname: string) {
  if (!pathname || pathname === "") {
    return "/";
  }

  const normalized = pathname.split("?")[0].split("#")[0];
  return normalized || "/";
}

export function shouldTrackPath(pathname: string) {
  const normalized = normalizePublicPath(pathname);

  return (
    !normalized.startsWith("/admin") &&
    !normalized.startsWith("/api") &&
    normalized !== "/robots.txt" &&
    normalized !== "/sitemap.xml" &&
    normalized !== "/rss.xml"
  );
}

export async function trackSiteVisit({
  visitorId,
  pathname,
}: {
  visitorId: string;
  pathname: string;
}) {
  if (!supabase || !visitorId || !shouldTrackPath(pathname)) {
    return null;
  }

  const pagePath = normalizePublicPath(pathname);

  const { data, error } = await supabase.rpc("track_site_visit", {
    input_page_path: pagePath,
    input_visitor_id: visitorId,
  });

  if (error) {
    console.error("[Supabase:track_site_visit]", error.message);
    return null;
  }

  return data as VisitorStatsRow | null;
}

export function calculatePercentChange(current: number, previous: number) {
  if (previous === 0) {
    return current > 0 ? 100 : 0;
  }

  return ((current - previous) / previous) * 100;
}

// 리퍼러 스팸: 가짜 유입 경로로 통계에 도메인을 띄우는 봇들. 기록·표시에서 제외한다.
const REFERRER_SPAM_DOMAINS = [
  "linkchex.com",
  "semalt.com",
  "buttons-for-website.com",
  "darodar.com",
  "ilovevitaly.com",
  "trafficmonetize.org",
  "best-seo-offer.com",
  "free-share-buttons.com",
  "get-free-traffic-now.com",
  "o-o-6-o-o.com",
  "hulfingtonpost.com",
  "econom.co",
  "ranksonic.com",
  "sitevaluation.org",
  "traffic2money.com",
];

export function isReferrerSpamSource(source: string) {
  const host = source.trim().toLowerCase().replace(/^www\./, "");
  return REFERRER_SPAM_DOMAINS.some(
    (domain) => host === domain || host.endsWith(`.${domain}`),
  );
}

export function detectTrafficSource(referrer: string, currentHost: string) {
  if (!referrer) return "직접 접속";
  try {
    const host = new URL(referrer).hostname.replace(/^www\./, "");
    if (host === currentHost.replace(/^www\./, "")) return "사이트 내 이동";
    if (host.includes("google.")) return "구글 검색";
    if (host.includes("naver.")) return "네이버";
    if (host.includes("daum.") || host.includes("kakao")) return "다음/카카오";
    if (host.includes("youtube.")) return "유튜브";
    if (host.includes("instagram.")) return "인스타그램";
    if (host === "x.com" || host.includes("twitter.")) return "X(트위터)";
    if (host.includes("facebook.")) return "페이스북";
    if (host.includes("bing.")) return "빙 검색";
    if (host.includes("duckduckgo.")) return "덕덕고 검색";
    if (host.includes("threads.")) return "스레드";
    if (host.includes("tiktok.")) return "틱톡";
    if (host.includes("reddit.")) return "레딧";
    // 허용 목록에 없는 출처는 임의 이름으로 카운트를 부풀릴 수 없게 묶는다.
    return "알 수 없음";
  } catch { return "알 수 없음"; }
}

export async function trackTrafficSourceOnce() {
  if (!supabase || typeof window === "undefined") return;
  if (sessionStorage.getItem("cinescope_source_tracked")) return;
  sessionStorage.setItem("cinescope_source_tracked", "1");
  const source = detectTrafficSource(document.referrer, window.location.hostname);
  if (source === "사이트 내 이동" || isReferrerSpamSource(source)) return;
  const { error } = await supabase.rpc("track_traffic_source", { input_source: source });
  if (error) console.error("[traffic_source]", error.message);
}
