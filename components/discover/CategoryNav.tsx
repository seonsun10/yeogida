import Link from 'next/link';
import { CategoryBrowser } from '@/components/CategoryBrowser';
import { DiscoverCategoryIcon } from '@/lib/discover-icons';
import type { SiteCategory, Site } from '@/types/site';

const groups = {
  '생활·건강': [
    'living-service',
    'health',
    'fitness',
    'beauty-clinic',
    'pet',
    'pet-figure',
    'dating',
  ],
  '일·학습': [
    'file-tools',
    'translation',
    'dev',
    'edu',
    'career',
    'productivity',
    'part-time-gig',
    'language-learning',
    'review-campaign',
  ],
  '여행·교통': ['maps', 'travel', 'mobility', 'auto', 'camping-outdoor'],
  '쇼핑·외식': [
    'living-shopping',
    'grocery',
    'food-delivery',
    'secondhand',
    'fashion-beauty',
    'open-market',
    'restaurant-reservation',
  ],
  '금융·주거': ['finance', 'investment', 'insurance', 'real-estate'],
  '취미·문화': [
    'ticket',
    'news-media',
    'hobby',
    'community',
    'culture',
    'figure-toy',
    'kpop-fandom',
    'gaming-esports',
    'custom-keyboard',
  ],
};

export function DiscoverCategoryNav({
  categories,
  sites,
}: {
  categories: SiteCategory[];
  sites: Site[];
}) {
  const cards = categories.map(({ slug, name, color }) => {
    const entries = sites.filter((site) => site.categorySlug === slug);
    const examples = entries
      .slice(0, 2)
      .map((site) => site.name)
      .join(' · ');
    return {
      slug,
      card: (
        <Link
          href={`/discover/${slug}`}
          prefetch={false}
          className="group focus-visible:ring-ring hover:border-primary/40 flex h-full flex-col gap-2 rounded-xl border border-slate-200 bg-white p-3 transition-colors outline-none focus-visible:ring-2 sm:p-4"
        >
          <div className="flex flex-wrap items-center gap-2">
            <span
              aria-hidden
              className="flex size-9 shrink-0 items-center justify-center rounded-xl"
              style={{ backgroundColor: `${color}15`, color }}
            >
              <DiscoverCategoryIcon
                categorySlug={slug}
                className="size-5"
                strokeWidth={1.85}
              />
            </span>
            <h3 className="group-hover:text-primary order-last w-full text-[15px] leading-snug font-bold tracking-tight [overflow-wrap:anywhere] break-keep sm:order-none sm:w-auto sm:flex-1 sm:text-base">
              {name}
            </h3>
            <span className="ml-auto text-xs text-slate-500">
              <span className="sr-only">사이트 </span>
              {entries.length}개
            </span>
          </div>
          {examples && (
            <p className="truncate text-xs text-slate-600 sm:text-sm">
              {examples}
            </p>
          )}
        </Link>
      ),
    };
  });
  return <CategoryBrowser groups={groups} cards={cards} compact />;
}
