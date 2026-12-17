import type { Metadata } from "next";

import { AdminActorDictionary } from "@/components/AdminActorDictionary";
import { AdminShell } from "@/components/AdminShell";

export const metadata: Metadata = {
  title: "배우 사전 관리",
  robots: { index: false, follow: false },
};

export default function AdminActorsPage() {
  return (
    <AdminShell title="배우 사전" description="글쓰기 인물 버튼으로 자동 색칠할 배우 이름을 관리합니다.">
      <AdminActorDictionary />
    </AdminShell>
  );
}
