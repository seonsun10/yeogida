import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { AdSlot } from '@/components/AdSlot';
import { CompareOptions } from '@/components/CompareOptions';
import { SiteDetail } from '@/components/discover/SiteDetail';
import { EditorialNotes } from '@/components/EditorialNotes';
import { siteNotes } from '@/lib/editorial-notes';
import { comparisonCandidates } from '@/lib/comparison';
import { DiscoverGuideLinks } from '@/components/discover/GuideLinks';
import { getDiscoverGuidesForSite } from '@/lib/discover-guides';
import { breadcrumbList, jsonLdScriptProps } from '@/lib/json-ld';
import {
  getAllSites,
  getSiteBySlug,
  getSiteCategoryBySlug,
  getSitesByCategory,
} from '@/lib/sites';
import { getSiteUrl } from '@/lib/site-url';
import type { Site } from '@/types/site';

function comparison({ name, summary, source, slug }: Site) {
  return { name, summary, source, href: `/discover/site/${slug}` };
}

type DiscoverSitePageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const sites = await getAllSites();
  return sites.map((site) => ({ slug: site.slug }));
}

export async function generateMetadata({
  params,
}: DiscoverSitePageProps): Promise<Metadata> {
  const { slug } = await params;
  const site = await getSiteBySlug(slug);
  if (!site) return {};
  const ogImage = site.thumbnail || site.images[0];
  const category = getSiteCategoryBySlug(site.categorySlug);
  return {
    title: site.name,
    description: site.summary,
    keywords: [site.name, ...site.tags, ...(category ? [category.name] : [])],
    alternates: {
      canonical: `/discover/site/${slug}`,
    },
    openGraph: {
      title: site.name,
      description: site.summary,
      images: ogImage ? [ogImage] : [],
    },
  };
}

export default async function DiscoverSitePage({
  params,
}: DiscoverSitePageProps) {
  const { slug } = await params;
  const site = await getSiteBySlug(slug);
  if (!site) notFound();

  const categorySites = await getSitesByCategory(site.categorySlug);
  const guides = getDiscoverGuidesForSite(slug);
  const relatedSites = comparisonCandidates(
    site,
    categorySites,
    guides.flatMap((guide) => guide.siteSlugs),
  ).map(comparison);
  const category = getSiteCategoryBySlug(site.categorySlug);

  const siteUrl = getSiteUrl();
  const pageUrl = `${siteUrl}/discover/site/${site.slug}`;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        name: site.name,
        description: site.summary,
        url: pageUrl,
        image: site.thumbnail
          ? new URL(site.thumbnail, siteUrl).href
          : undefined,
        about: { '@type': 'WebSite', name: site.name, url: site.url },
      },
      breadcrumbList([
        { name: '여기다', url: `${siteUrl}/discover` },
        ...(category
          ? [
              {
                name: category.name,
                url: `${siteUrl}/discover/${category.slug}`,
              },
            ]
          : []),
        { name: site.name, url: pageUrl },
      ]),
    ],
  };

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-6 px-4 py-12">
      <script {...jsonLdScriptProps(jsonLd)} />
      <SiteDetail site={site} category={category} />
      {siteNotes[slug] && <EditorialNotes notes={siteNotes[slug]} />}
      <DiscoverGuideLinks guides={guides} />

      <CompareOptions
        key={slug}
        current={comparison(site)}
        alternatives={relatedSites}
      />

      <AdSlot className="border-border min-h-[120px] rounded-sm border border-dashed" />
    </div>
  );
}
