"use client";

import { useEffect, useState } from "react";

import { actorNames } from "@/data/actors";
import { supabase } from "@/lib/supabase";

export function AdminActorDictionary() {
  const [custom, setCustom] = useState<string[]>([]);
  const [input, setInput] = useState("");

  useEffect(() => {
    async function load() {
      const { data } = await supabase
        ?.from("site_settings")
        .select("value")
        .eq("key", "actor_dictionary")
        .maybeSingle() ?? { data: null };
      if (Array.isArray(data?.value)) setCustom(data.value as string[]);
    }
    void load();
  }, []);

  async function save(next: string[]) {
    setCustom(next);
    await supabase?.from("site_settings").upsert({ key: "actor_dictionary", value: next });
  }

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="배우 이름 추가" className="w-64 rounded border border-zinc-800 bg-black px-3 py-2 text-sm text-zinc-100" />
        <button type="button" onClick={() => { if (input.trim()) { void save([...custom, input.trim()]); setInput(""); } }} className="rounded bg-red-700 px-4 py-2 text-sm font-bold text-white">추가</button>
      </div>
      <p className="text-sm text-zinc-400">기본 사전 {actorNames.length}명 + 추가한 배우 {custom.length}명. 글쓰기에서 인물 버튼을 누르면 등록된 이름이 주황색으로 바뀝니다.</p>
      <div className="flex flex-wrap gap-2">
        {[...actorNames, ...custom].map((name) => (
          <span key={name} className="rounded-full border border-zinc-800 px-3 py-1 text-sm text-zinc-200">
            {name}
            {custom.includes(name) ? (
              <button type="button" onClick={() => void save(custom.filter((n) => n !== name))} className="ml-2 text-red-400">삭제</button>
            ) : null}
          </span>
        ))}
      </div>
    </div>
  );
}
