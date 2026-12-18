"use client";

import { useEffect, useMemo, useState } from "react";
import { movieCards as fallbackCards, type MovieCard } from "@/data/movies";
import { supabase } from "@/lib/supabase";
import { PosterImage } from "@/components/PosterImage";

const HANGUL = ["ㄱ","ㄴ","ㄷ","ㄹ","ㅁ","ㅂ","ㅅ","ㅇ","ㅈ","ㅊ","ㅋ","ㅌ","ㅍ","ㅎ"];
const ALPHA = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

function initialOf(title: string) {
  const ch = title.trim().charAt(0);
  const code = ch.charCodeAt(0);
  if (code >= 0xac00 && code <= 0xd7a3) {
    const idx = Math.floor((code - 0xac00) / 588);
    const map = ["ㄱ","ㄲ","ㄴ","ㄷ","ㄸ","ㄹ","ㅁ","ㅂ","ㅃ","ㅅ","ㅆ","ㅇ","ㅈ","ㅉ","ㅊ","ㅋ","ㅌ","ㅍ","ㅎ"];
    const base = map[idx];
    return { ㄱ:"ㄱ",ㄲ:"ㄱ",ㄴ:"ㄴ",ㄷ:"ㄷ",ㄸ:"ㄷ",ㄹ:"ㄹ",ㅁ:"ㅁ",ㅂ:"ㅂ",ㅃ:"ㅂ",ㅅ:"ㅅ",ㅆ:"ㅅ",ㅇ:"ㅇ",ㅈ:"ㅈ",ㅉ:"ㅈ",ㅊ:"ㅊ",ㅋ:"ㅋ",ㅌ:"ㅌ",ㅍ:"ㅍ",ㅎ:"ㅎ" }[base] ?? base;
  }
  return ch.toUpperCase();
}

export function MovieCards() {
  const [filter, setFilter] = useState<string>("전체");
  const [cards, setCards] = useState<MovieCard[]>(fallbackCards);
  useEffect(() => {
    supabase?.from("site_settings").select("value").eq("key", "movie_info_cards").maybeSingle()
      .then(({ data }) => {
        if (!Array.isArray(data?.value) || !data.value.length) return;
        // 관리자 저장본이 있어도 매일 갱신되는 관객수(fallback)와 빈 고정 정보는 코드 데이터로 채운다.
        const merged = (data.value as MovieCard[]).map((card) => {
          const base = fallbackCards.find((item) => item.title === card.title);
          if (!base) return card;
          return {
            ...base,
            ...Object.fromEntries(Object.entries(card).filter(([, value]) => value !== "" && value !== null && value !== undefined)),
            audience: base.audience ?? card.audience,
          } as MovieCard;
        });
        setCards(merged);
      });
  }, []);
  const sorted = useMemo(
    () => [...cards].filter((c) => c.title.trim()).sort((a, b) => a.title.localeCompare(b.title, "ko")),
    [cards],
  );
  const shown = filter === "전체" ? sorted : sorted.filter((m) => initialOf(m.title) === filter || (m.originalTitle && initialOf(m.originalTitle) === filter));

  return (
    <div>
      <div className="flex flex-wrap gap-1.5">
        {["전체", ...HANGUL, ...ALPHA].map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => setFilter(key)}
            className={`rounded-full border px-2.5 py-1 text-xs font-bold transition ${filter === key ? "border-[#c8402a] bg-[#c8402a] text-white" : "border-[#e3ded2] bg-[#fffdf8] text-[#6d675c] hover:border-[#c8402a]"}`}
          >
            {key}
          </button>
        ))}
      </div>
      <div className="mt-6 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
        {shown.map((movie) => (
          <article key={movie.title} className="overflow-hidden rounded-2xl border border-[#e3ded2] bg-[#fffdf8]">
            <PosterImage src={movie.poster} alt={`${movie.title} 포스터`} className="aspect-[2/3] w-full object-cover" placeholderClassName="flex aspect-[2/3] items-center justify-center bg-[#efece5] text-sm text-[#a79e8e]" placeholderText="이미지 준비중" />
            <div className="space-y-1 p-4">
              <h2 className="font-black text-[#262320]">{movie.title}</h2>
              {movie.originalTitle ? <p className="text-xs text-[#a79e8e]">{movie.originalTitle}</p> : null}
              {movie.releaseDate ? <p className="text-xs text-[#6d675c]">개봉 {movie.releaseDate}</p> : null}
              {movie.director ? <p className="text-xs text-[#6d675c]">감독 {movie.director}</p> : null}
              {movie.cast ? <p className="text-xs text-[#6d675c]">출연 {movie.cast}</p> : null}
              {movie.genre ? <p className="text-xs text-[#6d675c]">{movie.genre}</p> : null}
              {movie.note ? <p className="text-xs text-[#6d675c]">{movie.note}</p> : null}
              {movie.audience ? <p className="text-xs text-[#6d675c]">관객수 {movie.audience.toLocaleString("ko-KR")}명</p> : null}
              <p className="text-xs text-[#6d675c]">쿠키영상 {!movie.cookieScene ? "없음" : `${movie.cookieScene}개`}</p>
            </div>
          </article>
        ))}
      </div>
      {shown.length === 0 ? <p className="mt-6 text-sm text-[#6d675c]">해당 분류의 영화가 아직 없습니다.</p> : null}
    </div>
  );
}
