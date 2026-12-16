import { BookOpen, ChevronRight } from 'lucide-react';
import { getCategoryStyle } from '@/lib/category-style';
import { Fragment } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { AdSlot } from '@/components/AdSlot';
import { FilterBar } from '@/components/FilterBar';
import { SearchBar } from '@/components/SearchBar';
import { ServiceCard } from '@/components/ServiceCard';
import { ServiceGrid } from '@/components/ServiceGrid';
import { getDictionary } from '@/lib/dictionaries';
import {
  getAllGuides,
  getGuideTranslation,
  resolveGuideForLocale,
} from '@/lib/guides';
import { DEFAULT_LOCALE, isLocale, localeHref } from '@/lib/i18n';
import { breadcrumbList, jsonLdScriptProps } from '@/lib/json-ld';
import {
  filterServices,
  getAllCategories,
  getCategoryBySlug,
  getServicesByCategory,
  resolveCategoryForLocale,
  resolveServiceForLocale,
} from '@/lib/services';
import { getSiteUrl } from '@/lib/site-url';
import { getSearchItems } from '@/lib/search';

const IN_FEED_AD_INTERVAL = 6;

type CategoryPageProps = {
  params: Promise<{ lang: string; slug: string }>;
  searchParams: Promise<{ free?: string; hours24?: string }>;
};

export function generateStaticParams() {
  return getAllCategories().map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { lang: rawLang, slug } = await params;
  const lang = isLocale(rawLang) ? rawLang : DEFAULT_LOCALE;
  const rawCategory = getCategoryBySlug(slug);
  if (!rawCategory) return {};
  const category = resolveCategoryForLocale(rawCategory, lang);
  return {
    title: category.name,
    description: category.description,
    keywords: [category.name, `${category.name} 서비스`, '여기다'],
    alternates: {
      canonical: localeHref(lang, `/category/${slug}`),
    },
    openGraph: {
      title: category.name,
      description: category.description,
    },
  };
}

export default async function CategoryPage({
  params,
  searchParams,
}: CategoryPageProps) {
  const { lang: rawLang, slug } = await params;
  const lang = isLocale(rawLang) ? rawLang : DEFAULT_LOCALE;
  const dict = await getDictionary(lang);
  const { free, hours24 } = await searchParams;

  const rawCategory = getCategoryBySlug(slug);
  if (!rawCategory) notFound();
  const category = resolveCategoryForLocale(rawCategory, lang);

  const { icon: Icon, chip } = getCategoryStyle(slug);
  const categoryServices = (await getServicesByCategory(slug)).map((service) =>
    resolveServiceForLocale(service, lang),
  );
  const guides = getAllGuides()
    .filter(
      (guide) =>
        guide.categorySlug === slug &&
        (lang === 'ko' || getGuideTranslation(guide.slug)),
    )
    .slice(0, 3)
    .map((guide) => resolveGuideForLocale(guide, lang));
  let services = categoryServices;
  if (free === '1') {
    services = filterServices(services, { cost: 'free' });
  }
  if (hours24 === '1') {
    services = filterServices(services, { badge: '24시간' });
  }

  const siteUrl = getSiteUrl();
  const localizedSiteUrl = `${siteUrl}${localeHref(lang, '/')}`;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      breadcrumbList([
        { name: dict.home, url: localizedSiteUrl },
        {
          name: category.name,
          url: `${siteUrl}${localeHref(lang, `/category/${category.slug}`)}`,
        },
      ]),
      {
        '@type': 'ItemList',
        itemListElement: services.map((service, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          url: `${siteUrl}${localeHref(lang, `/service/${service.slug}`)}`,
          name: service.name,
        })),
      },
    ],
  };

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-6 px-4 py-8 sm:py-10">
      <script {...jsonLdScriptProps(jsonLd)} />

      <header className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
        <div className="flex items-start gap-4">
          <span
            className={`inline-flex size-12 shrink-0 items-center justify-center rounded-xl ${chip}`}
          >
            <Icon aria-hidden className="size-6" />
          </span>
          <div className="flex flex-col gap-1.5">
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              {category.name}
            </h1>
            <p className="text-sm leading-relaxed break-keep text-slate-600 sm:text-base">
              {category.description}
            </p>
          </div>
        </div>
        <div className="lg:w-2/5 lg:shrink-0">
          {lang === 'ko' ? (
            <SearchBar
              items={getSearchItems(services, 'main')}
              label="이 목록에서 서비스 검색"
              placeholder="이 목록에서 서비스 검색"
            />
          ) : (
            <p className="text-muted-foreground text-sm">
              {dict.search.koOnlyNotice}
            </p>
          )}
        </div>
      </header>
      {guides.length > 0 && (
        <section className="flex flex-col rounded-lg bg-slate-50 px-4 py-2 sm:px-5 lg:flex-row lg:items-start lg:gap-6">
          <h2 className="text-primary flex min-h-11 items-center gap-2 text-sm font-bold lg:min-w-28 lg:shrink-0">
            <BookOpen aria-hidden className="size-[18px]" />
            {lang === 'ko' ? '관련 가이드' : 'Guides'}
          </h2>
          <div className="flex-1 divide-y divide-slate-200/80">
            {guides.map((guide) => (
              <Link
                key={guide.slug}
                href={localeHref(lang, `/guides/${guide.slug}`)}
                className="group hover:text-primary flex min-h-11 items-center justify-between gap-3 py-2 text-sm leading-relaxed font-medium break-keep text-slate-800"
              >
                {guide.title}
                <ChevronRight
                  aria-hidden
                  className="group-hover:text-primary size-4 shrink-0 text-slate-400"
                />
              </Link>
            ))}
          </div>
        </section>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <FilterBar dict={dict.filterBar} />
        <p
          className="text-muted-foreground text-sm"
          role="status"
          aria-live="polite"
        >
          {dict.categoryPage.serviceCountTemplate.replace(
            '{count}',
            String(services.length),
          )}
        </p>
      </div>

      {services.length > 0 ? (
        <ServiceGrid
          key={`${free ?? ''}-${hours24 ?? ''}`}
          storageKey={`service-grid:${slug}:${free ?? ''}:${hours24 ?? ''}`}
          paginationLabels={dict.pagination}
          cards={services.map((service, index) => (
            <Fragment key={service.id}>
              <ServiceCard
                service={service}
                hideCategoryBadge
                lang={lang}
                dict={dict.service}
              />
              {(index + 1) % IN_FEED_AD_INTERVAL === 0 && (
                <AdSlot className="min-h-[120px] rounded-md border border-dashed sm:col-span-2 lg:col-span-3" />
              )}
            </Fragment>
          ))}
        />
      ) : (
        <div className="border-t py-8">
          <p className="text-muted-foreground">
            {dict.categoryPage.emptyFiltered}
          </p>
          {(free === '1' || hours24 === '1') && (
            <Link
              href={localeHref(lang, `/category/${slug}`)}
              className="text-primary focus-visible:ring-ring mt-3 inline-flex min-h-11 items-center font-medium underline-offset-4 hover:underline focus-visible:rounded-sm focus-visible:ring-2"
            >
              {dict.categoryPage.clearFilters}
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
