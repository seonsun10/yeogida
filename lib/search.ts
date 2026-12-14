import Fuse from 'fuse.js';
import type { Service } from '@/types/service';

export type ServiceSearchItem = Pick<
  Service,
  'id' | 'slug' | 'name' | 'summary' | 'tags'
>;

const fuseOptions: ConstructorParameters<typeof Fuse<ServiceSearchItem>>[1] = {
  keys: [
    { name: 'name', weight: 0.5 },
    { name: 'summary', weight: 0.3 },
    { name: 'tags', weight: 0.2 },
  ],
  threshold: 0.35,
  ignoreLocation: true,
};

export function createServiceSearchIndex(services: ServiceSearchItem[]) {
  return new Fuse(services, fuseOptions);
}

export function getServiceSearchItems(
  services: Service[],
): ServiceSearchItem[] {
  return services.map(({ id, slug, name, summary, tags }) => ({
    id,
    slug,
    name,
    summary,
    tags,
  }));
}

export function searchServices(
  index: Fuse<ServiceSearchItem>,
  query: string,
): ServiceSearchItem[] {
  return index.search(query).map((result) => result.item);
}
