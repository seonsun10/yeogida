'use client';

import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowUpRight, SearchIcon } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { createSearchIndex, type SearchItem } from '@/lib/search';
import { cn } from '@/lib/utils';

export function SearchBar({
  items,
  label,
  placeholder,
  prominent = false,
}: {
  items: SearchItem[];
  label: string;
  placeholder: string;
  prominent?: boolean;
}) {
  const router = useRouter();
  const listboxId = useId();
  const listRef = useRef<HTMLUListElement>(null);
  const [query, setQuery] = useState('');
  const [focused, setFocused] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const search = useMemo(() => createSearchIndex(items), [items]);
  const results = useMemo(() => search(query), [search, query]);
  const isOpen = focused && query.trim().length > 0;
  const activeOptionId =
    isOpen && results[activeIndex]
      ? `${listboxId}-option-${activeIndex}`
      : undefined;

  useEffect(() => {
    if (activeOptionId)
      document
        .getElementById(activeOptionId)
        ?.scrollIntoView({ block: 'nearest' });
    else listRef.current?.scrollTo(0, 0);
  }, [activeOptionId, query]);

  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (!isOpen || event.nativeEvent.isComposing) return;
    if (event.key === 'ArrowDown' && results.length > 0) {
      event.preventDefault();
      setActiveIndex((index) => (index + 1) % results.length);
    } else if (event.key === 'ArrowUp' && results.length > 0) {
      event.preventDefault();
      setActiveIndex((index) => (index <= 0 ? results.length - 1 : index - 1));
    } else if (event.key === 'Enter') {
      const selected = results[Math.max(activeIndex, 0)];
      if (selected) {
        event.preventDefault();
        router.push(selected.href);
      }
    } else if (event.key === 'Escape') {
      setQuery('');
      setActiveIndex(-1);
    }
  }

  return (
    <div
      onFocus={() => setFocused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setFocused(false);
          setActiveIndex(-1);
        }
      }}
      className="relative z-10 w-full max-w-2xl"
    >
      <SearchIcon
        aria-hidden
        className="text-primary pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2"
      />
      <Input
        type="search"
        placeholder={placeholder}
        value={query}
        onChange={(event) => {
          setQuery(event.target.value);
          setActiveIndex(-1);
        }}
        onKeyDown={handleKeyDown}
        aria-label={label}
        role="combobox"
        aria-expanded={isOpen}
        aria-controls={isOpen ? listboxId : undefined}
        aria-autocomplete="list"
        aria-activedescendant={activeOptionId}
        autoComplete="off"
        className={cn(
          'bg-card h-12 rounded-lg pr-3 pl-12 text-base shadow-none placeholder:text-slate-500 focus-visible:ring-2 md:text-base',
          prominent &&
            'border-primary/75 focus-visible:border-primary h-14 rounded-xl border-2 lg:h-16',
        )}
      />
      {isOpen && (
        <div className="bg-popover absolute mt-2 w-full overflow-hidden rounded-xl border shadow-lg">
          <p
            role="status"
            className="text-muted-foreground bg-muted/60 px-4 py-2 text-xs font-medium"
          >
            {results.length
              ? `검색 결과 ${results.length}건`
              : '검색 결과가 없어요. 더 짧은 단어로 검색해 보세요.'}
          </p>
          <ul
            ref={listRef}
            id={listboxId}
            role="listbox"
            aria-label="검색 결과"
            className="max-h-[min(23rem,45dvh)] divide-y overflow-y-auto overscroll-contain"
          >
            {results.map((item, index) => (
              <li key={item.href} role="presentation">
                <Link
                  id={`${listboxId}-option-${index}`}
                  role="option"
                  aria-selected={index === activeIndex}
                  href={item.href}
                  prefetch={false}
                  tabIndex={-1}
                  className="hover:bg-accent aria-selected:bg-accent flex items-center gap-3 px-4 py-3"
                >
                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-baseline gap-x-2 text-sm font-semibold">
                      {item.name}
                      <span className="text-primary text-xs font-medium">
                        {item.isCategory ? '카테고리' : item.category}
                      </span>
                    </span>
                    <span className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-600">
                      {item.summary}
                    </span>
                  </span>
                  <ArrowUpRight
                    aria-hidden
                    className="text-muted-foreground size-4 shrink-0"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
