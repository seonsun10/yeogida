import Link from 'next/link';
import { getCategoryStyle } from '@/lib/category-style';
import { Card } from '@/components/ui/card';
import { localeHref, type Locale } from '@/lib/i18n';
import { resolveCategoryForLocale } from '@/lib/services';
import type { Category } from '@/types/service';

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
  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-3 lg:gap-4">
      {categories.map((rawCategory) => {
        const category = resolveCategoryForLocale(rawCategory, lang);
        const { icon: Icon, chip } = getCategoryStyle(category.slug);
        const count = serviceCounts[category.slug] ?? 0;
        return (
          <Link
            key={category.slug}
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
        );
      })}
    </div>
  );
}
