'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { buttonVariants } from '@/components/ui/button';
import { ReportButton } from '@/components/ReportButton';
import { ShareButton } from '@/components/ShareButton';
import { getCategoryStyle } from '@/lib/category-style';
import type { Dictionary } from '@/lib/dictionaries';
import { localeHref, type Locale } from '@/lib/i18n';
import { getServiceBadgeName, getServiceCostLabel } from '@/lib/service-badges';
import { getServiceLanguageName } from '@/lib/service-languages';
import { trackOutboundClick } from '@/lib/track';
import { deleteServiceThumbnail } from '@/app/[lang]/(main)/admin/actions';
import { ThumbnailUploadForm } from '@/app/[lang]/(main)/admin/ThumbnailUploadForm';
import type { Category, Service } from '@/types/service';

const IS_LOCAL_DEV = process.env.NODE_ENV === 'development';

export function ServiceDetail({
  service,
  category,
  lang,
  dict,
}: {
  service: Service;
  category?: Category;
  lang: Locale;
  dict: Dictionary['service'];
}) {
  const style = getCategoryStyle(service.categorySlug);
  const translation = service.i18n?.en;
  const isUnofficialTranslation =
    lang === 'en' && Boolean(translation) && !translation?.official;
  const hasConfirmedEnglishContact = service.supportLanguages?.some(
    (support) => support.language === 'en',
  );
  const showKoreanOnlyNotice =
    lang === 'en' && Boolean(translation) && !hasConfirmedEnglishContact;

  return (
    <article className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 flex-col gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {category && (
              <Link
                href={localeHref(lang, `/category/${category.slug}`)}
                className={`rounded-full px-2 py-0.5 text-xs font-medium hover:underline ${style.badge}`}
              >
                {category.name}
              </Link>
            )}
            {service.badges.map((badge) => (
              <Badge key={badge} variant="secondary">
                {getServiceBadgeName(badge, lang)}
              </Badge>
            ))}
          </div>
          <h1 className="text-2xl font-bold">{service.name}</h1>
          <p className="text-muted-foreground">{service.summary}</p>
          {(isUnofficialTranslation || showKoreanOnlyNotice) && (
            <div className="flex flex-col gap-1 rounded-md border border-dashed border-amber-400/60 bg-amber-50 p-3 text-xs text-amber-800 dark:bg-amber-950/20 dark:text-amber-300">
              {isUnofficialTranslation && (
                <p>{dict.unofficialTranslationNotice}</p>
              )}
              {showKoreanOnlyNotice && <p>{dict.koreanOnlyContactNotice}</p>}
            </div>
          )}
        </div>

        {service.thumbnail && (
          <div className="bg-muted/30 relative aspect-video w-full shrink-0 overflow-hidden rounded-lg border sm:w-56">
            <Image
              src={service.thumbnail}
              alt=""
              fill
              sizes="(min-width: 640px) 224px, 100vw"
              className="object-contain"
            />
          </div>
        )}
      </div>

      {IS_LOCAL_DEV && (
        <section className="flex flex-col gap-3 rounded-md border border-dashed border-amber-400 bg-amber-50 p-4 dark:bg-amber-950/20">
          <h2 className="text-sm font-semibold text-amber-700 dark:text-amber-400">
            썸네일 관리 (로컬 전용)
          </h2>
          {service.thumbnail && (
            <div className="flex flex-col gap-2">
              <div className="relative aspect-video w-48 overflow-hidden rounded-md border">
                <Image
                  src={service.thumbnail}
                  alt=""
                  fill
                  sizes="192px"
                  className="object-cover"
                />
              </div>
              <form action={deleteServiceThumbnail.bind(null, service.slug)}>
                <button
                  type="submit"
                  className="w-fit text-xs text-red-600 hover:underline"
                >
                  썸네일 삭제
                </button>
              </form>
            </div>
          )}
          {!service.thumbnail && (
            <p className="text-sm text-zinc-500">등록된 썸네일이 없습니다.</p>
          )}
          <ThumbnailUploadForm slug={service.slug} />
        </section>
      )}

      {service.images.length > 0 && (
        <div className="flex gap-3 overflow-x-auto pb-1">
          {service.images.map((image, index) => (
            <div
              key={image}
              className="relative aspect-video w-64 shrink-0 overflow-hidden rounded-md border"
            >
              <Image
                src={image}
                alt={`${service.name} 이미지 ${index + 1}`}
                fill
                sizes="256px"
                className="object-cover"
              />
            </div>
          ))}
        </div>
      )}

      <p className="text-foreground leading-relaxed">{service.description}</p>

      <dl className="bg-muted/30 grid grid-cols-1 gap-3 rounded-md border p-4 text-sm sm:grid-cols-2">
        <div>
          <dt className="text-muted-foreground">{dict.hours}</dt>
          <dd>{service.hours}</dd>
        </div>
        <div>
          <dt className="text-muted-foreground">{dict.cost}</dt>
          <dd>{getServiceCostLabel(service, lang, dict)}</dd>
        </div>
        <div>
          <dt className="text-muted-foreground">{dict.source}</dt>
          <dd>{service.source}</dd>
        </div>
        <div>
          <dt className="text-muted-foreground">
            {lang === 'en' ? 'Information checked' : '등록 정보 확인일'}
          </dt>
          <dd>
            <time dateTime={service.lastVerified}>{service.lastVerified}</time>
          </dd>
        </div>
      </dl>

      {service.supportLanguages && service.supportLanguages.length > 0 && (
        <div className="flex flex-col gap-1.5">
          <span className="text-muted-foreground text-sm">
            {dict.languageSupport}
          </span>
          <div className="flex flex-wrap gap-2">
            {service.supportLanguages.map((support) => (
              <a
                key={support.language}
                href={support.evidenceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:border-primary/40 hover:text-foreground focus-visible:ring-ring/50 rounded-full border px-2.5 py-0.5 text-xs font-medium transition-colors outline-none focus-visible:ring-3"
              >
                {getServiceLanguageName(support.language, lang)}
              </a>
            ))}
          </div>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-2">
        <a
          href={service.url}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackOutboundClick(service)}
          className={buttonVariants({ size: 'lg', className: 'w-fit' })}
        >
          {dict.visit}
        </a>
        <ShareButton title={service.name} text={service.summary} />
        <ReportButton serviceSlug={service.slug} />
      </div>
    </article>
  );
}
