import type { Locale } from '@/lib/i18n';
import type { Dictionary } from '@/lib/dictionaries';
import type { Service } from '@/types/service';

// 검색 자체와 이후 신청·발급 비용이 다른 경우를 구분한다.
const COST_LABELS: Record<string, Record<Locale, string>> = {
  'public-data-portal': { ko: '자료별 확인', en: 'Varies by dataset' },
  'safe-driving-integrated-civil-service': {
    ko: '민원별 수수료 확인',
    en: 'Fees vary by request',
  },
  'koreapost-epost': {
    ko: '우편 종류별 요금 확인',
    en: 'Rates vary by mail service',
  },
  'foresttrip-national-recreation-forests': {
    ko: '시설별 이용료 확인',
    en: 'Fees vary by facility',
  },
  'knps-national-park-reservation': {
    ko: '시설별 이용료 확인',
    en: 'Fees vary by facility',
  },
  'agriedu-farming-education': {
    ko: '과정별 수강료 확인',
    en: 'Fees vary by course',
  },
};

export function getServiceCostLabel(
  service: Service,
  lang: Locale,
  dict: Dictionary['service'],
) {
  if (service.cost === 'free') return dict.costFree;
  return COST_LABELS[service.slug]?.[lang] ?? dict.costPaid;
}

/**
 * 서비스 뱃지(Service.badges) 표시명. 필터링은 항상 원본(한국어) 값으로 매칭하므로
 * (lib/services.ts의 filterServices) 이 맵은 화면 표시용 번역만 담당하고
 * 데이터/필터 로직에는 영향을 주지 않는다 — getServiceLanguageName과 동일한 패턴.
 * 목록에 없는 값은 원문 그대로 반환한다(추측 번역 금지).
 */
const SERVICE_BADGE_NAMES: Record<string, Record<Locale, string>> = {
  '24시간': { ko: '24시간', en: '24/7' },
  공공기관: { ko: '공공기관', en: 'Public agency' },
  긴급: { ko: '긴급', en: 'Emergency' },
  다국어지원: { ko: '다국어지원', en: 'Multilingual support' },
  무료: { ko: '무료', en: 'Free' },
  민원발급: { ko: '민원발급', en: 'Civil document issuance' },
  의료비지원: { ko: '의료비지원', en: 'Medical expense support' },
  정부지원: { ko: '정부지원', en: 'Government support' },
  취약계층지원: { ko: '취약계층지원', en: 'Support for vulnerable groups' },
};

export function getServiceBadgeName(badge: string, lang: Locale): string {
  return SERVICE_BADGE_NAMES[badge]?.[lang] ?? badge;
}
