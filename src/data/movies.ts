import type { Movie } from "@/types/site";

export const movies: Movie[] = [
  {
    id: "m-doomsday",
    title: "어벤져스: 둠스데이",
    originalTitle: "Avengers: Doomsday",
    genre: ["액션", "SF"],
    rating: 0,
    releaseLabel: "2026-12-16 개봉",
    poster: "https://cdnweb01.wikitree.co.kr/webdata/editor/202608/18/img_20260818132011_6d44170d.jpg",
    posterAlt: "어벤져스: 둠스데이 포스터",
    summary: "국내 전 세계 최초 개봉. 쿠키영상·OTT 정보는 영화 메뉴에서 확인하세요.",
    source: "theater",
  },
  {
    id: "m-dune3",
    title: "듄: 파트 3",
    originalTitle: "Dune: Part Three",
    genre: ["SF", "드라마"],
    rating: 0,
    releaseLabel: "2026-12-16 개봉",
    poster: "https://img.etoday.co.kr/pto_db/2026/11/20261130135937_2426024_1200_1713.jpg",
    posterAlt: "듄: 파트 3 포스터",
    summary: "드니 빌뇌브 감독. 쿠키영상·OTT 정보는 영화 메뉴에서 확인하세요.",
    source: "theater",
  },
  {
    id: "m-pokseol",
    title: "폭설",
    originalTitle: "",
    genre: ["드라마"],
    rating: 0,
    releaseLabel: "극장 상영중",
    poster: "https://photo.newsen.com/news_photo/2026/10/27/202610271336436710_1.jpg",
    posterAlt: "폭설 포스터",
    summary: "",
    source: "theater",
  },
  {
    id: "m-night",
    title: "밤을 기다리는 사람들",
    originalTitle: "",
    genre: [],
    rating: 0,
    releaseLabel: "2026-12-16 개봉",
    poster: "https://img.etoday.co.kr/pto_db/2026/11/20261127134451_2424932_1000_1425.jpg",
    posterAlt: "밤을 기다리는 사람들 포스터",
    summary: "12월 16일 개봉작.",
    source: "theater",
  },
];
export type MovieCard = {
  title: string;
  originalTitle?: string;
  poster?: string;
  releaseDate?: string;
  cookieScene?: number | null; // 쿠키영상 개수 0~4 (null=미정)
  ott?: string | null; // OTT 제공처 (null=미정/없음)
  director?: string;
  cast?: string;
  audience?: number;
  genre?: string;
  note?: string;
};

export const movieCards: MovieCard[] = [
  { title: "어벤져스: 둠스데이", originalTitle: "Avengers: Doomsday", cookieScene: 1, audience: 4866676, poster: "https://cdnweb01.wikitree.co.kr/webdata/editor/202608/18/img_20260818132011_6d44170d.jpg", releaseDate: "2026-12-16", ott: null, director: "루소 형제", cast: "로버트 다우니 주니어, 크리스 헴스워스", genre: "액션 · SF", note: "" },
  { title: "듄: 파트 3", originalTitle: "Dune: Part Three", poster: "https://img.etoday.co.kr/pto_db/2026/11/20261130135937_2426024_1200_1713.jpg", releaseDate: "2026-12-16", cookieScene: 0, audience: 1332725, ott: null, director: "드니 빌뇌브", cast: "티모시 샬라메, 젠데이아", genre: "SF · 드라마" },
  { title: "폭설", genre: "드라마", audience: 1412004, poster: "https://photo.newsen.com/news_photo/2026/10/27/202610271336436710_1.jpg", cookieScene: 0, ott: null },
  { title: "밤을 기다리는 사람들", audience: 1159, poster: "https://img.etoday.co.kr/pto_db/2026/11/20261127134451_2424932_1000_1425.jpg", releaseDate: "2026-12-16", cookieScene: 0, ott: null },
];
