'use client';

import { useEffect, useId, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { SearchIcon } from 'lucide-react';
import { Input } from '@/components/ui/input';
import {
  createSiteSearchIndex,
  searchSites,
  type SiteSearchItem,
} from '@/lib/site-search';

const VISIBLE_RESULTS = 6;

export function DiscoverSearchBar({ sites }: { sites: SiteSearchItem[] }) {
  const router = useRouter();
  const listboxId = useId();
  const [query, setQuery] = useState('');
  const [focused, setFocused] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  const searchIndex = useMemo(() => createSiteSearchIndex(sites), [sites]);
  const results = useMemo(() => {
    if (!query.trim()) return [];
    return searchSites(searchIndex, query);
  }, [searchIndex, query]);

  const isOpen = focused && query.trim().length > 0;
  const activeOptionId =
    activeIndex >= 0 && activeIndex < results.length
      ? `${listboxId}-option-${activeIndex}`
      : undefined;

  useEffect(() => {
    if (!activeOptionId) return;
    document
      .getElementById(activeOptionId)
      ?.scrollIntoView({ block: 'nearest' });
  }, [activeOptionId]);

  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (!isOpen) return;

    if (event.key === 'ArrowDown' && results.length) {
      event.preventDefault();
      setActiveIndex((index) => (index + 1) % results.length);
    } else if (event.key === 'ArrowUp' && results.length) {
      event.preventDefault();
      setActiveIndex((index) => (index <= 0 ? results.length - 1 : index - 1));
    } else if (event.key === 'Enter') {
      const selectedIndex = Math.max(0, activeIndex);
      if (results[selectedIndex]) {
        event.preventDefault();
        router.push(`/discover/site/${results[selectedIndex].slug}`);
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
      className="relative z-10 w-full max-w-xl"
    >
      <SearchIcon className="text-primary pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2" />
      <Input
        type="search"
        placeholder="찾는 사이트를 검색해보세요"
        value={query}
        onChange={(event) => {
          setQuery(event.target.value);
          setActiveIndex(-1);
        }}
        onKeyDown={handleKeyDown}
        onClick={() => setFocused(true)}
        aria-label="사이트 검색"
        role="combobox"
        aria-expanded={isOpen}
        aria-controls={isOpen && results.length ? listboxId : undefined}
        aria-autocomplete="list"
        aria-activedescendant={activeOptionId}
        autoComplete="off"
        className="border-primary/65 bg-card focus-visible:border-primary h-14 rounded-xl border-2 pr-4 pl-12 text-base shadow-none focus-visible:ring-2 md:text-base"
      />
      <p role="status" className="sr-only">
        {isOpen &&
          (results.length > 0
            ? `검색 결과 ${results.length}건`
            : '검색 결과가 없어요')}
      </p>
      {isOpen && (
        <div className="border-border bg-popover absolute z-10 mt-2 w-full rounded-sm border shadow-lg">
          {results.length > 0 ? (
            <ul
              id={listboxId}
              role="listbox"
              aria-label="검색 결과"
              className="divide-y overflow-y-auto overscroll-contain"
              style={{ maxHeight: `min(${VISIBLE_RESULTS * 3.75}rem, 45dvh)` }}
            >
              {results.map((site, index) => (
                <li key={site.id} role="presentation">
                  <Link
                    id={`${listboxId}-option-${index}`}
                    role="option"
                    aria-selected={index === activeIndex}
                    href={`/discover/site/${site.slug}`}
                    tabIndex={-1}
                    className={`hover:bg-accent block px-4 py-3 ${
                      index === activeIndex ? 'bg-accent' : ''
                    }`}
                  >
                    <p className="text-sm font-medium">{site.name}</p>
                    <p className="text-muted-foreground text-xs">
                      {site.summary}
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-muted-foreground px-4 py-3 text-sm">
              검색 결과가 없어요. 다른 검색어로 시도해보세요.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
