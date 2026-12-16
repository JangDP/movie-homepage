"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";

export function SearchBox({ large = false, defaultValue = "" }: { large?: boolean; defaultValue?: string }) {
  const router = useRouter();
  const [value, setValue] = useState(defaultValue);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [open, setOpen] = useState(false);
  const [focused, setFocused] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const [overflowing, setOverflowing] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(async () => {
      try {
        const res = await fetch(`/api/search-suggest?q=${encodeURIComponent(value.trim())}`);
        const data = (await res.json()) as { suggestions?: string[] };
        setSuggestions(data.suggestions ?? []);
      } catch {
        setSuggestions([]);
      }
    }, 200);
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, [value]);

  useEffect(() => {
    const el = inputRef.current;
    if (!el) return;
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.font = window.getComputedStyle(el).font;
    setOverflowing(ctx.measureText(value).width > el.clientWidth - 28);
  }, [value, focused]);

  function go(term: string) {
    setOpen(false);
    router.push(`/search?q=${encodeURIComponent(term)}`);
  }

  return (
    <form
      className="relative flex items-center gap-1"
      onSubmit={(event) => {
        event.preventDefault();
        go(value.trim());
      }}
    >
      <span className={large ? "relative flex-1" : "relative"}>
      <input
        ref={inputRef}
        type="search"
        name="q"
        value={value}
        onChange={(event) => {
          setValue(event.target.value);
          setOpen(true);
        }}
        onFocus={() => { setOpen(true); setFocused(true); }}
        onBlur={() => { setFocused(false); window.setTimeout(() => setOpen(false), 150); }}
        placeholder={large ? "영화 제목, 장르, 키워드, 작성자를 검색하세요" : "글 검색"}
        aria-label="글 검색"
        autoComplete="off"
        className={
          large
            ? "min-h-12 w-full rounded border border-[#d8d0bf] bg-[#fffdf8] px-4 text-sm text-[#262320] outline-none transition placeholder:text-[#a79e8e] focus:border-red-700"
            : "h-9 w-32 rounded border border-[#d8d0bf] bg-[#fffdf8] px-3 text-sm text-[#262320] outline-none transition placeholder:text-[#a79e8e] focus:w-44 focus:border-[#c8402a]"
        }
      />
      {!focused && overflowing && value ? (
        <span aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded bg-[#fffdf8] px-3">
          <span className="search-marquee flex h-full items-center whitespace-nowrap text-sm text-[#262320]">
            {value}&nbsp;&nbsp;&nbsp;{value}
          </span>
        </span>
      ) : null}
      </span>
      <button
        type="submit"
        className={
          large
            ? "min-h-12 rounded bg-red-700 px-6 text-sm font-bold text-white transition hover:bg-red-600"
            : "h-9 rounded border border-[#d8d0bf] px-3 text-sm font-bold text-[#3d3831] transition hover:border-[#c8402a] hover:text-[#c8402a]"
        }
      >
        검색
      </button>
      {open && suggestions.length ? (
        <ul className="absolute left-0 top-full z-50 mt-2 w-72 overflow-hidden rounded-xl border border-[#e3ded2] bg-[#fffdf8] py-1 shadow-lg">
          <li className="px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-[#a79e8e]">
            {value.trim() ? "추천 검색어" : "인기 검색어"}
          </li>
          {suggestions.map((term) => (
            <li key={term}>
              <button
                type="button"
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => go(term)}
                className="block w-full truncate px-3 py-2 text-left text-sm font-semibold text-[#3d3831] hover:bg-[#f2eee5] hover:text-[#c8402a]"
              >
                {term}
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </form>
  );
}
