// 박스오피스·개봉 예정 데이터. 수치는 영화진흥위원회 통합전산망 보도 기준이며,
// 갱신할 때는 asOf와 항목만 바꾸면 홈 섹션에 그대로 반영됩니다.
export const boxOfficeAsOf = "2026-12-28 마감";

export type BoxOfficeEntry = {
  rank: number;
  title: string;
  dailyAudience: number;
  cumulativeAudience: number;
  poster?: string;
};

export const boxOfficeTop10: BoxOfficeEntry[] = [
  { rank: 1, title: "어벤져스: 둠스데이", dailyAudience: 90037, cumulativeAudience: 4677804, poster: "https://cdnweb01.wikitree.co.kr/webdata/editor/202608/18/img_20260818132011_6d44170d.jpg" },
  { rank: 2, title: "듄: 파트 3", dailyAudience: 47638, cumulativeAudience: 1225063, poster: "https://img.etoday.co.kr/pto_db/2026/11/20261130135937_2426024_1200_1713.jpg" },
  { rank: 3, title: "극장판 짱구는 못말려: 기기괴괴! 나의 요괴 바캉스", dailyAudience: 7432, cumulativeAudience: 557238, poster: "https://ouhlwmtwgxewrktgrzkd.supabase.co/storage/v1/object/public/event-goods/covers/aa502a8a3b7c46035cd355f5d3e32778b8852f77828cae2472c5522293394a5c.webp" },
  { rank: 4, title: "앵그리버드 3: 버드 아일랜드를 지켜라!", dailyAudience: 4896, cumulativeAudience: 86478 },
  { rank: 5, title: "유 캔 씨 에브리씽", dailyAudience: 3215, cumulativeAudience: 100342, poster: "https://thumb.mt.co.kr/cdn-cgi/image/f=avif/21/2026/11/2026110614247243365_1.jpg" },
  { rank: 6, title: "폭설", dailyAudience: 2860, cumulativeAudience: 1407931, poster: "https://photo.newsen.com/news_photo/2026/10/27/202610271336436710_1.jpg" },
  { rank: 7, title: "극장판 치이카와: 인어 섬의 비밀", dailyAudience: 2785, cumulativeAudience: 3363852 },
  { rank: 8, title: "실연당한 사람들을 위한 일곱 시 조찬모임", dailyAudience: 2462, cumulativeAudience: 14321, poster: "https://contents-cdn.viewus.co.kr/image/2026/09/CP-2023-0086/image-ee8ba078-b7b2-4ade-9a96-34bbcb099fee.jpeg" },
  { rank: 9, title: "러브 액츄얼리", dailyAudience: 2013, cumulativeAudience: 358174 },
  { rank: 10, title: "정가네", dailyAudience: 1478, cumulativeAudience: 1478, poster: "https://img.tenasia.co.kr/photo/202610/BF.45952862.1.jpg" },
];

export const presaleAsOf = "2026-12-29 오전";

export type PresaleEntry = {
  rank: number;
  title: string;
  audience: number;
  rate: number;
  poster?: string;
};

export const presaleTop: PresaleEntry[] = [
  { rank: 1, title: "듄: 파트 3", audience: 139410, rate: 29.8, poster: "https://img.etoday.co.kr/pto_db/2026/11/20261130135937_2426024_1200_1713.jpg" },
  { rank: 2, title: "어벤져스: 둠스데이", audience: 123296, rate: 26.3, poster: "https://cdnweb01.wikitree.co.kr/webdata/editor/202608/18/img_20260818132011_6d44170d.jpg" },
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
