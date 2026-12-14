import Fuse from 'fuse.js';
import type { Site } from '@/types/site';

export type SiteSearchItem = Pick<
  Site,
  'id' | 'slug' | 'name' | 'summary' | 'tags'
>;

const fuseOptions: ConstructorParameters<typeof Fuse<SiteSearchItem>>[1] = {
  keys: [
    { name: 'name', weight: 0.5 },
    { name: 'summary', weight: 0.3 },
    { name: 'tags', weight: 0.2 },
  ],
  threshold: 0.35,
  ignoreLocation: true,
};

export function createSiteSearchIndex(sites: SiteSearchItem[]) {
  return new Fuse(sites, fuseOptions);
}

export function getSiteSearchItems(sites: Site[]): SiteSearchItem[] {
  return sites.map(({ id, slug, name, summary, tags }) => ({
    id,
    slug,
    name,
    summary,
    tags,
  }));
}

export function searchSites(
  index: Fuse<SiteSearchItem>,
  query: string,
): SiteSearchItem[] {
  return index.search(query).map((result) => result.item);
}
