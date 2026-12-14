import type { Metadata } from 'next';
import Link from 'next/link';
import { DiscoverGuideLinks } from '@/components/discover/GuideLinks';
import { getDiscoverGuides } from '@/lib/discover-guides';

export const metadata: Metadata = {
  title: '사이트 선택·활용 가이드',
  description:
    '해외여행 예약 비용 비교, 식당 예약, 코딩 테스트 복습, 협업 도구 선택 등 목적에 맞는 사이트와 이용 순서를 확인하세요.',
  alternates: { canonical: '/discover/guides' },
};

export default function DiscoverGuidesPage() {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-8 px-4 py-12">
      <Link
        href="/discover"
        className="w-fit text-sm underline underline-offset-4"
      >
        사이트 둘러보기
      </Link>
      <div className="flex flex-col gap-3">
        <h1 className="text-2xl font-bold">사이트 선택·활용 가이드</h1>
        <p className="text-muted-foreground leading-relaxed">
          여행 경비를 비교하거나 모임 장소를 고를 때 어떤 사이트를 먼저 열어야
          할까요? 상황별 비교표에서 후보를 고르고 확인 목록에 하나씩 체크해
          보세요.
        </p>
      </div>
      <DiscoverGuideLinks guides={getDiscoverGuides()} />
    </div>
  );
}
