// 박스오피스·개봉 예정 데이터. 수치는 영화진흥위원회 통합전산망 보도 기준이며,
// 갱신할 때는 asOf와 항목만 바꾸면 홈 섹션에 그대로 반영됩니다.
export const boxOfficeAsOf = "2026-12-27 마감";

export type BoxOfficeEntry = {
  rank: number;
  title: string;
  dailyAudience: number;
  cumulativeAudience: number;
  poster?: string;
};

export const boxOfficeTop10: BoxOfficeEntry[] = [
  { rank: 1, title: "어벤져스: 둠스데이", dailyAudience: 226787, cumulativeAudience: 4587789, poster: "https://cdnweb01.wikitree.co.kr/webdata/editor/202608/18/img_20260818132011_6d44170d.jpg" },
  { rank: 2, title: "듄: 파트 3", dailyAudience: 98854, cumulativeAudience: 1177428, poster: "https://img.etoday.co.kr/pto_db/2026/11/20261130135937_2426024_1200_1713.jpg" },
  { rank: 3, title: "극장판 짱구는 못말려: 기기괴괴! 나의 요괴 바캉스", dailyAudience: 23729, cumulativeAudience: 549805, poster: "https://ouhlwmtwgxewrktgrzkd.supabase.co/storage/v1/object/public/event-goods/covers/aa502a8a3b7c46035cd355f5d3e32778b8852f77828cae2472c5522293394a5c.webp" },
  { rank: 4, title: "앵그리버드 3: 버드 아일랜드를 지켜라!", dailyAudience: 15767, cumulativeAudience: 81583 },
  { rank: 5, title: "극장판 치이카와: 인어 섬의 비밀", dailyAudience: 10809, cumulativeAudience: 3361066 },
  { rank: 6, title: "유 캔 씨 에브리씽", dailyAudience: 4026, cumulativeAudience: 97127, poster: "https://thumb.mt.co.kr/cdn-cgi/image/f=avif/21/2026/11/2026110614247243365_1.jpg" },
  { rank: 7, title: "폭설", dailyAudience: 3391, cumulativeAudience: 1405071, poster: "https://photo.newsen.com/news_photo/2026/10/27/202610271336436710_1.jpg" },
  { rank: 8, title: "뽀로로 극장판 하늘도시 대모험", dailyAudience: 3254, cumulativeAudience: 14564 },
  { rank: 9, title: "러브 액츄얼리", dailyAudience: 3062, cumulativeAudience: 356161 },
  { rank: 10, title: "아기상어 크리스마스 스페셜: 산타 선발 대회", dailyAudience: 2349, cumulativeAudience: 99253 },
];

export const presaleAsOf = "2026-12-28 오전 9시 17분";

export type PresaleEntry = {
  rank: number;
  title: string;
  audience: number;
  rate: number;
  poster?: string;
};

export const presaleTop: PresaleEntry[] = [
  { rank: 1, title: "듄: 파트 3", audience: 134429, rate: 32.4, poster: "https://img.etoday.co.kr/pto_db/2026/11/20261130135937_2426024_1200_1713.jpg" },
  { rank: 2, title: "어벤져스: 둠스데이", audience: 118660, rate: 28.6, poster: "https://cdnweb01.wikitree.co.kr/webdata/editor/202608/18/img_20260818132011_6d44170d.jpg" },
];

export type UpcomingRelease = {
  title: string;
  releaseDate: string; // YYYY-MM-DD
  note: string;
  poster?: string;
};

export const upcomingReleases: UpcomingRelease[] = [
  { title: "신병 더 무비: 군병원에 귀신이 산다", releaseDate: "2026-12-30", note: "연말 개봉", poster: "https://akcdn.detik.net.id/visual/2026/12/03/new-recruit-haunted-military-hospital-foto-instagramcomstudiogenieofficial-1796272983079.jpeg?w=700&q=90" },
  { title: "실연당한 사람들을 위한 일곱 시 조찬모임", releaseDate: "2026-12-30", note: "연말 개봉", poster: "https://contents-cdn.viewus.co.kr/image/2026/09/CP-2023-0086/image-ee8ba078-b7b2-4ade-9a96-34bbcb099fee.jpeg" },
  { title: "정가네", releaseDate: "2027-01-13", note: "2027년 1월 개봉", poster: "https://img.tenasia.co.kr/photo/202610/BF.45952862.1.jpg" },
];
