import Link from 'next/link';
import { ArrowUpRight, BookOpen } from 'lucide-react';
import type { DiscoverGuide } from '@/lib/discover-guides';

export function DiscoverGuideLinks({
  guides,
  maxItems,
  compact = false,
}: {
  guides: DiscoverGuide[];
  maxItems?: number;
  compact?: boolean;
}) {
  if (!guides.length) return null;
  const visibleGuides = maxItems ? guides.slice(0, maxItems) : guides;

  return (
    <section className="flex flex-col gap-4">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <BookOpen aria-hidden className="text-primary size-4" />
          <h2 className="text-base font-bold sm:text-lg">사이트 선택 가이드</h2>
        </div>
        {maxItems && guides.length > maxItems && (
          <Link
            href="/discover/guides"
            className="text-primary focus-visible:ring-ring inline-flex min-h-11 items-center gap-1 rounded-sm text-sm font-medium underline-offset-4 hover:underline focus-visible:ring-2"
          >
            전체 보기
            <ArrowUpRight aria-hidden className="size-3.5" />
          </Link>
        )}
      </div>
      <div
        className={
          compact
            ? 'grid divide-y overflow-hidden rounded-lg border md:grid-cols-3 md:divide-x md:divide-y-0'
            : 'flex flex-col divide-y overflow-hidden rounded-lg border'
        }
      >
        {visibleGuides.map((guide) => (
          <Link
            key={guide.slug}
            href={`/discover/guides/${guide.slug}`}
            className={`focus-visible:ring-ring group bg-card hover:bg-accent/50 flex min-w-0 flex-col transition-colors outline-none focus-visible:ring-2 focus-visible:ring-inset ${
              compact
                ? 'gap-2 p-4 sm:justify-between sm:gap-3 sm:p-5'
                : 'gap-2 p-4'
            }`}
          >
            <div className="flex min-w-0 items-start justify-between gap-3">
              <h3 className="group-hover:text-primary text-[15px] leading-relaxed font-bold text-balance break-keep">
                {guide.title}
              </h3>
              <ArrowUpRight
                aria-hidden
                className="text-muted-foreground group-hover:text-primary size-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </div>
            <p
              className={`text-muted-foreground text-sm leading-relaxed ${
                compact ? 'hidden sm:line-clamp-2' : ''
              }`}
            >
              {guide.summary}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
