import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "영화관 좌석 시야",
  description: "상영관 좌석을 클릭하면 그 자리에서 스크린이 어떻게 보이는지 확인하는 3D 좌석 시야 시뮬레이션입니다.",
};

function AdSlot({ label, className = "" }: { label: string; className?: string }) {
  return (
    <div
      aria-label={label}
      className={`flex items-center justify-center rounded-xl border border-dashed border-black/20 bg-black/[0.03] text-xs font-bold tracking-wide opacity-50 ${className}`}
    >
      {label}
    </div>
  );
}

export default function SeatViewPage() {
  return (
    <main className="mx-auto w-full max-w-[1400px] px-4 py-8">
      <h1 className="text-2xl font-black">영화관 좌석 시야</h1>
      <p className="mt-2 text-sm leading-6 opacity-70">
        상영관과 좌석을 고르면 그 자리에 앉았을 때 스크린이 어떻게 보이는지 보여줍니다. 공개 자료 기반 추정 모델입니다.
      </p>

      <AdSlot label="광고 영역 (상단 배너)" className="mt-6 h-24 w-full" />

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_300px]">
        <iframe
          src="/seat-view/index.html"
          title="영화관 좌석 시야 시뮬레이션"
          className="h-[1150px] w-full rounded-xl border border-black/10"
          allowFullScreen
        />
        <aside className="grid content-start gap-6">
          <AdSlot label="광고 영역 (사이드 300×250)" className="h-[250px] w-full" />
          <AdSlot label="광고 영역 (사이드 300×600)" className="hidden h-[600px] w-full lg:flex" />
        </aside>
      </div>

      <AdSlot label="광고 영역 (하단 배너)" className="mt-6 h-24 w-full" />
    </main>
  );
}
