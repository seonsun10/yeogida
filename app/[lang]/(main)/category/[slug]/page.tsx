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
import { getServiceSearchItems } from '@/lib/search';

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
    <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-8 px-4 py-12">
      <script {...jsonLdScriptProps(jsonLd)} />
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-bold">{category.name}</h1>
        <p className="text-muted-foreground">{category.description}</p>
      </div>

      {lang === 'ko' ? (
        <SearchBar services={getServiceSearchItems(categoryServices)} />
      ) : (
        <p className="text-muted-foreground text-sm">
          {dict.search.koOnlyNotice}
        </p>
      )}

      {guides.length > 0 && (
        <section className="border-primary/50 flex flex-col gap-2 border-l-2 pl-4">
          <h2 className="font-semibold">{dict.guides.heading}</h2>
          {guides.map((guide) => (
            <Link
              key={guide.slug}
              href={localeHref(lang, `/guides/${guide.slug}`)}
              className="text-primary w-fit py-1 text-sm underline-offset-4 hover:underline"
            >
              {guide.title}
            </Link>
          ))}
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
