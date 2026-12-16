import Link from 'next/link';
import { FileText, MapPinned, Languages, Utensils } from 'lucide-react';
import Image from 'next/image';
import type { Metadata } from 'next';
import { DiscoverCategoryNav } from '@/components/discover/CategoryNav';
import { SearchBar } from '@/components/SearchBar';
import { SiteCard } from '@/components/discover/SiteCard';
import { DiscoverGuideLinks } from '@/components/discover/GuideLinks';
import { getDiscoverGuides } from '@/lib/discover-guides';
import {
  DISCOVER_SITE_NAME,
  DISCOVER_SITE_TAGLINE,
} from '@/lib/discover-constants';
import { getAllSiteCategories, getAllSites } from '@/lib/sites';
import { getSearchItems } from '@/lib/search';

const shortcuts = [
  ['file-tools', '문서·파일', FileText],
  ['maps', '길찾기', MapPinned],
  ['translation', '번역·사전', Languages],
  ['restaurant-reservation', '맛집 예약', Utensils],
] as const;
const picks = [
  'ilovepdf',
  'naver-map',
  'papago',
  'skyscanner',
  'inflearn',
  'catchtable',
];

// title.default를 layout에 두면 "가장 가까운 부모(root)"의 template로 감싸져
// title.default를 두면 "여기다 | 여기다"처럼 이중 접미사가 붙는다 (Next.js title 해석 규칙).
// 홈 페이지는 absolute로 명시해 상위 template을 모두 무시하도록 한다.
export const metadata: Metadata = {
  title: { absolute: DISCOVER_SITE_NAME },
};

export default async function DiscoverHomePage() {
  const categories = getAllSiteCategories();
  const sites = await getAllSites();

  const featuredSites = picks.flatMap((slug) =>
    sites.filter((site) => site.slug === slug),
  );
  const orderedCategories = [...categories].sort((a, b) =>
    a.name.localeCompare(b.name, 'ko'),
  );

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
            <SearchBar
              items={getSearchItems(sites, 'discover', categories)}
              prominent
              label="사이트와 카테고리 검색"
              placeholder="PDF 합치기, 지도, 번역 등 검색"
            />
            <nav
              aria-label="주요 카테고리 바로가기"
              className="mt-3 grid grid-cols-4 sm:flex sm:gap-5"
            >
              {shortcuts.map(
                ([slug, label, Icon]) =>
                  categories.some((category) => category.slug === slug) && (
                    <Link
                      key={slug}
                      href={`/discover/${slug}`}
                      className="hover:text-primary focus-visible:ring-ring inline-flex min-h-11 flex-col items-center justify-center gap-1.5 rounded-md py-1 text-xs font-medium tracking-tight text-slate-700 outline-none focus-visible:ring-2 sm:flex-row sm:text-sm"
                    >
                      <Icon aria-hidden className="text-primary size-[18px]" />
                      {label}
                    </Link>
                  ),
              )}
            </nav>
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
        <section id="categories" className="flex scroll-mt-20 flex-col gap-4">
          <h2 className="text-xl font-bold tracking-tight sm:text-2xl">
            카테고리별로 둘러보기
          </h2>
          {categories.length > 0 ? (
            <DiscoverCategoryNav categories={orderedCategories} sites={sites} />
          ) : (
            <p className="border-border text-muted-foreground rounded-sm border border-dashed p-8 text-center text-sm">
              아직 등록된 카테고리가 없어요. 곧 다양한 사이트로 채워질
              예정이에요.
            </p>
          )}
        </section>

        <DiscoverGuideLinks guides={getDiscoverGuides()} maxItems={3} compact />
        {featuredSites.length > 0 && (
          <section className="flex flex-col gap-4">
            <h2 className="text-xl font-bold">추천 사이트</h2>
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
