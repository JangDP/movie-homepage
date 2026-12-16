import type { Metadata } from "next";
import { MovieCards } from "@/components/MovieCards";

export const metadata: Metadata = {
  title: "영화 - 쿠키영상·OTT 정보",
  description: "영화별 쿠키영상 유/무와 OTT 제공 정보를 ㄱ~ㅎ, A~Z 순으로 정리합니다.",
};

export default function MoviesPage() {
  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-black text-[#262320]">영화</h1>
      <p className="mt-2 text-sm text-[#6d675c]">쿠키영상 유/무, OTT 정보를 ㄱ~ㅎ · A~Z 순으로 정리합니다.</p>
      <div className="mt-6">
        <MovieCards />
      </div>
    </main>
  );
}
