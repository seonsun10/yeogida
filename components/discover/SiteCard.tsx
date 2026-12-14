import { DirectoryThumbnail } from '@/components/DirectoryThumbnail';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { DiscoverCategoryIcon } from '@/lib/discover-icons';
import { getSiteCategoryBySlug } from '@/lib/sites';
import type { Site } from '@/types/site';

export function SiteCard({
  site,
  hideCategoryBadge = false,
}: {
  site: Site;
  hideCategoryBadge?: boolean;
}) {
  const category = getSiteCategoryBySlug(site.categorySlug);
  const accentColor = category?.color ?? 'var(--primary)';
  const thumbnail = site.thumbnail || site.images[0];

  return (
    <Link
      href={`/discover/site/${site.slug}`}
      className="group focus-visible:ring-ring/50 block h-full rounded-sm outline-none focus-visible:ring-3"
    >
      <Card className="group-hover:border-primary/40 h-full gap-3 rounded-lg border shadow-none ring-0 transition-colors sm:[--card-spacing:--spacing(5)]">
        <CardHeader className="flex items-center gap-3">
          {thumbnail ? (
            <DirectoryThumbnail src={thumbnail} />
          ) : (
            <DiscoverCategoryIcon
              categorySlug={site.categorySlug}
              aria-hidden
              className="size-10 shrink-0"
              style={{ color: accentColor }}
            />
          )}
          <div className="flex min-w-0 flex-1 flex-col gap-1.5">
            <div className="flex flex-wrap items-center gap-1.5 empty:hidden">
              {category && !hideCategoryBadge && (
                <Badge variant="secondary">{category.name}</Badge>
              )}
              {site.badges.map((badge) => (
                <Badge key={badge} variant="outline">
                  {badge}
                </Badge>
              ))}
            </div>

            <h3 className="group-hover:text-primary text-base leading-snug font-bold tracking-tight [overflow-wrap:anywhere] break-keep sm:text-lg">
              {site.name}
            </h3>
            {site.source !== site.name && (
              <p className="text-muted-foreground text-xs [overflow-wrap:anywhere]">
                {site.source}
              </p>
            )}
          </div>
          <ArrowUpRight
            aria-hidden
            className="text-muted-foreground group-hover:text-primary size-4 shrink-0 self-start"
          />
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground text-sm leading-relaxed [overflow-wrap:anywhere] break-keep">
            {site.summary}
          </p>
        </CardContent>
      </Card>
    </Link>
  );
}
