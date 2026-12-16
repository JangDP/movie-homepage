export function parseFocal(url: string): { src: string; position: string } {
  const match = url.match(/#focal=(\d{1,3}),(\d{1,3})$/);
  if (!match) return { src: url, position: "50% 50%" };
  return { src: url.slice(0, match.index), position: `${match[1]}% ${match[2]}%` };
}
export function withFocal(url: string, x: number, y: number): string {
  const base = url.replace(/#focal=\d{1,3},\d{1,3}$/, "");
  return `${base}#focal=${Math.round(x)},${Math.round(y)}`;
}
