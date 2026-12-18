import { boxOfficeAsOf, boxOfficeTop10, presaleAsOf, presaleTop } from "@/data/box-office";

function formatNumber(value: number) {
  return value.toLocaleString("ko-KR");
}

export function BoxOfficeSection() {
  const maxDaily = Math.max(...boxOfficeTop10.map((entry) => entry.dailyAudience), 1);
  const maxPresale = Math.max(...presaleTop.map((entry) => entry.audience), 1);

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="rounded-2xl border border-[#e3ded2] bg-[#fffdf8] p-6 shadow-sm shadow-[#262320]/5">
        <div className="mb-5 flex items-end justify-between gap-3">
          <h3 className="text-lg font-black text-[#262320]">
            박스오피스 <span className="text-[#c8402a]">TOP</span>
          </h3>
          <span className="text-xs text-[#a79e8e]">{boxOfficeAsOf} · 영화진흥위원회</span>
        </div>
        <ol className="space-y-5">
          {boxOfficeTop10.map((entry) => (
            <li key={entry.rank} className="flex gap-3">
              {entry.poster ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={entry.poster} alt={`${entry.title} 포스터`} className="h-16 w-11 shrink-0 rounded-md object-cover" loading="lazy" referrerPolicy="no-referrer" />
              ) : (<div className="flex h-16 w-11 shrink-0 items-center justify-center rounded-md bg-[#efece5] px-1 text-center text-[10px] leading-tight text-[#a79e8e]">이미지 준비중</div>)}
              <div className="min-w-0 flex-1">
              <div className="flex items-baseline justify-between gap-3 text-sm">
                <span className="font-bold text-[#262320]">
                  <span className="mr-2 text-[#c8402a]">{entry.rank}</span>
                  {entry.title}
                </span>
                <span className="shrink-0 text-xs text-[#6d675c]">
                  {formatNumber(entry.dailyAudience)}명 · 누적 {formatNumber(entry.cumulativeAudience)}명
                </span>
              </div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-[#efece5]">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#c8402a] to-[#e0573f]"
                  style={{ width: `${Math.round((entry.dailyAudience / maxDaily) * 100)}%` }}
                />
              </div>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div className="rounded-2xl border border-[#e3ded2] bg-[#fffdf8] p-6 shadow-sm shadow-[#262320]/5">
        <div className="mb-5 flex items-end justify-between gap-3">
          <h3 className="text-lg font-black text-[#262320]">
            사전 예매 <span className="text-[#c8402a]">TOP</span>
          </h3>
          <span className="text-xs text-[#a79e8e]">{presaleAsOf} · 통합전산망</span>
        </div>
        <ol className="space-y-5">
          {presaleTop.map((entry) => (
            <li key={entry.rank} className="flex gap-3">
              {entry.poster ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={entry.poster} alt={`${entry.title} 포스터`} className="h-16 w-11 shrink-0 rounded-md object-cover" loading="lazy" referrerPolicy="no-referrer" />
              ) : (<div className="flex h-16 w-11 shrink-0 items-center justify-center rounded-md bg-[#efece5] px-1 text-center text-[10px] leading-tight text-[#a79e8e]">이미지 준비중</div>)}
              <div className="min-w-0 flex-1">
              <div className="flex items-baseline justify-between gap-3 text-sm">
                <span className="font-bold text-[#262320]">
                  <span className="mr-2 text-[#c8402a]">{entry.rank}</span>
                  {entry.title}
                </span>
                <span className="shrink-0 text-xs text-[#6d675c]">
                  {formatNumber(entry.audience)}명 · {entry.rate.toFixed(1)}%
                </span>
              </div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-[#efece5]">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#b07d2b] to-[#d3a24f]"
                  style={{ width: `${Math.round((entry.audience / maxPresale) * 100)}%` }}
                />
              </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
