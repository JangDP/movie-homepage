import Image from "next/image";

import { siteConfig } from "@/data/site-config";
import type { Movie } from "@/types/site";

type MovieCardProps = {
  movie: Movie;
};

export function MovieCard({ movie }: MovieCardProps) {
  const posterSrc = movie.poster || siteConfig.appearance.heroImage;

  return (
    <article className="group overflow-hidden rounded-2xl border border-[#e3ded2] bg-[#fffdf8]">
      <div className="relative aspect-[2/3] overflow-hidden bg-[#efece5]">
        <Image
          src={posterSrc}
          alt={movie.posterAlt || movie.title}
          fill
          sizes="(max-width: 768px) 45vw, 20vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/60 to-transparent p-4">
          <span className="rounded bg-[#c8402a] px-2 py-1 text-xs font-bold text-white">
            {movie.releaseLabel}
          </span>
        </div>
      </div>
      <div className="space-y-3 p-4">
        <div>
          <h3 className="text-base font-bold text-[#262320]">{movie.title}</h3>
          <p className="text-xs text-[#a79e8e]">{movie.originalTitle}</p>
        </div>
        <p className="line-clamp-2 text-sm leading-6 text-[#6d675c]">
          {movie.summary}
        </p>
        <div className="flex items-center justify-between gap-3 text-xs">
          <span className="font-bold text-[#c8402a]">★ {movie.rating.toFixed(1)}</span>
          <span className="truncate text-[#a79e8e]">{movie.genre.join(" / ")}</span>
        </div>
        <div
          className="h-1.5 overflow-hidden rounded-full bg-[#efece5]"
          role="img"
          aria-label={`평점 ${movie.rating.toFixed(1)}점 / 10점`}
        >
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#c8402a] to-[#d3a24f]"
            style={{ width: `${Math.min(100, Math.max(0, movie.rating * 10))}%` }}
          />
        </div>
      </div>
    </article>
  );
}
