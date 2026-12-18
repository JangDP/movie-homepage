import { upcomingReleases } from "@/data/box-office";

function ddayLabel(releaseDate: string) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const release = new Date(`${releaseDate}T00:00:00`);
  const diff = Math.round((release.getTime() - today.getTime()) / 86400000);
  if (diff === 0) return "오늘 개봉";
  if (diff > 0) return `D-${diff}`;
  return "개봉";
}

export function UpcomingReleases() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {upcomingReleases.map((release) => (
        <article
          key={`${release.title}-${release.releaseDate}`}
          className="overflow-hidden rounded-2xl border border-[#e3ded2] bg-[#fffdf8] shadow-sm shadow-[#262320]/5 transition hover:-translate-y-0.5 hover:border-[#c8402a]/60"
        >
          {release.poster ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={release.poster} alt={`${release.title} 포스터`} className="aspect-[2/3] w-full object-cover" loading="lazy" referrerPolicy="no-referrer" />
          ) : (<div className="flex aspect-[2/3] w-full items-center justify-center bg-[#efece5] text-sm text-[#a79e8e]">이미지 준비중</div>)}
          <div className="p-5">
          <span className="inline-flex rounded-full bg-[#fdf0ec] px-2.5 py-1 text-xs font-black text-[#c8402a]">
            {ddayLabel(release.releaseDate)}
          </span>
          <h3 className="mt-3 text-base font-black leading-snug text-[#262320]">{release.title}</h3>
          <p className="mt-2 text-sm text-[#6d675c]">
            {release.releaseDate} · {release.note}
          </p>
          </div>
        </article>
      ))}
    </div>
  );
}
