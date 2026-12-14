// 함께 안내한 선택지를 먼저 보여주고, 그 안에서는 공통 검색어가 많은 순으로 정렬한다.
type Entry = { slug: string; tags: string[] };

export function comparisonCandidates<T extends Entry>(
  current: T,
  category: T[],
  guideSlugs: string[],
) {
  const mentioned = new Set(guideSlugs);
  const tags = new Set(current.tags);
  return category
    .filter((item) => item.slug !== current.slug)
    .map((item) => ({
      item,
      inGuide: Number(mentioned.has(item.slug)),
      overlap: item.tags.filter((tag) => tags.has(tag)).length,
    }))
    .sort((a, b) => b.inGuide - a.inGuide || b.overlap - a.overlap)
    .map(({ item }) => item);
}
