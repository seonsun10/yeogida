import { CategoryBrowser } from '@/components/CategoryBrowser';
import Link from 'next/link';
import { getCategoryStyle } from '@/lib/category-style';
import { Card } from '@/components/ui/card';
import { localeHref, type Locale } from '@/lib/i18n';
import { resolveCategoryForLocale } from '@/lib/services';
import type { Category } from '@/types/service';

const topics = [
  ['건강·안전', 'Health & safety', ['health', 'emergency', 'safety-check']],
  [
    '가족·복지',
    'Family & welfare',
    ['family', 'senior-welfare', 'disability-welfare', 'veterans', 'pet'],
  ],
  [
    '생활·주거',
    'Daily life & housing',
    [
      'housing',
      'transport',
      'life-admin-tips',
      'env-energy',
      'agriculture-rural',
    ],
  ],
  [
    '돈·일자리',
    'Money & jobs',
    ['tax-finance', 'insurance', 'employment-startup', 'consumer'],
  ],
  [
    '법률·행정',
    'Law & government',
    ['legal-admin', 'immigration', 'public-data', 'rights-remedy'],
  ],
  ['교육·여가', 'Education & leisure', ['lifelong-edu', 'culture-leisure']],
] as const;

export function CategoryNav({
  categories,
  lang,
  serviceCounts,
  serviceCountTemplate,
}: {
  categories: Category[];
  lang: Locale;
  serviceCounts: Record<string, number>;
  serviceCountTemplate: string;
}) {
  const groups = Object.fromEntries(
    topics.map(([ko, en, slugs]) => [lang === 'ko' ? ko : en, [...slugs]]),
  );
  const cards = categories.map((rawCategory) => {
    const category = resolveCategoryForLocale(rawCategory, lang);
    const { icon: Icon, chip } = getCategoryStyle(category.slug);
    const count = serviceCounts[category.slug] ?? 0;
    return {
      slug: category.slug,
      card: (
        <Link
          prefetch={false}
          href={localeHref(lang, `/category/${category.slug}`)}
          className="focus-visible:ring-ring group block h-full rounded-lg outline-none focus-visible:ring-2"
        >
          <Card className="group-hover:border-primary/40 h-full gap-2 rounded-lg border border-slate-200 p-3.5 shadow-none ring-0 transition-colors sm:gap-3 sm:p-5">
            <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
              <span
                className={`inline-flex size-9 shrink-0 items-center justify-center rounded-xl sm:size-10 ${chip}`}
              >
                <Icon
                  aria-hidden="true"
                  strokeWidth={1.85}
                  className="size-[22px]"
                />
              </span>
              <h3 className="group-hover:text-primary order-last w-full text-[15px] font-bold tracking-tight [overflow-wrap:anywhere] break-keep text-slate-900 min-[360px]:text-base sm:order-none sm:w-auto sm:flex-1 sm:text-lg">
                {category.name}
              </h3>
              <span className="ml-auto text-xs text-slate-500">
                <span className="max-[380px]:sr-only">
                  {serviceCountTemplate.replace('{count}', String(count))}
                </span>
                <span className="min-[380px]:hidden" aria-hidden>
                  {count}
                  {lang === 'ko' ? '개' : ''}
                </span>
              </span>
            </div>
            <p className="hidden text-sm leading-relaxed break-keep text-slate-600 sm:line-clamp-2">
              {category.description}
            </p>
          </Card>
        </Link>
      ),
    };
  });
  return (
    <CategoryBrowser groups={groups} cards={cards} english={lang === 'en'} />
  );
}
