import Link from "next/link";

import { AdPlaceholder } from "@/components/AdPlaceholder";
import { BoxOfficeSection } from "@/components/BoxOfficeSection";
import { UpcomingReleases } from "@/components/UpcomingReleases";
import { FeaturedArticles } from "@/components/FeaturedArticles";
import { HeroBanner } from "@/components/HeroBanner";
import { LatestArticles } from "@/components/LatestArticles";
import { MovieCarousel } from "@/components/MovieCarousel";
import { SectionHeader } from "@/components/SectionHeader";
import { movies } from "@/data/movies";
import { siteConfig } from "@/data/site-config";
import { fetchAppearanceSettings } from "@/lib/appearance";
import { createOrganizationJsonLd, createWebsiteJsonLd } from "@/lib/seo";

export default async function HomePage() {
  const appearance = await fetchAppearanceSettings();
  const hero = {
    ...siteConfig.hero,
    image: appearance.heroImage,
  };
  const { visibleSections } = appearance;

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([createWebsiteJsonLd(), createOrganizationJsonLd()]),
        }}
      />
      <HeroBanner hero={hero} />

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <AdPlaceholder label="Home top responsive AdSense slot" />
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Box Office"
          title="박스오피스와 사전 예매"
          description="관객 수와 예매 수치를 게이지로 한눈에 정리했습니다."
        />
        <BoxOfficeSection />
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Coming Soon"
          title="개봉 예정"
          description="다가오는 개봉작을 D-day와 함께 모았습니다."
          href="/upcoming"
        />
        <UpcomingReleases />
      </section>

      {visibleSections.featured ? (
        <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Featured"
            title="편집부 추천"
            description="이번 주 가장 먼저 읽어볼 만한 영화 이야기입니다."
          />
          <FeaturedArticles />
        </section>
      ) : null}

      {visibleSections.movies ? (
        <section className="border-y border-[#e3ded2] bg-[#f2eee5]/70">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
            <SectionHeader
              eyebrow="Now Playing"
              title="영화 카드"
              description="극장, OTT, 영화제에서 눈여겨볼 작품을 카드 형태로 정리했습니다."
              href="/recommendations"
            />
            <MovieCarousel initialMovies={movies} />
          </div>
        </section>
      ) : null}

      {visibleSections.latest ? (
        <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Latest"
            title="최신 글"
            description="뉴스, 리뷰, 가이드, 추천 글을 최신순으로 모았습니다."
            href="/search"
            linkLabel="글 검색"
          />
          <LatestArticles />
        </section>
      ) : null}

      {visibleSections.categories ? (
        <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {siteConfig.categories.map((category) => (
              <Link
                key={category.id}
                href={category.href}
                className="rounded-2xl border border-[#e3ded2] bg-[#fffdf8] p-5 shadow-sm shadow-[#262320]/5 transition hover:-translate-y-0.5 hover:border-[#c8402a]/60"
              >
                <h2 className="text-lg font-black text-[#262320]">{category.label}</h2>
                <p className="mt-2 text-sm leading-6 text-[#6d675c]">{category.description}</p>
              </Link>
            ))}
          </div>
        </section>
      ) : null}
    </main>
  );
}
