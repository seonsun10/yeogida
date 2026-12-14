'use client';

import { BookOpen, ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { useLayoutEffect, useMemo, useRef, useState } from 'react';
import type { Guide } from '@/lib/guides';
import { localeHref, type Locale } from '@/lib/i18n';

const SETTLE_DELAY_MS = 120;

type HeroGuideCarouselDict = {
  prevGuide: string;
  nextGuide: string;
  goToGuideTemplate: string;
};

export function HeroGuideCarousel({
  guides,
  lang,
  dict,
}: {
  guides: Pick<Guide, 'slug' | 'title'>[];
  lang: Locale;
  dict: HeroGuideCarouselDict;
}) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const settleTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [activeExtIndex, setActiveExtIndex] = useState(1);

  // 앞뒤에 첫/마지막 슬라이드를 하나씩 복제해두면, 경계에서 스크롤이 끝난 뒤
  // 애니메이션 없이 반대쪽 실제 슬라이드로 순간이동시켜 무한 루프처럼 보이게 만들 수 있다.
  const items = useMemo(
    () =>
      guides.length > 1
        ? [guides[guides.length - 1], ...guides, guides[0]]
        : guides,
    [guides],
  );
  const length = guides.length;
  const realIndex = (((activeExtIndex - 1) % length) + length) % length;

  useLayoutEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollLeft = el.clientWidth;
    return () => {
      if (settleTimeoutRef.current) clearTimeout(settleTimeoutRef.current);
    };
  }, []);

  const scrollToExt = (extIndex: number, smooth = true) => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollTo({
      left: extIndex * el.clientWidth,
      behavior: smooth ? 'smooth' : 'auto',
    });
  };

  const handleScroll = () => {
    const el = scrollerRef.current;
    if (!el || el.clientWidth === 0) return;
    const idx = Math.round(el.scrollLeft / el.clientWidth);
    setActiveExtIndex(idx);

    if (settleTimeoutRef.current) clearTimeout(settleTimeoutRef.current);
    settleTimeoutRef.current = setTimeout(() => {
      if (idx === 0) {
        el.scrollLeft = length * el.clientWidth;
        setActiveExtIndex(length);
      } else if (idx === length + 1) {
        el.scrollLeft = el.clientWidth;
        setActiveExtIndex(1);
      }
    }, SETTLE_DELAY_MS);
  };

  if (!length) return null;
  const label = lang === 'ko' ? '추천 가이드' : 'Featured guides';
  return (
    <section
      aria-label={label}
      className="grid grid-cols-[1fr_auto] items-center gap-x-3 border-b border-slate-200 py-3 sm:grid-cols-[auto_1fr_auto] sm:gap-x-6 sm:py-4"
    >
      <h2 className="text-primary flex items-center gap-2 text-sm font-bold">
        <BookOpen aria-hidden="true" className="size-[18px]" />
        {label}
      </h2>
      <div
        ref={scrollerRef}
        onScroll={handleScroll}
        className="no-scrollbar col-span-2 row-start-2 flex min-w-0 snap-x snap-mandatory overflow-x-auto sm:col-span-1 sm:col-start-2 sm:row-start-1 sm:border-l sm:border-slate-200"
      >
        {items.map((guide, i) => {
          const duplicate = length > 1 && (i === 0 || i === length + 1);
          return (
            <Link
              key={`${guide.slug}-${i}`}
              href={localeHref(lang, `/guides/${guide.slug}`)}
              aria-hidden={duplicate || undefined}
              tabIndex={
                !duplicate && (length === 1 || i === realIndex + 1) ? 0 : -1
              }
              className="group hover:text-primary focus-visible:ring-ring flex min-h-11 w-full shrink-0 snap-start items-center py-1 text-[15px] leading-relaxed font-medium text-slate-800 outline-none focus-visible:ring-2 focus-visible:ring-inset sm:px-5 sm:text-base"
            >
              <span className="text-balance [overflow-wrap:anywhere] break-keep">
                {guide.title}
              </span>
            </Link>
          );
        })}
      </div>
      <div className="flex items-center gap-1">
        <span
          className="focus-within:ring-ring relative mr-1 flex h-11 items-center gap-1 rounded text-sm text-slate-500 tabular-nums focus-within:ring-2"
        >
          <span className="font-semibold text-slate-900">{realIndex + 1}</span>
          / {length}
          <ChevronDown aria-hidden className="size-3.5" />
          <select
            aria-label={label}
            className="absolute inset-x-0 top-1/2 h-11 w-full -translate-y-1/2 cursor-pointer opacity-0"
            value={realIndex}
            onChange={(event) =>
              scrollToExt(Number(event.target.value) + 1, false)
            }
          >
            {guides.map((guide, index) => (
              <option key={guide.slug} value={index}>
                {dict.goToGuideTemplate.replace('{index}', String(index + 1))} ·{' '}
                {guide.title}
              </option>
            ))}
          </select>
        </span>
        {length > 1 &&
          ([-1, 1] as const).map((direction) => {
            const Icon = direction < 0 ? ChevronLeft : ChevronRight;
            return (
              <button
                key={direction}
                type="button"
                aria-label={direction < 0 ? dict.prevGuide : dict.nextGuide}
                onClick={() => scrollToExt(activeExtIndex + direction)}
                className="hover:text-primary focus-visible:ring-ring flex size-10 items-center justify-center rounded-full border border-slate-200 text-slate-600 hover:border-blue-200 hover:bg-blue-50 focus-visible:ring-2"
              >
                <Icon aria-hidden="true" className="size-4" />
              </button>
            );
          })}
      </div>
    </section>
  );
}
