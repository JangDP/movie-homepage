export const prefixGroups = [
  { label: "OTT", items: ["넷플릭스", "디즈니+", "티빙", "쿠팡플레이", "웨이브", "왓챠", "애플TV+", "아마존 프라임", "HBO MAX"] },
  { label: "리뷰", items: ["노스포일러", "스포일러", "한줄평"] },
  { label: "정보", items: ["개봉일", "캐스팅", "예고편", "쿠키영상", "흥행"] },
  { label: "기타", items: ["떡밥", "이스터에그", "굿즈", "루머"] },
];
export const allPrefixes = prefixGroups.flatMap((g) => g.items);
