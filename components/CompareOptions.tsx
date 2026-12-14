'use client';

import Link from 'next/link';
import { ArrowRight, Scale } from 'lucide-react';
import { useState } from 'react';

type Option = {
  name: string;
  href: string;
  summary: string;
  source: string;
  hours?: string;
  cost?: string;
};

export function CompareOptions({
  current,
  alternatives,
  english = false,
}: {
  current: Option;
  alternatives: Option[];
  english?: boolean;
}) {
  const [selected, setSelected] = useState('');
  const other =
    alternatives.find((item) => item.href === selected) ?? alternatives[0];
  if (!other) return null;
  const rows = [
    [english ? 'Purpose' : '용도', current.summary, other.summary],
    [english ? 'Provider' : '운영', current.source, other.source],
    [english ? 'Hours' : '시간', current.hours, other.hours],
    [english ? 'Cost' : '비용', current.cost, other.cost],
  ];

  return (
    <section className="border-t pt-8">
      <div className="bg-muted/20 overflow-hidden rounded-lg border">
        <div className="bg-background flex flex-col gap-3 border-b p-4 sm:grid sm:grid-cols-2 sm:items-center">
          <div className="flex items-center gap-2 break-keep">
            <span className="bg-primary/10 text-primary flex size-8 items-center justify-center rounded-full">
              <Scale aria-hidden="true" className="size-4" />
            </span>
            <div>
              <h2 className="text-base font-bold">
                {english ? 'Compare services' : '같은 분야에서 비교하기'}
              </h2>
              <p className="text-muted-foreground text-xs">
                {english
                  ? 'See the differences before you choose.'
                  : '내 상황에 맞는 기준을 나란히 확인하세요.'}
              </p>
            </div>
          </div>
          {alternatives.length > 1 && (
            <label className="text-muted-foreground flex min-w-0 items-center gap-2 text-sm">
              <span className="sr-only">
                {english ? 'Compare with' : '비교할 대상'}
              </span>
              <select
                className="border-input bg-background text-foreground focus-visible:ring-ring h-11 w-full max-w-full min-w-0 truncate rounded-md border px-3 pr-8 text-sm focus-visible:ring-2"
                value={other.href}
                onChange={(event) => setSelected(event.target.value)}
              >
                {alternatives.map((item) => (
                  <option key={item.href} value={item.href}>
                    {item.name}
                  </option>
                ))}
              </select>
            </label>
          )}
        </div>
        <div className="bg-border grid grid-cols-2 gap-px" aria-live="polite">
          <div className="bg-background px-4 py-3">
            <p className="text-muted-foreground text-xs">
              {english ? 'Currently viewing' : '현재 보고 있는 서비스'}
            </p>
            <p className="mt-1 text-sm font-bold break-words">{current.name}</p>
          </div>
          <div className="bg-background px-4 py-3">
            <p className="text-muted-foreground text-xs">
              {english ? 'Compare with' : '비교할 서비스'}
            </p>
            <Link
              className="text-primary mt-1 inline-flex text-sm font-bold break-words underline-offset-4 hover:underline"
              href={other.href}
            >
              {other.name}
              <ArrowRight
                aria-hidden="true"
                className="mt-0.5 ml-1 size-3.5 shrink-0"
              />
            </Link>
          </div>
        </div>
        <dl className="bg-background" aria-live="polite">
          {rows.map(
            ([label, left, right]) =>
              left &&
              right && (
                <div key={label} className="border-b px-4 py-3 last:border-b-0">
                  <dt className="text-muted-foreground mb-2 text-xs font-medium">
                    {label}
                  </dt>
                  <dd className="grid grid-cols-2 text-sm leading-relaxed [overflow-wrap:anywhere] break-keep">
                    <span className="pr-4">{left}</span>
                    <span className="border-l pl-4">{right}</span>
                  </dd>
                </div>
              ),
          )}
        </dl>
      </div>
    </section>
  );
}
