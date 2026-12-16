import type { Metadata } from "next";
import { AdminShell } from "@/components/AdminShell";
import { AdminMovieInfoManager } from "@/components/AdminMovieInfoManager";

export const metadata: Metadata = { title: "영화 카드 관리", robots: { index: false, follow: false } };

export default function AdminMoviesPage() {
  return (
    <AdminShell title="영화 카드" description="상단 메뉴 영화 페이지의 포스터 카드를 관리합니다.">
      <AdminMovieInfoManager />
    </AdminShell>
  );
}
