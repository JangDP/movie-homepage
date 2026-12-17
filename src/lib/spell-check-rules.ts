import { supabase } from "@/lib/supabase";
import type { Database } from "@/types/database";

export type SpellCheckRuleRow = Database["public"]["Tables"]["spell_check_rules"]["Row"];
export type SpellCheckRuleType = SpellCheckRuleRow["type"];

// 자주 틀리는 맞춤법·띄어쓰기 기본 사전 (국립국어원 한글 맞춤법 기준)
const seedRules = ([

  { id: "seed-spelling-0", wrong_text: "됬", suggestion: "됐", message: "자주 틀리는 맞춤법 (국립국어원 기준)", type: "spelling", is_active: true, sort_order: 1000, created_at: null, updated_at: null },
  { id: "seed-spelling-1", wrong_text: "되요", suggestion: "돼요", message: "자주 틀리는 맞춤법 (국립국어원 기준)", type: "spelling", is_active: true, sort_order: 1001, created_at: null, updated_at: null },
  { id: "seed-spelling-2", wrong_text: "몇일", suggestion: "며칠", message: "자주 틀리는 맞춤법 (국립국어원 기준)", type: "spelling", is_active: true, sort_order: 1002, created_at: null, updated_at: null },
  { id: "seed-spelling-3", wrong_text: "할께", suggestion: "할게", message: "자주 틀리는 맞춤법 (국립국어원 기준)", type: "spelling", is_active: true, sort_order: 1003, created_at: null, updated_at: null },
  { id: "seed-spelling-4", wrong_text: "설레임", suggestion: "설렘", message: "자주 틀리는 맞춤법 (국립국어원 기준)", type: "spelling", is_active: true, sort_order: 1004, created_at: null, updated_at: null },
  { id: "seed-spelling-5", wrong_text: "바램", suggestion: "바람", message: "자주 틀리는 맞춤법 (국립국어원 기준)", type: "spelling", is_active: true, sort_order: 1005, created_at: null, updated_at: null },
  { id: "seed-spelling-6", wrong_text: "금새", suggestion: "금세", message: "자주 틀리는 맞춤법 (국립국어원 기준)", type: "spelling", is_active: true, sort_order: 1006, created_at: null, updated_at: null },
  { id: "seed-spelling-7", wrong_text: "어떻해", suggestion: "어떡해", message: "자주 틀리는 맞춤법 (국립국어원 기준)", type: "spelling", is_active: true, sort_order: 1007, created_at: null, updated_at: null },
  { id: "seed-spelling-8", wrong_text: "왠일", suggestion: "웬일", message: "자주 틀리는 맞춤법 (국립국어원 기준)", type: "spelling", is_active: true, sort_order: 1008, created_at: null, updated_at: null },
  { id: "seed-spelling-9", wrong_text: "역활", suggestion: "역할", message: "자주 틀리는 맞춤법 (국립국어원 기준)", type: "spelling", is_active: true, sort_order: 1009, created_at: null, updated_at: null },
  { id: "seed-spelling-10", wrong_text: "희안하다", suggestion: "희한하다", message: "자주 틀리는 맞춤법 (국립국어원 기준)", type: "spelling", is_active: true, sort_order: 1010, created_at: null, updated_at: null },
  { id: "seed-spelling-11", wrong_text: "어의없다", suggestion: "어이없다", message: "자주 틀리는 맞춤법 (국립국어원 기준)", type: "spelling", is_active: true, sort_order: 1011, created_at: null, updated_at: null },
  { id: "seed-spelling-12", wrong_text: "일일히", suggestion: "일일이", message: "자주 틀리는 맞춤법 (국립국어원 기준)", type: "spelling", is_active: true, sort_order: 1012, created_at: null, updated_at: null },
  { id: "seed-spelling-13", wrong_text: "곰곰히", suggestion: "곰곰이", message: "자주 틀리는 맞춤법 (국립국어원 기준)", type: "spelling", is_active: true, sort_order: 1013, created_at: null, updated_at: null },
  { id: "seed-spelling-14", wrong_text: "깨끗히", suggestion: "깨끗이", message: "자주 틀리는 맞춤법 (국립국어원 기준)", type: "spelling", is_active: true, sort_order: 1014, created_at: null, updated_at: null },
  { id: "seed-spelling-15", wrong_text: "오랫만에", suggestion: "오랜만에", message: "자주 틀리는 맞춤법 (국립국어원 기준)", type: "spelling", is_active: true, sort_order: 1015, created_at: null, updated_at: null },
  { id: "seed-spelling-16", wrong_text: "구지", suggestion: "굳이", message: "자주 틀리는 맞춤법 (국립국어원 기준)", type: "spelling", is_active: true, sort_order: 1016, created_at: null, updated_at: null },
  { id: "seed-spelling-17", wrong_text: "삼가해", suggestion: "삼가", message: "자주 틀리는 맞춤법 (국립국어원 기준)", type: "spelling", is_active: true, sort_order: 1017, created_at: null, updated_at: null },
  { id: "seed-spelling-18", wrong_text: "치루다", suggestion: "치르다", message: "자주 틀리는 맞춤법 (국립국어원 기준)", type: "spelling", is_active: true, sort_order: 1018, created_at: null, updated_at: null },
  { id: "seed-spelling-19", wrong_text: "가르키다", suggestion: "가리키다", message: "자주 틀리는 맞춤법 (국립국어원 기준)", type: "spelling", is_active: true, sort_order: 1019, created_at: null, updated_at: null },
  { id: "seed-spelling-20", wrong_text: "메꾸다", suggestion: "메우다", message: "자주 틀리는 맞춤법 (국립국어원 기준)", type: "spelling", is_active: true, sort_order: 1020, created_at: null, updated_at: null },
  { id: "seed-spelling-21", wrong_text: "뵈요", suggestion: "봬요", message: "자주 틀리는 맞춤법 (국립국어원 기준)", type: "spelling", is_active: true, sort_order: 1021, created_at: null, updated_at: null },
  { id: "seed-spelling-22", wrong_text: "거에요", suggestion: "거예요", message: "자주 틀리는 맞춤법 (국립국어원 기준)", type: "spelling", is_active: true, sort_order: 1022, created_at: null, updated_at: null },
  { id: "seed-spacing-0", wrong_text: "할수", suggestion: "할 수", message: "자주 틀리는 띄어쓰기 (국립국어원 기준)", type: "spacing", is_active: true, sort_order: 2000, created_at: null, updated_at: null },
  { id: "seed-spacing-1", wrong_text: "갈거예요", suggestion: "갈 거예요", message: "자주 틀리는 띄어쓰기 (국립국어원 기준)", type: "spacing", is_active: true, sort_order: 2001, created_at: null, updated_at: null },
  { id: "seed-spacing-2", wrong_text: "아는것", suggestion: "아는 것", message: "자주 틀리는 띄어쓰기 (국립국어원 기준)", type: "spacing", is_active: true, sort_order: 2002, created_at: null, updated_at: null },
  { id: "seed-spacing-3", wrong_text: "먹을만큼", suggestion: "먹을 만큼", message: "자주 틀리는 띄어쓰기 (국립국어원 기준)", type: "spacing", is_active: true, sort_order: 2003, created_at: null, updated_at: null },
  { id: "seed-spacing-4", wrong_text: "아는대로", suggestion: "아는 대로", message: "자주 틀리는 띄어쓰기 (국립국어원 기준)", type: "spacing", is_active: true, sort_order: 2004, created_at: null, updated_at: null },
  { id: "seed-spacing-5", wrong_text: "그럴뿐", suggestion: "그럴 뿐", message: "자주 틀리는 띄어쓰기 (국립국어원 기준)", type: "spacing", is_active: true, sort_order: 2005, created_at: null, updated_at: null },
  { id: "seed-spacing-6", wrong_text: "만난지", suggestion: "만난 지", message: "자주 틀리는 띄어쓰기 (국립국어원 기준)", type: "spacing", is_active: true, sort_order: 2006, created_at: null, updated_at: null },
  { id: "seed-spacing-7", wrong_text: "온지", suggestion: "온 지", message: "자주 틀리는 띄어쓰기 (국립국어원 기준)", type: "spacing", is_active: true, sort_order: 2007, created_at: null, updated_at: null },
  { id: "seed-spacing-8", wrong_text: "떠난지가", suggestion: "떠난 지가", message: "자주 틀리는 띄어쓰기 (국립국어원 기준)", type: "spacing", is_active: true, sort_order: 2008, created_at: null, updated_at: null },
  { id: "seed-spacing-9", wrong_text: "한개", suggestion: "한 개", message: "자주 틀리는 띄어쓰기 (국립국어원 기준)", type: "spacing", is_active: true, sort_order: 2009, created_at: null, updated_at: null },
  { id: "seed-spacing-10", wrong_text: "두명", suggestion: "두 명", message: "자주 틀리는 띄어쓰기 (국립국어원 기준)", type: "spacing", is_active: true, sort_order: 2010, created_at: null, updated_at: null },
  { id: "seed-spacing-11", wrong_text: "첫번째", suggestion: "첫 번째", message: "자주 틀리는 띄어쓰기 (국립국어원 기준)", type: "spacing", is_active: true, sort_order: 2011, created_at: null, updated_at: null },
  { id: "seed-spacing-12", wrong_text: "그때문에", suggestion: "그 때문에", message: "자주 틀리는 띄어쓰기 (국립국어원 기준)", type: "spacing", is_active: true, sort_order: 2012, created_at: null, updated_at: null },
  { id: "seed-spacing-13", wrong_text: "뿐만아니라", suggestion: "뿐만 아니라", message: "자주 틀리는 띄어쓰기 (국립국어원 기준)", type: "spacing", is_active: true, sort_order: 2013, created_at: null, updated_at: null },
  { id: "seed-spacing-14", wrong_text: "할때", suggestion: "할 때", message: "자주 틀리는 띄어쓰기 (국립국어원 기준)", type: "spacing", is_active: true, sort_order: 2014, created_at: null, updated_at: null },
  { id: "seed-spacing-15", wrong_text: "볼때", suggestion: "볼 때", message: "자주 틀리는 띄어쓰기 (국립국어원 기준)", type: "spacing", is_active: true, sort_order: 2015, created_at: null, updated_at: null },
  { id: "seed-spacing-16", wrong_text: "갈때", suggestion: "갈 때", message: "자주 틀리는 띄어쓰기 (국립국어원 기준)", type: "spacing", is_active: true, sort_order: 2016, created_at: null, updated_at: null },
  { id: "seed-spacing-17", wrong_text: "올때", suggestion: "올 때", message: "자주 틀리는 띄어쓰기 (국립국어원 기준)", type: "spacing", is_active: true, sort_order: 2017, created_at: null, updated_at: null },,
  { id: "seed-extra-0", wrong_text: "설겆이", suggestion: "설거지", message: "커뮤니티에서 자주 틀리는 표기", type: "spelling", is_active: true, sort_order: 3000, created_at: null, updated_at: null },
  { id: "seed-extra-1", wrong_text: "웬지", suggestion: "왠지", message: "커뮤니티에서 자주 틀리는 표기", type: "spelling", is_active: true, sort_order: 3001, created_at: null, updated_at: null },
  { id: "seed-extra-2", wrong_text: "합격율", suggestion: "합격률", message: "커뮤니티에서 자주 틀리는 표기", type: "spelling", is_active: true, sort_order: 3002, created_at: null, updated_at: null },
  { id: "seed-extra-3", wrong_text: "오랫만", suggestion: "오랜만", message: "커뮤니티에서 자주 틀리는 표기", type: "spelling", is_active: true, sort_order: 3003, created_at: null, updated_at: null },
  { id: "seed-extra-4", wrong_text: "돼고", suggestion: "되고", message: "커뮤니티에서 자주 틀리는 표기", type: "spelling", is_active: true, sort_order: 3004, created_at: null, updated_at: null },
  { id: "seed-extra-5", wrong_text: "안되요", suggestion: "안 돼요", message: "커뮤니티에서 자주 틀리는 표기", type: "spelling", is_active: true, sort_order: 3005, created_at: null, updated_at: null },
  { id: "seed-extra-6", wrong_text: "않돼", suggestion: "안 돼", message: "커뮤니티에서 자주 틀리는 표기", type: "spelling", is_active: true, sort_order: 3006, created_at: null, updated_at: null },
  { id: "seed-extra-7", wrong_text: "하지안아", suggestion: "하지 않아", message: "커뮤니티에서 자주 틀리는 표기", type: "spelling", is_active: true, sort_order: 3007, created_at: null, updated_at: null },
  { id: "seed-extra-8", wrong_text: "이예요", suggestion: "이에요", message: "커뮤니티에서 자주 틀리는 표기", type: "spelling", is_active: true, sort_order: 3008, created_at: null, updated_at: null },
  { id: "seed-extra-9", wrong_text: "아니예요", suggestion: "아니에요", message: "커뮤니티에서 자주 틀리는 표기", type: "spelling", is_active: true, sort_order: 3009, created_at: null, updated_at: null },
  { id: "seed-extra-10", wrong_text: "할수있다", suggestion: "할 수 있다", message: "커뮤니티에서 자주 틀리는 표기", type: "spacing", is_active: true, sort_order: 3010, created_at: null, updated_at: null },
  { id: "seed-extra-11", wrong_text: "하는것", suggestion: "하는 것", message: "커뮤니티에서 자주 틀리는 표기", type: "spacing", is_active: true, sort_order: 3011, created_at: null, updated_at: null },
  { id: "seed-extra-12", wrong_text: "먹을만하다", suggestion: "먹을 만하다", message: "커뮤니티에서 자주 틀리는 표기", type: "spacing", is_active: true, sort_order: 3012, created_at: null, updated_at: null },
  { id: "seed-extra-13", wrong_text: "하고있다", suggestion: "하고 있다", message: "커뮤니티에서 자주 틀리는 표기", type: "spacing", is_active: true, sort_order: 3013, created_at: null, updated_at: null },
  { id: "seed-extra-14", wrong_text: "하지않다", suggestion: "하지 않다", message: "커뮤니티에서 자주 틀리는 표기", type: "spacing", is_active: true, sort_order: 3014, created_at: null, updated_at: null },
  { id: "seed-extra-15", wrong_text: "다음주", suggestion: "다음 주", message: "커뮤니티에서 자주 틀리는 표기", type: "spacing", is_active: true, sort_order: 3015, created_at: null, updated_at: null },
  { id: "seed-extra-16", wrong_text: "몇개", suggestion: "몇 개", message: "커뮤니티에서 자주 틀리는 표기", type: "spacing", is_active: true, sort_order: 3016, created_at: null, updated_at: null },
  { id: "seed-extra-17", wrong_text: "볼만한", suggestion: "볼 만한", message: "커뮤니티에서 자주 틀리는 표기", type: "spacing", is_active: true, sort_order: 3017, created_at: null, updated_at: null },
  { id: "seed-extra-18", wrong_text: "갈만한", suggestion: "갈 만한", message: "커뮤니티에서 자주 틀리는 표기", type: "spacing", is_active: true, sort_order: 3018, created_at: null, updated_at: null },
  { id: "seed-extra-19", wrong_text: "할만한", suggestion: "할 만한", message: "커뮤니티에서 자주 틀리는 표기", type: "spacing", is_active: true, sort_order: 3019, created_at: null, updated_at: null }
] as unknown as SpellCheckRuleRow[]);

export async function fetchSpellCheckRules(options?: { activeOnly?: boolean }) {
  const seeds = options?.activeOnly ? seedRules.filter((r) => r.is_active) : seedRules;
  if (!supabase) return seeds;
  let query = supabase.from("spell_check_rules").select("*").order("sort_order", { ascending: true }).order("wrong_text", { ascending: true });
  if (options?.activeOnly) query = query.eq("is_active", true);
  const { data, error } = await query;
  if (error) { console.error("[spell-check-rules]", error.message); return seeds; }
  const db = data ?? [];
  const seen = new Set(db.map((r) => r.wrong_text));
  return [...db, ...seeds.filter((r) => !seen.has(r.wrong_text))];
}
