"use client";

import { useEffect, useState } from "react";
import { movieCards as fallback, type MovieCard } from "@/data/movies";
import { supabase } from "@/lib/supabase";

export const MOVIE_INFO_KEY = "movie_info_cards";

export function AdminMovieInfoManager() {
  const [cards, setCards] = useState<MovieCard[]>(fallback);
  const [message, setMessage] = useState("");
  const [pending, setPending] = useState(false);

  useEffect(() => {
    supabase?.from("site_settings").select("value").eq("key", MOVIE_INFO_KEY).maybeSingle()
      .then(({ data }) => { if (Array.isArray(data?.value) && data.value.length) setCards(data.value as MovieCard[]); });
  }, []);

  function update(index: number, patch: Partial<MovieCard>) {
    setCards((cur) => cur.map((c, i) => (i === index ? { ...c, ...patch } : c)));
  }

  async function save() {
    if (!supabase) return;
    setPending(true);
    const { error } = await supabase.from("site_settings").upsert({ key: MOVIE_INFO_KEY, value: cards });
    setPending(false);
    setMessage(error ? `저장 실패: ${error.message}` : "저장됐어요. 영화 메뉴에 바로 반영됩니다.");
  }

  const input = "w-full rounded border border-zinc-800 bg-black px-3 py-2 text-sm text-zinc-100 outline-none focus:border-red-700";

  return (
    <div className="grid gap-5">
      <section className="rounded-lg border border-zinc-800 bg-black/50 p-5">
        <h2 className="text-lg font-black text-white">영화 카드 관리</h2>
        <p className="mt-1 text-sm text-zinc-500">상단 메뉴 &quot;영화&quot; 페이지의 포스터 카드를 추가·수정합니다. ㄱ~ㅎ · A~Z 분류는 제목으로 자동 정리됩니다.</p>
        <div className="mt-5 grid gap-4">
          {cards.map((card, i) => (
            <article key={i} className="grid gap-3 rounded border border-zinc-800 bg-zinc-950 p-4 md:grid-cols-2">
              <input value={card.title} onChange={(e) => update(i, { title: e.target.value })} placeholder="영화 제목" className={input} />
              <input value={card.originalTitle ?? ""} onChange={(e) => update(i, { originalTitle: e.target.value })} placeholder="원제 (영문)" className={input} />
              <input value={card.poster ?? ""} onChange={(e) => update(i, { poster: e.target.value })} placeholder="포스터 이미지 URL" className={`${input} md:col-span-2`} />
              <input value={card.releaseDate ?? ""} onChange={(e) => update(i, { releaseDate: e.target.value })} placeholder="개봉일 예: 2026-12-16" className={input} />
              <input value={card.director ?? ""} onChange={(e) => update(i, { director: e.target.value })} placeholder="감독" className={input} />
              <input value={card.genre ?? ""} onChange={(e) => update(i, { genre: e.target.value })} placeholder="장르" className={input} />
              <input value={card.note ?? ""} onChange={(e) => update(i, { note: e.target.value })} placeholder="메모" className={input} />
              <select value={card.cookieScene ?? 0} onChange={(e) => update(i, { cookieScene: Number(e.target.value) })} className={input}>
                <option value={0}>쿠키영상 없음</option>
                <option value={1}>쿠키영상 1개</option>
                <option value={2}>쿠키영상 2개</option>
                <option value={3}>쿠키영상 3개</option>
                <option value={4}>쿠키영상 4개</option>
              </select>
              <input value={card.ott ?? ""} onChange={(e) => update(i, { ott: e.target.value || null })} placeholder="OTT 예: 넷플릭스 (비우면 미정)" className={input} />
              <button type="button" onClick={() => setCards((cur) => cur.filter((_, j) => j !== i))} className="rounded border border-red-900 px-3 py-2 text-sm font-bold text-red-300 md:col-span-2">이 카드 삭제</button>
            </article>
          ))}
        </div>
        <div className="mt-5 flex flex-wrap gap-3">
          <button type="button" onClick={() => setCards((cur) => [...cur, { title: "", cookieScene: 0, ott: null }])} className="rounded border border-zinc-700 px-4 py-2 text-sm font-bold text-zinc-200">+ 영화 추가</button>
          <button type="button" onClick={save} disabled={pending} className="rounded bg-red-700 px-4 py-2 text-sm font-bold text-white disabled:opacity-50">{pending ? "저장 중..." : "저장"}</button>
        </div>
        {message ? <p className="mt-3 text-sm font-bold text-zinc-300">{message}</p> : null}
      </section>
    </div>
  );
}
