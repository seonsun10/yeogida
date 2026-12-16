'use client';

import { useId, useState, type ReactNode } from 'react';
import { cn } from '@/lib/utils';

export function CategoryBrowser({
  groups,
  cards,
  english = false,
  compact = false,
}: {
  groups: Record<string, string[]>;
  cards: { slug: string; card: ReactNode }[];
  english?: boolean;
  compact?: boolean;
}) {
  const [selection, setSelection] = useState('');
  const id = useId();
  const visible = selection
    ? cards.filter(({ slug }) => groups[selection].includes(slug))
    : cards;
  return (
    <div className="flex flex-col gap-4">
      <div
        role="group"
        aria-label={
          english ? 'Filter categories by topic' : '주제별 카테고리 선택'
        }
        className="flex flex-wrap gap-1.5 sm:gap-2"
      >
        {['', ...Object.keys(groups)].map((key) => (
          <button
            type="button"
            key={key}
            aria-pressed={key === selection}
            aria-controls={id}
            onClick={() => setSelection(key)}
            className={cn(
              'focus-visible:ring-ring min-h-10 cursor-pointer rounded-full border px-3 text-sm font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-offset-2 sm:px-4',
              key === selection
                ? 'bg-primary text-primary-foreground border-primary'
                : 'hover:border-primary/50 hover:text-primary border-slate-200 bg-white text-slate-700',
            )}
          >
            {key || (english ? 'All' : '전체')}
            {!key && (
              <span className="ml-1 text-xs tabular-nums">{cards.length}</span>
            )}
          </button>
        ))}
      </div>
      <p role="status" className="sr-only">
        {english
          ? `${visible.length} categories`
          : `카테고리 ${visible.length}개`}
      </p>
      <div
        id={id}
        className={cn(
          'grid grid-cols-2 gap-2.5 sm:gap-3',
          compact ? 'sm:grid-cols-3 lg:grid-cols-4' : 'lg:grid-cols-3 lg:gap-4',
        )}
      >
        {visible.map(({ slug, card }) => (
          <div key={slug} className="min-w-0">
            {card}
          </div>
        ))}
      </div>
    </div>
  );
}
