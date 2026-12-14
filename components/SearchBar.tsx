'use client';

import { useEffect, useId, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { SearchIcon } from 'lucide-react';
import { Input } from '@/components/ui/input';
import {
  createServiceSearchIndex,
  searchServices,
  type ServiceSearchItem,
} from '@/lib/search';

const VISIBLE_RESULTS = 6;

export function SearchBar({
  services,
  label,
  prominent = false,
}: {
  services: ServiceSearchItem[];
  label?: string;
  prominent?: boolean;
}) {
  const router = useRouter();
  const listboxId = useId();
  const inputId = useId();
  const [query, setQuery] = useState('');
  const [focused, setFocused] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  const searchIndex = useMemo(
    () => createServiceSearchIndex(services),
    [services],
  );
  const results = useMemo(() => {
    if (!query.trim()) return [];
    return searchServices(searchIndex, query);
  }, [searchIndex, query]);

  const isOpen = focused && query.trim().length > 0;
  const activeOptionId =
    activeIndex >= 0 && activeIndex < results.length
      ? `${listboxId}-option-${activeIndex}`
      : undefined;

  // 화살표 키로 이동한 옵션이 스크롤 영역 밖에 있어도 항상 보이도록 강제로 스크롤한다.
  useEffect(() => {
    if (!activeOptionId) return;
    document
      .getElementById(activeOptionId)
      ?.scrollIntoView({ block: 'nearest' });
  }, [activeOptionId]);

  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (!isOpen) return;

    if (event.key === 'ArrowDown' && results.length > 0) {
      event.preventDefault();
      setActiveIndex((index) => (index + 1) % results.length);
    } else if (event.key === 'ArrowUp' && results.length > 0) {
      event.preventDefault();
      setActiveIndex((index) => (index <= 0 ? results.length - 1 : index - 1));
    } else if (event.key === 'Enter') {
      const selectedIndex = activeIndex >= 0 ? activeIndex : 0;
      if (results[selectedIndex]) {
        event.preventDefault();
        router.push(`/service/${results[selectedIndex].slug}`);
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
      {label && !prominent && (
        <label htmlFor={inputId} className="mb-2 block text-sm font-medium">
          {label}
        </label>
      )}
      <div className="relative">
        <SearchIcon
          aria-hidden="true"
          className={
            prominent
              ? 'text-primary pointer-events-none absolute top-1/2 left-5 size-6 -translate-y-1/2'
              : 'text-muted-foreground pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2'
          }
        />
        <Input
          id={inputId}
          type="search"
          placeholder="야간 약국, 법률 상담 등 검색"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setActiveIndex(-1);
          }}
          onKeyDown={handleKeyDown}
          onClick={() => setFocused(true)}
          aria-label={label ?? '서비스 검색'}
          role="combobox"
          aria-expanded={isOpen}
          aria-controls={isOpen && results.length > 0 ? listboxId : undefined}
          aria-autocomplete="list"
          aria-activedescendant={activeOptionId}
          autoComplete="off"
          className={
            prominent
              ? 'focus-visible:border-primary h-14 rounded-xl border-2 border-blue-500 bg-white pr-4 pl-14 text-base placeholder:text-slate-500 focus-visible:ring-blue-200 md:text-base lg:h-16'
              : 'bg-background h-12 rounded-lg border pl-11 text-base shadow-none focus-visible:ring-2'
          }
        />
      </div>
      <p role="status" className="sr-only">
        {isOpen &&
          (results.length > 0
            ? `검색 결과 ${results.length}건`
            : '검색 결과가 없어요')}
      </p>
      {isOpen && (
        <div className="bg-popover absolute mt-2 w-full rounded-lg border shadow-md">
          {results.length > 0 ? (
            <ul
              id={listboxId}
              role="listbox"
              aria-label="검색 결과"
              className="divide-y overflow-y-auto overscroll-contain"
              style={{ maxHeight: `min(${VISIBLE_RESULTS * 3.75}rem, 45dvh)` }}
            >
              {results.map((service, index) => (
                <li key={service.id} role="presentation">
                  <Link
                    id={`${listboxId}-option-${index}`}
                    role="option"
                    aria-selected={index === activeIndex}
                    href={`/service/${service.slug}`}
                    tabIndex={-1}
                    className={`hover:bg-accent block px-4 py-3 ${
                      index === activeIndex ? 'bg-accent' : ''
                    }`}
                  >
                    <p className="text-sm font-medium">{service.name}</p>
                    <p className="text-muted-foreground text-xs">
                      {service.summary}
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
