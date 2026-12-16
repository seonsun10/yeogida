import Fuse from 'fuse.js';
import type { Service, Category } from '@/types/service';

type Entry = Pick<
  Service,
  'slug' | 'name' | 'summary' | 'tags' | 'categorySlug'
>;
type Topic = Pick<Category, 'slug' | 'name' | 'description'>;

export type SearchItem = {
  href: string;
  name: string;
  summary: string;
  tags: string[];
  category?: string;
  isCategory?: boolean;
};

export function getSearchItems(
  entries: Entry[],
  directory: 'main' | 'discover',
  categories: Topic[] = [],
): SearchItem[] {
  const discover = directory === 'discover';
  const names = new Map(categories.map((c) => [c.slug, c.name]));
  return [
    ...categories.map(({ slug, name, description }) => ({
      href: discover ? `/discover/${slug}` : `/category/${slug}`,
      name,
      summary: description,
      tags: [],
      isCategory: true,
    })),
    ...entries.map(({ slug, name, summary, tags, categorySlug }) => ({
      href: discover ? `/discover/site/${slug}` : `/service/${slug}`,
      name,
      summary,
      tags,
      category: names.get(categorySlug),
    })),
  ];
}

function normalize(value: string) {
  return value
    .normalize('NFKC')
    .toLowerCase()
    .replace(/[\s·/().-]+/g, '');
}

export function createSearchIndex(items: SearchItem[]) {
  const rows = items.map((item) => ({
    item,
    name: normalize(item.name),
    tags: item.tags.map(normalize),
    summary: normalize(item.summary),
  }));
  const fuzzy = new Fuse(rows, {
    keys: [
      { name: 'name', weight: 0.5 },
      { name: 'summary', weight: 0.3 },
      { name: 'tags', weight: 0.2 },
    ],
    threshold: 0.35,
    ignoreLocation: true,
  });

  return (query: string): SearchItem[] => {
    const key = normalize(query);
    if (!key) return [];
    const words = query.trim().split(/\s+/).map(normalize).filter(Boolean);
    const ranked = rows
      .map(({ item, name, tags, summary }) => {
        if (name === key) return { item, rank: 0 };
        if (item.isCategory)
          return { item, rank: name.includes(key) ? 1 : Infinity };
        if (name.includes(key)) return { item, rank: 2 };
        if (tags.some((tag) => tag.includes(key))) return { item, rank: 3 };
        if (summary.includes(key)) return { item, rank: 4 };
        const matches =
          words.length > 1 &&
          words.every((word) =>
            [name, ...tags, summary].some((field) => field.includes(word)),
          );
        return { item, rank: matches ? 5 : Infinity };
      })
      .filter((match) => Number.isFinite(match.rank));
    // 정확한 결과 사이에 철자가 비슷할 뿐인 항목이 끼어들지 않게 한다.
    if (ranked.length)
      return ranked.sort((a, b) => a.rank - b.rank).map((match) => match.item);
    return fuzzy
      .search(key)
      .map((result) => result.item.item)
      .filter((item) => !item.isCategory);
  };
}
