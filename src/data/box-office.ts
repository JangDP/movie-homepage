// 박스오피스·개봉 예정 데이터. 수치는 영화진흥위원회 통합전산망 보도 기준이며,
// 갱신할 때는 asOf와 항목만 바꾸면 홈 섹션에 그대로 반영됩니다.
export const boxOfficeAsOf = "2026-12-14 마감";

export type BoxOfficeEntry = {
  rank: number;
  title: string;
  dailyAudience: number;
  cumulativeAudience: number;
};

export const boxOfficeTop10: BoxOfficeEntry[] = [
  { rank: 1, title: "폭설", dailyAudience: 18953, cumulativeAudience: 1327021 },
  { rank: 2, title: "극장판 짱구는 못말려: 기기괴괴! 나의 요괴 바캉스", dailyAudience: 10771, cumulativeAudience: 354143 },
];

export const presaleAsOf = "2026-12-15 오후 2시 20분";

export type PresaleEntry = {
  rank: number;
  title: string;
  audience: number;
  rate: number;
};

export const presaleTop: PresaleEntry[] = [
  { rank: 1, title: "어벤져스: 둠스데이", audience: 1500123, rate: 76.4 },
  { rank: 2, title: "듄: 파트 3", audience: 392926, rate: 20.0 },
];

export type UpcomingRelease = {
  title: string;
  releaseDate: string; // YYYY-MM-DD
  note: string;
};

export const upcomingReleases: UpcomingRelease[] = [
  { title: "어벤져스: 둠스데이", releaseDate: "2026-12-16", note: "국내 전 세계 최초 개봉" },
  { title: "듄: 파트 3", releaseDate: "2026-12-16", note: "드니 빌뇌브 감독" },
  { title: "마우스", releaseDate: "2026-12-16", note: "12월 16일 개봉" },
  { title: "밤을 기다리는 사람들", releaseDate: "2026-12-16", note: "12월 16일 개봉" },
  { title: "신병 더 무비: 군병원에 귀신이 산다", releaseDate: "2026-12-30", note: "연말 개봉" },
  { title: "실연당한 사람들을 위한 일곱 시 조찬모임", releaseDate: "2026-12-30", note: "연말 개봉" },
  { title: "정가네", releaseDate: "2027-01-13", note: "2027년 1월 개봉" },
];
