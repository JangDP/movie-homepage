import { siteConfig } from "@/data/site-config";
import { supabase } from "@/lib/supabase";
import type { NavItem } from "@/types/site";

export const NAVIGATION_SETTINGS_KEY = "navigation_menus";

export function normalizeMenus(menus: NavItem[]) {
  return [...menus]
    .filter((item) => item.active !== false)
    .sort((a, b) => (a.order ?? 999) - (b.order ?? 999));
}

export function createDefaultMenu(): NavItem {
  return {
    id: `nav-${Date.now()}`,
    label: "새 메뉴",
    href: "/",
    order: 1,
    active: true,
  };
}

export async function fetchNavigationMenus() {
  if (!supabase) {
    return normalizeMenus(siteConfig.menus);
  }

  const { data, error } = await supabase
    .from("site_settings")
    .select("value")
    .eq("key", NAVIGATION_SETTINGS_KEY)
    .maybeSingle();

  if (error) {
    console.error("[navigation_menus]", error.message);
    return normalizeMenus(siteConfig.menus);
  }

  const menus = Array.isArray(data?.value) ? (data.value as NavItem[]) : siteConfig.menus;
  // 대분류/소분류 구조(뉴스>루머, 영화관>좌석 시야)는 코드 설정을 따른다.
  const structured = siteConfig.menus.map((configItem) => {
    const dbItem = menus.find((item) => item.href === configItem.href || item.id === configItem.id);
    return dbItem ? { ...dbItem, label: configItem.label, href: configItem.href, order: configItem.order, children: configItem.children } : configItem;
  });
  const extras = menus.filter(
    (item) => !siteConfig.menus.some((configItem) => configItem.href === item.href || configItem.id === item.id) && !["/seat-view-tool","/news/rumors","/reviews","/recommendations","/ott","/events","/news/ott","/news/movie","/news/drama","/guide/reviews","/guide/recommendations","/movies/easter-eggs","/goods"].includes(item.href) && !["루머","리뷰","추천","OTT","시사회 / 이벤트","영화","드라마","떡밥 / 이스터에그","굿즈","좌석 시야","영화 찾기"].includes(item.label),
  );
  return normalizeMenus([...structured, ...extras]);
}
