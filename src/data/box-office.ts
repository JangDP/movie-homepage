// 박스오피스·개봉 예정 데이터. 수치는 영화진흥위원회 통합전산망 보도 기준이며,
// 갱신할 때는 asOf와 항목만 바꾸면 홈 섹션에 그대로 반영됩니다.
export const boxOfficeAsOf = "2026-12-21 마감";

export type BoxOfficeEntry = {
  rank: number;
  title: string;
  dailyAudience: number;
  cumulativeAudience: number;
  poster?: string;
};

export const boxOfficeTop10: BoxOfficeEntry[] = [
  { rank: 1, title: "어벤져스: 둠스데이", dailyAudience: 184954, cumulativeAudience: 2963037, poster: "https://cdnweb01.wikitree.co.kr/webdata/editor/202608/18/img_20260818132011_6d44170d.jpg" },
  { rank: 2, title: "듄: 파트 3", dailyAudience: 53460, cumulativeAudience: 601236, poster: "https://img.etoday.co.kr/pto_db/2026/11/20261130135937_2426024_1200_1713.jpg" },
  { rank: 3, title: "극장판 짱구는 못말려: 기기괴괴! 나의 요괴 바캉스", dailyAudience: 4858, cumulativeAudience: 421192, poster: "https://ouhlwmtwgxewrktgrzkd.supabase.co/storage/v1/object/public/event-goods/covers/aa502a8a3b7c46035cd355f5d3e32778b8852f77828cae2472c5522293394a5c.webp" },
  { rank: 4, title: "폭설", dailyAudience: 3395, cumulativeAudience: 1378731, poster: "https://photo.newsen.com/news_photo/2026/10/27/202610271336436710_1.jpg" },
  { rank: 5, title: "헥스: 마녀왕국", dailyAudience: 2568, cumulativeAudience: 372020, poster: "https://cdn.m-i.kr/news/photo/202611/2014120_2014465_1038.jpg" },
  { rank: 6, title: "유 캔 씨 에브리씽", dailyAudience: 2461, cumulativeAudience: 75501, poster: "https://thumb.mt.co.kr/cdn-cgi/image/f=avif/21/2026/11/2026110614247243365_1.jpg" },
  { rank: 7, title: "신병 더 무비: 군병원에 귀신이 산다", dailyAudience: 1812, cumulativeAudience: 1812, poster: "https://akcdn.detik.net.id/visual/2026/12/03/new-recruit-haunted-military-hospital-foto-instagramcomstudiogenieofficial-1796272983079.jpeg?w=700&q=90" },
  { rank: 8, title: "임영웅ㅣ아임 히어로 더 스타디움 2", dailyAudience: 1540, cumulativeAudience: 149510 },
  { rank: 9, title: "극장판 치이카와: 인어 섬의 비밀", dailyAudience: 1479, cumulativeAudience: 3313314, poster: "https://cdnweb01.wikitree.co.kr/webdata/editor/202607/22/img_20260722105612_566e7613.webp" },
  { rank: 10, title: "아기상어 크리스마스 스페셜: 산타 선발 대회", dailyAudience: 1387, cumulativeAudience: 81689 },
];

export const presaleAsOf = "2026-12-22 오전 6시 30분";

export type PresaleEntry = {
  rank: number;
  title: string;
  audience: number;
  rate: number;
  poster?: string;
};

export const presaleTop: PresaleEntry[] = [
  { rank: 1, title: "어벤져스: 둠스데이", audience: 585021, rate: 59.8, poster: "https://cdnweb01.wikitree.co.kr/webdata/editor/202608/18/img_20260818132011_6d44170d.jpg" },
  { rank: 2, title: "듄: 파트 3", audience: 274591, rate: 28.0, poster: "https://img.etoday.co.kr/pto_db/2026/11/20261130135937_2426024_1200_1713.jpg" },
];

export type UpcomingRelease = {
  title: string;
  releaseDate: string; // YYYY-MM-DD
  note: string;
  poster?: string;
};

export const upcomingReleases: UpcomingRelease[] = [
  { title: "앵그리버드 3: 버드 아일랜드를 지켜라!", releaseDate: "2026-12-24", note: "12월 24일 개봉" },
  { title: "신병 더 무비: 군병원에 귀신이 산다", releaseDate: "2026-12-30", note: "연말 개봉", poster: "https://akcdn.detik.net.id/visual/2026/12/03/new-recruit-haunted-military-hospital-foto-instagramcomstudiogenieofficial-1796272983079.jpeg?w=700&q=90" },
  { title: "실연당한 사람들을 위한 일곱 시 조찬모임", releaseDate: "2026-12-30", note: "연말 개봉", poster: "https://contents-cdn.viewus.co.kr/image/2026/09/CP-2023-0086/image-ee8ba078-b7b2-4ade-9a96-34bbcb099fee.jpeg" },
  { title: "정가네", releaseDate: "2027-01-13", note: "2027년 1월 개봉", poster: "https://img.tenasia.co.kr/photo/202610/BF.45952862.1.jpg" },
];
