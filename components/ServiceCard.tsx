import { DirectoryThumbnail } from '@/components/DirectoryThumbnail';
import { ChevronRight, Clock3 } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { getCategoryStyle } from '@/lib/category-style';
import { DEFAULT_LOCALE, localeHref, type Locale } from '@/lib/i18n';
import { getServiceBadgeName, getServiceCostLabel } from '@/lib/service-badges';
import { getCategoryBySlug, resolveCategoryForLocale } from '@/lib/services';
import type { Dictionary } from '@/lib/dictionaries';
import type { Service } from '@/types/service';

export function ServiceCard({
  service,
  hideCategoryBadge = false,
  inGuide = false,
  lang = DEFAULT_LOCALE,
  dict,
}: {
  service: Service;
  hideCategoryBadge?: boolean;
  inGuide?: boolean;
  lang?: Locale;
  dict: Dictionary['service'];
}) {
  const rawCategory = getCategoryBySlug(service.categorySlug);
  const category = rawCategory
    ? resolveCategoryForLocale(rawCategory, lang)
    : undefined;
  const style = getCategoryStyle(service.categorySlug);
  const Icon = style.icon;
  const thumbnail = service.thumbnail || service.images[0];

  const image = thumbnail ? (
    <DirectoryThumbnail src={thumbnail} />
  ) : (
    <div
      className={`flex size-14 shrink-0 items-center justify-center rounded-xl ${style.chip}`}
    >
      <Icon aria-hidden className="size-7" />
    </div>
  );
  const badges = (
    <div className="flex min-w-0 flex-wrap items-center gap-1.5 empty:hidden">
      {category && !hideCategoryBadge && (
        <span
          className={`inline-flex w-fit max-w-full rounded-xl px-2 py-0.5 text-xs font-medium [overflow-wrap:anywhere] break-keep ${style.badge}`}
        >
          {category.name}
        </span>
      )}
      {service.badges
        .filter((badge) => badge !== '무료')
        .map((badge) => (
          <Badge key={badge} variant="secondary">
            {getServiceBadgeName(badge, lang)}
          </Badge>
        ))}
    </div>
  );
  const name = (
    <h3 className="group-hover:text-primary min-w-0 text-base leading-snug font-bold tracking-tight text-balance break-keep sm:text-lg">
      {service.name}
    </h3>
  );
  const summary = (
    <p className="text-sm leading-relaxed break-keep text-slate-600">
      {service.summary}
    </p>
  );
  const hours = (
    <p className="flex min-w-0 items-start gap-1.5">
      <Clock3
        aria-hidden="true"
        className="mt-1 size-3.5 shrink-0 text-slate-400"
      />
      {service.hours}
    </p>
  );
  const provider = (
    <p>
      <span className="sr-only">{dict.source} </span>
      {service.source}
    </p>
  );
  const cost = (
    <p className="font-medium text-slate-900">
      <span className="sr-only">{dict.cost} </span>
      {getServiceCostLabel(service, lang, dict)}
    </p>
  );

  return (
    <Link
      href={localeHref(lang, `/service/${service.slug}`)}
      className={cn(
        'group focus-visible:ring-ring block min-w-0 rounded-xl [overflow-wrap:anywhere] outline-none focus-visible:ring-2',
        inGuide ? 'p-4 hover:bg-slate-50 sm:p-5' : 'h-full',
      )}
    >
      {inGuide ? (
        <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-3 gap-y-2 sm:gap-x-4">
          <div className="sm:row-span-3 sm:self-start">{image}</div>
          <div className="contents sm:flex sm:min-w-0 sm:flex-wrap sm:items-center sm:gap-x-3 sm:gap-y-1.5">
            {name}
            <div className="col-span-full min-w-0">{badges}</div>
          </div>
          <ChevronRight
            aria-hidden
            className="group-hover:text-primary col-start-3 row-start-1 size-4 text-slate-400 sm:row-span-3"
          />

          <div className="col-span-full sm:col-span-1 sm:col-start-2">
            {summary}
          </div>
          <div className="col-span-full flex flex-wrap items-baseline gap-x-4 gap-y-1 text-[13px] leading-relaxed text-slate-600 sm:col-span-1 sm:col-start-2">
            {provider}
            {hours}
            {cost}
          </div>
        </div>
      ) : (
        <Card className="group-hover:border-primary/40 h-full gap-3 rounded-lg border border-slate-200 shadow-none ring-0 transition-colors sm:[--card-spacing:--spacing(5)]">
          <CardHeader className="flex items-center gap-3">
            {image}
            <div className="flex min-w-0 flex-1 flex-col gap-1.5">
              {badges}
              {name}
            </div>
          </CardHeader>
          <CardContent className="flex flex-1 flex-col gap-3">
            {summary}
            <div className="mt-auto flex flex-col gap-2 border-t border-slate-100 pt-3 text-[13px] leading-relaxed text-slate-600">
              {hours}
              <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                {provider}
                {cost}
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </Link>
  );
}
