import Image from 'next/image';
import type { Metadata } from 'next';
import { DiscoverCategoryNav } from '@/components/discover/CategoryNav';
import { DiscoverSearchBar } from '@/components/discover/SearchBar';
import { SiteCard } from '@/components/discover/SiteCard';
import { DiscoverGuideLinks } from '@/components/discover/GuideLinks';
import { getDiscoverGuides } from '@/lib/discover-guides';
import {
  DISCOVER_SITE_NAME,
  DISCOVER_SITE_TAGLINE,
} from '@/lib/discover-constants';
import { getAllSiteCategories, getAllSites } from '@/lib/sites';
import { getSiteSearchItems } from '@/lib/site-search';

const FEATURED_SITE_COUNT = 6;

// title.default를 layout에 두면 "가장 가까운 부모(root)"의 template로 감싸져
// title.default를 두면 "여기다 | 여기다"처럼 이중 접미사가 붙는다 (Next.js title 해석 규칙).
// 홈 페이지는 absolute로 명시해 상위 template을 모두 무시하도록 한다.
export const metadata: Metadata = {
  title: { absolute: DISCOVER_SITE_NAME },
};

export default async function DiscoverHomePage() {
  const categories = getAllSiteCategories();
  const sites = await getAllSites();

  const siteCounts = sites.reduce<Record<string, number>>((acc, site) => {
    acc[site.categorySlug] = (acc[site.categorySlug] ?? 0) + 1;
    return acc;
  }, {});

  const featuredSites = sites.slice(0, FEATURED_SITE_COUNT);

  return (
    <div className="flex flex-1 flex-col">
      <section className="bg-[#f3efff]">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-6 px-4 py-8 sm:py-12">
          <div className="w-full min-w-0 md:w-3/5">
            <div className="relative flex min-h-24 items-center md:min-h-0">
              <h1 className="max-w-[62%] text-[clamp(1.35rem,5.8vw,1.85rem)] leading-[1.36] font-bold tracking-[-0.045em] text-balance break-keep sm:text-3xl md:max-w-none lg:text-[2.25rem]">
                {DISCOVER_SITE_TAGLINE}
              </h1>
              <Image
                width={440}
                height={280}
                alt=""
                src="/discover-window.svg"
                className="absolute right-0 w-[38%] max-w-48 md:hidden"
              />
            </div>
            <p className="mt-2 mb-5 text-sm text-slate-600 sm:mb-6 sm:text-base">
              {categories.length}개 분야에서 {sites.length}개 사이트를 골랐어요.
            </p>
            <DiscoverSearchBar sites={getSiteSearchItems(sites)} />
          </div>
          <Image
            width={440}
            height={280}
            alt=""
            src="/discover-window.svg"
            className="hidden w-[38%] max-w-[25rem] md:block"
          />
        </div>
      </section>
      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-9 px-4 pt-6 pb-12 sm:gap-10 sm:pt-7 sm:pb-16">
        <DiscoverGuideLinks guides={getDiscoverGuides()} maxItems={3} compact />
        <section className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <h2 className="text-xl font-semibold">카테고리별로 둘러보기</h2>
            <p className="text-muted-foreground text-sm">
              분야별로 정리된 사이트를 한눈에 살펴보세요.
            </p>
          </div>
          {categories.length > 0 ? (
            <DiscoverCategoryNav
              categories={categories.map(
                ({ slug, name, description, color }) => ({
                  slug,
                  name,
                  description,
                  color,
                }),
              )}
              siteCounts={siteCounts}
            />
          ) : (
            <p className="border-border text-muted-foreground rounded-sm border border-dashed p-8 text-center text-sm">
              아직 등록된 카테고리가 없어요. 곧 다양한 사이트로 채워질
              예정이에요.
            </p>
          )}
        </section>

        {featuredSites.length > 0 && (
          <section className="flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              <h2 className="text-xl font-semibold">
                지금 둘러보기 좋은 사이트
              </h2>
              <p className="text-muted-foreground text-sm">
                여러 카테고리에서 골라본 사이트들이에요.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {featuredSites.map((site) => (
                <SiteCard key={site.id} site={site} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
