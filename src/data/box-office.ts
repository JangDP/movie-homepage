// 박스오피스·개봉 예정 데이터. 수치는 영화진흥위원회 통합전산망 보도 기준이며,
// 갱신할 때는 asOf와 항목만 바꾸면 홈 섹션에 그대로 반영됩니다.
export const boxOfficeAsOf = "2026-12-14 마감";

export type BoxOfficeEntry = {
  rank: number;
  title: string;
  dailyAudience: number;
  cumulativeAudience: number;
  poster?: string;
};

export const boxOfficeTop10: BoxOfficeEntry[] = [
  { rank: 1, title: "폭설", dailyAudience: 18953, cumulativeAudience: 1327021, poster: "https://photo.newsen.com/news_photo/2026/10/27/202610271336436710_1.jpg" },
  { rank: 2, title: "극장판 짱구는 못말려: 기기괴괴! 나의 요괴 바캉스", dailyAudience: 10771, cumulativeAudience: 354143, poster: "https://ouhlwmtwgxewrktgrzkd.supabase.co/storage/v1/object/public/event-goods/covers/aa502a8a3b7c46035cd355f5d3e32778b8852f77828cae2472c5522293394a5c.webp" },
  { rank: 3, title: "유 캔 씨 에브리씽", dailyAudience: 5792, cumulativeAudience: 54991, poster: "https://thumb.mt.co.kr/cdn-cgi/image/f=avif/21/2026/11/2026110614247243365_1.jpg" },
  { rank: 4, title: "오늘 밤, 세계에서 이 사랑이 사라진다 해도", dailyAudience: 5519, cumulativeAudience: 1328509, poster: "https://img.sbs.co.kr/newsnet/etv/upload/2025/11/25/30001028610_700.jpg" },
  { rank: 5, title: "극장판 치이카와: 인어 섬의 비밀", dailyAudience: 5460, cumulativeAudience: 3294988, poster: "https://cdnweb01.wikitree.co.kr/webdata/editor/202607/22/img_20260722105612_566e7613.webp" },
  { rank: 6, title: "헥스: 마녀왕국", dailyAudience: 4391, cumulativeAudience: 345228, poster: "https://cdn.m-i.kr/news/photo/202611/2014120_2014465_1038.jpg" },
  { rank: 7, title: "헝거게임 50번째 추첨의 날", dailyAudience: 2033, cumulativeAudience: 208462, poster: "https://cdn.m-i.kr/news/photo/202611/2014120_2014464_1015.jpg" },
  { rank: 8, title: "슬픈 열대", dailyAudience: 1918, cumulativeAudience: 222300, poster: "https://file.koreafilm.or.kr/poster/99/19/60/DPK026582_01.jpg" },
  { rank: 9, title: "듄: 파트 2 특별판", dailyAudience: 1732, cumulativeAudience: 47089, poster: "https://kkmentary.com/_next/image?url=%2Fdata%2Fupload%2Fcontent%2Fa2ed7151-2fde-4415-ac3f-b1df62553c70.webp&w=3840&q=75" },
  { rank: 10, title: "듄: 파트 2", dailyAudience: 1431, cumulativeAudience: 2032968, poster: "https://kkmentary.com/_next/image?url=%2Fdata%2Fupload%2Fcontent%2Fa2ed7151-2fde-4415-ac3f-b1df62553c70.webp&w=3840&q=75" },
];

export const presaleAsOf = "2026-12-15 오후 2시 20분";

export type PresaleEntry = {
  rank: number;
  title: string;
  audience: number;
  rate: number;
  poster?: string;
};

export const presaleTop: PresaleEntry[] = [
  { rank: 1, title: "어벤져스: 둠스데이", audience: 1500123, rate: 76.4, poster: "https://cdnweb01.wikitree.co.kr/webdata/editor/202608/18/img_20260818132011_6d44170d.jpg" },
  { rank: 2, title: "듄: 파트 3", audience: 392926, rate: 20.0, poster: "https://img.etoday.co.kr/pto_db/2026/11/20261130135937_2426024_1200_1713.jpg" },
];

export type UpcomingRelease = {
  title: string;
  releaseDate: string; // YYYY-MM-DD
  note: string;
  poster?: string;
};

export const upcomingReleases: UpcomingRelease[] = [
  { title: "어벤져스: 둠스데이", releaseDate: "2026-12-16", note: "국내 전 세계 최초 개봉", poster: "https://cdnweb01.wikitree.co.kr/webdata/editor/202608/18/img_20260818132011_6d44170d.jpg" },
  { title: "듄: 파트 3", releaseDate: "2026-12-16", note: "드니 빌뇌브 감독", poster: "https://img.etoday.co.kr/pto_db/2026/11/20261130135937_2426024_1200_1713.jpg" },
  { title: "마우스", releaseDate: "2026-12-16", note: "12월 16일 개봉" },
  { title: "밤을 기다리는 사람들", releaseDate: "2026-12-16", note: "12월 16일 개봉", poster: "https://img.etoday.co.kr/pto_db/2026/11/20261127134451_2424932_1000_1425.jpg" },
  { title: "신병 더 무비: 군병원에 귀신이 산다", releaseDate: "2026-12-30", note: "연말 개봉", poster: "https://akcdn.detik.net.id/visual/2026/12/03/new-recruit-haunted-military-hospital-foto-instagramcomstudiogenieofficial-1796272983079.jpeg?w=700&q=90" },
  { title: "실연당한 사람들을 위한 일곱 시 조찬모임", releaseDate: "2026-12-30", note: "연말 개봉", poster: "https://contents-cdn.viewus.co.kr/image/2026/09/CP-2023-0086/image-ee8ba078-b7b2-4ade-9a96-34bbcb099fee.jpeg" },
  { title: "정가네", releaseDate: "2027-01-13", note: "2027년 1월 개봉", poster: "https://img.tenasia.co.kr/photo/202610/BF.45952862.1.jpg" },
];
