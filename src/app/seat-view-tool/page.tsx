import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "영화관 좌석 시야 | 시네마틱 유니버스",
  description: "상영관 좌석을 클릭하면 그 자리에서 스크린이 어떻게 보이는지 확인하는 3D 좌석 시야 시뮬레이션입니다.",
};

export default function SeatViewPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8">
      <h1 className="text-2xl font-black">영화관 좌석 시야</h1>
      <p className="mt-2 text-sm leading-6 opacity-70">
        상영관과 좌석을 고르면 그 자리에 앉았을 때 스크린이 어떻게 보이는지 보여줍니다. 공개 자료 기반 추정 모델입니다.
      </p>
      <iframe
        src="/seat-view/index.html"
        title="영화관 좌석 시야 시뮬레이션"
        className="mt-6 h-[900px] w-full rounded-xl border border-black/10"
      />
    </main>
  );
}
