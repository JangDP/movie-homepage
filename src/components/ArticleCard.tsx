import Image from "next/image";
import Link from "next/link";

import { siteConfig } from "@/data/site-config";
import { getCategory } from "@/lib/content";
import { parseFocal } from "@/lib/focal";
import { formatPostDate, formatRelativeTime } from "@/lib/date-format";
import type { Article } from "@/types/site";

type ArticleCardProps = {
  article: Article;
  priority?: boolean;
};

export function ArticleCard({ article, priority = false }: ArticleCardProps) {
  const category = getCategory(article.category);
  const imageSrc = article.image || siteConfig.appearance.heroImage;
  const relativeTime = formatRelativeTime(article.publishedAt);

  return (
    <article className="group overflow-hidden rounded-2xl border border-[#e3ded2] bg-[#fffdf8] shadow-sm shadow-[#262320]/5 transition hover:-translate-y-1 hover:border-[#c8402a]/60">
      <Link href={`/${article.category}/${article.slug}`} className="block">
        <div className="relative aspect-[16/10] overflow-hidden bg-[#efece5]">
          <Image
            src={parseFocal(imageSrc).src}
            style={{ objectPosition: parseFocal(imageSrc).position }}
            alt={article.imageAlt}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover transition duration-500 group-hover:scale-105"
            priority={priority}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
          <span className="absolute left-4 top-4 rounded bg-[#c8402a] px-2.5 py-1 text-xs font-bold text-white">
            {category?.label ?? article.category}
          </span>
        </div>
        <div className="space-y-3 p-5">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#a79e8e]">
            <span>{formatPostDate(article.publishedAt)}</span>
            {relativeTime ? (
              <>
                <span aria-hidden="true">/</span>
                <span>{relativeTime}</span>
              </>
            ) : null}
            <span aria-hidden="true">/</span>
            <span>{article.author}</span>
          </div>
          <h3 className="line-clamp-2 text-lg font-bold leading-snug text-[#262320]">
            {(() => { const m = article.title.match(/^(\[[^\]]+\])\s*(.*)$/); return m ? (<><span className="text-[#c8402a]">{m[1]}</span> {m[2]}</>) : article.title; })()}
          </h3>
          <p className="line-clamp-3 text-sm leading-6 text-[#6d675c]">
            {article.excerpt}
          </p>
          <div className="flex flex-wrap gap-2 pt-1">
            {article.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="rounded border border-[#e3ded2] px-2 py-1 text-xs text-[#a79e8e]"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>
      </Link>
    </article>
  );
}
