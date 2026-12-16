"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { siteConfig } from "@/data/site-config";
import { fetchAppearanceSettings, readAppearanceFromBrowser } from "@/lib/appearance";
import { fetchNavigationMenus, normalizeMenus } from "@/lib/navigation";
import type { NavItem } from "@/types/site";
import type { SiteAppearance } from "@/types/site";

export function Header() {
  const pathname = usePathname();
  const isAdminMode = pathname.startsWith("/admin");
  const [open, setOpen] = useState(false);
  const [menus, setMenus] = useState<NavItem[]>(() => normalizeMenus(siteConfig.menus));
  const [appearance, setAppearance] = useState<SiteAppearance>(() => readAppearanceFromBrowser());

  useEffect(() => {
    let mounted = true;

    fetchNavigationMenus().then((items) => {
      if (mounted) {
        setMenus(items);
      }
    });
    fetchAppearanceSettings().then((value) => {
      if (mounted) {
        setAppearance(value);
      }
    });

    function handleStorage(event: StorageEvent) {
      if (event.key !== "cinescope-navigation-menus" || !event.newValue) {
        return;
      }

      try {
        setMenus(normalizeMenus(JSON.parse(event.newValue) as NavItem[]));
      } catch {
        setMenus(normalizeMenus(siteConfig.menus));
      }
    }

    function handleAppearanceStorage(event: StorageEvent) {
      if (event.key !== "cinescope-appearance-settings" || !event.newValue) {
        return;
      }

      setAppearance(readAppearanceFromBrowser());
    }

    window.addEventListener("storage", handleStorage);
    window.addEventListener("storage", handleAppearanceStorage);

    return () => {
      mounted = false;
      window.removeEventListener("storage", handleStorage);
      window.removeEventListener("storage", handleAppearanceStorage);
    };
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[#e3ded2] bg-[#fffdf8]/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
        <Link href={isAdminMode ? "/admin" : "/"} className="flex items-center gap-2">
          <span className="flex size-8 items-center justify-center rounded bg-[#c8402a] text-sm font-black text-white">
            C
          </span>
          <span className="text-lg font-black text-[#262320]">{appearance.logoText}</span>
        </Link>
        {isAdminMode ? (
          <Link
            href="/admin"
            className="rounded border border-[#e8c9c2] bg-[#fdf0ec] px-2.5 py-1 text-xs font-black text-[#c8402a] transition hover:border-red-600 hover:bg-[#c8402a] hover:text-white"
          >
            에디터 모드
          </Link>
        ) : null}
        </div>
        <nav className="hidden items-center gap-1 lg:flex" aria-label="상단 메뉴">
          {menus.map((item) => {
            const active = pathname === item.href || (item.children ?? []).some((child) => pathname === child.href);

            return (
              <div key={`${item.href}-${item.label}`} className="group relative">
                <Link
                  href={item.href}
                  className={`inline-flex items-center gap-1 rounded px-3 py-2 text-sm font-semibold transition ${
                    active ? "bg-[#c8402a] text-white" : "text-[#3d3831] hover:bg-[#f2eee5] hover:text-[#c8402a]"
                  }`}
                >
                  {item.label}
                  {item.children?.length ? <span aria-hidden="true" className="text-[10px]">▾</span> : null}
                </Link>
                {item.children?.length ? (
                  <div className="invisible absolute left-0 top-full z-50 min-w-40 pt-2 opacity-0 transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                    <div className="rounded-xl border border-[#e3ded2] bg-[#fffdf8] p-2 shadow-lg">
                      {item.children.map((child) => (
                        <Link
                          key={`${child.href}-${child.label}`}
                          href={child.href}
                          className={`block rounded-lg px-3 py-2 text-sm font-semibold transition ${
                            pathname === child.href ? "bg-[#c8402a] text-white" : "text-[#3d3831] hover:bg-[#f2eee5] hover:text-[#c8402a]"
                          }`}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : null}
              </div>
            );
          })}
        </nav>
        <div className="flex items-center gap-2">
          <form action="/search" className="hidden items-center gap-1 sm:flex">
            <input
              type="search"
              name="q"
              placeholder="글 검색"
              aria-label="글 검색"
              className="h-9 w-32 rounded border border-[#d8d0bf] bg-[#fffdf8] px-3 text-sm text-[#262320] outline-none transition placeholder:text-[#a79e8e] focus:w-44 focus:border-[#c8402a]"
            />
            <button
              type="submit"
              className="h-9 rounded border border-[#d8d0bf] px-3 text-sm font-bold text-[#3d3831] transition hover:border-[#c8402a] hover:text-[#c8402a]"
            >
              검색
            </button>
          </form>
          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded border border-zinc-700 text-[#3d3831] lg:hidden"
            aria-label="메뉴 열기"
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            <span className="text-xl leading-none">{open ? "×" : "☰"}</span>
          </button>
        </div>
      </div>
      {open ? (
        <nav className="border-t border-[#e3ded2] bg-[#fffdf8] px-4 py-4 lg:hidden">
          <div className="mx-auto grid max-w-7xl gap-2">
            {[...menus, { label: "검색", href: "/search" }].map((item) => (
              <div key={`${item.href}-${item.label}`} className="grid gap-1">
                <Link
                  href={item.href}
                  className="rounded px-3 py-3 text-sm font-bold text-[#3d3831] hover:bg-[#f2eee5]"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
                {(item.children ?? []).map((child) => (
                  <Link
                    key={`${child.href}-${child.label}`}
                    href={child.href}
                    className="rounded px-6 py-2 text-sm font-semibold text-[#6d675c] hover:bg-[#f2eee5]"
                    onClick={() => setOpen(false)}
                  >
                    └ {child.label}
                  </Link>
                ))}
              </div>
            ))}
          </div>
        </nav>
      ) : null}
    </header>
  );
}
