'use client';

import Link from 'next/link';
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
    <section className="flex min-w-0 flex-col gap-4 border-t pt-6">
      <h2 className="text-lg font-bold">
        {english ? 'Compare services' : '같은 분야에서 비교하기'}
      </h2>
      {alternatives.length > 1 && (
        <label className="flex flex-col gap-2 text-sm sm:flex-row sm:items-center">
          <span className="shrink-0">
            {english ? 'Compare with' : '비교할 대상'}
          </span>
          <select
            className="bg-background focus-visible:ring-ring min-h-11 max-w-full min-w-0 truncate rounded-md border px-3 focus-visible:ring-2"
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
      <div className="overflow-hidden rounded-lg border" aria-live="polite">
        <table className="w-full table-fixed text-left text-sm leading-relaxed [overflow-wrap:anywhere]">
          <caption className="sr-only">
            {english ? 'Comparison' : '항목별 비교'}
          </caption>
          <thead className="bg-muted/40">
            <tr>
              <th
                scope="col"
                className={
                  english
                    ? 'w-20 p-2 sm:w-24 sm:p-3'
                    : 'w-14 p-2 sm:w-20 sm:p-3'
                }
              >
                {english ? 'Item' : '항목'}
              </th>
              <th scope="col" className="p-2 sm:p-3">
                {current.name}
              </th>
              <th scope="col" className="p-2 sm:p-3">
                <Link
                  className="text-primary underline underline-offset-4"
                  href={other.href}
                >
                  {other.name}
                </Link>
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map(
              ([label, left, right]) =>
                left &&
                right && (
                  <tr key={label} className="border-t align-top">
                    <th
                      scope="row"
                      className="text-muted-foreground p-2 font-medium sm:p-3"
                    >
                      {label}
                    </th>
                    <td className="p-2 sm:p-3">{left}</td>
                    <td className="p-2 sm:p-3">{right}</td>
                  </tr>
                ),
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
