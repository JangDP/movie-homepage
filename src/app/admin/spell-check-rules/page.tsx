import type { Metadata } from "next";

import { AdminShell } from "@/components/AdminShell";
import { AdminSpellCheckRulesManager } from "@/components/AdminSpellCheckRulesManager";

export const metadata: Metadata = {
  title: "맞춤법 사전 관리",
  robots: { index: false, follow: false },
};

export default async function AdminSpellCheckRulesPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string }>;
}) {
  const { type } = await searchParams;
  const filterType = type === "spacing" ? "spacing" : type === "spelling" ? "spelling" : undefined;
  const title = filterType === "spacing" ? "띄어쓰기 사전" : filterType === "spelling" ? "맞춤법 사전" : "맞춤법 사전";
  return (
    <AdminShell
      title={title}
      description="글쓰기 맞춤법 검사에 사용할 사이트 전용 표현 사전을 관리합니다."
    >
      <AdminSpellCheckRulesManager filterType={filterType} />
    </AdminShell>
  );
}
