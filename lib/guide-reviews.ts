import { serviceNotes } from '@/lib/editorial-notes';

type GuideReview = {
  reviewedAt: string;
  checklist: string[];
  serviceSlugs: string[];
};

const reviewedAt = '2026-10-28';
const reviews: Record<string, GuideReview> = {
  'compare-neighborhood-data': {
    reviewedAt: '2026-12-14',
    serviceSlugs: [
      'public-data-portal',
      'kosis-national-statistics',
      'sgis-statistical-geographic-service',
      'indicator-nuri-national-indicators',
    ],
    checklist: [
      '비교할 두 지역의 행정구역 단위와 통계 기준 연도를 맞추세요.',
      '두 지역에서 같은 종류의 도서관만 세고 중복된 시설을 빼세요.',
      '도서관 수를 인구로 나누고 1만을 곱해 인구 1만 명당 시설 수를 비교하세요.',
      '지도에서 실제로 가기 편한 도서관이 어디 있는지 확인하세요.',
    ],
  },
  'public-institution-job-search-guide': {
    reviewedAt: '2026-12-14',
    serviceSlugs: [
      'job-alio-public-institution-jobs',
      'nara-iltter-public-service-jobs',
      'cleaneye-local-public-jobs',
      'gongmuwon-national-recruitment-system',
    ],
    checklist: [
      '관심 기관의 정식 명칭과 지원하려는 직종을 적어 두세요.',
      '여러 곳에서 찾은 공고는 기관명과 공고 번호로 중복을 걸러 내세요.',
      '기관의 최신 공고문과 정정 공고에서 지원 자격, 접수처, 마감 시각을 대조하세요.',
      '서류 제출 후 접수 번호나 완료 화면을 저장하세요.',
    ],
  },
  'school-and-university-information-check-guide': {
    reviewedAt: '2026-12-14',
    serviceSlugs: [
      'schoolinfo-school-disclosure',
      'academyinfo-university-disclosure',
      'neis-parent-service',
    ],
    checklist: [
      '학교 이름이 같다면 지역과 주소를, 대학이라면 캠퍼스와 학과를 확인하세요.',
      '두 학교에서 같은 연도에 공시한 지표를 고르고 집계 대상과 단위를 맞추세요.',
      '학교 전체 공시로 답할 수 없는 자녀 개인의 출결 등은 나이스 학부모서비스에서 확인하세요.',
    ],
  },
  'volunteer-activity-search-and-record-guide': {
    reviewedAt: '2026-12-14',
    serviceSlugs: [
      '1365-volunteer-portal',
      'youth-activity-information-e-youth',
    ],
    checklist: [
      '활동 가능한 날짜와 이동 범위를 정하고 모집 연령과 인원을 확인하세요.',
      '신청한 뒤 참여가 확정됐는지, 어디에 몇 시까지 모이는지 확인하세요.',
      '활동 후 실제 참여일과 등록된 시간을 대조하고, 제출할 곳에서 요구하는 형식으로 실적을 준비하세요.',
    ],
  },
  'forest-and-national-park-reservation-guide': {
    reviewedAt: '2026-12-14',
    serviceSlugs: [
      'foresttrip-national-recreation-forests',
      'knps-national-park-reservation',
    ],
    checklist: [
      '숙박일과 인원, 텐트나 차량 등 가져갈 장비를 정하세요.',
      '시설별로 선착순 접수일이나 추첨 신청 기간을 달력에 표시하세요.',
      '신청한 뒤 예약 상태와 결제 기한을 확인하세요. 추첨이라면 결과 발표일도 적어 두세요.',
      '취소 수수료가 달라지는 날짜와 입실 시 필요한 서류를 확인하세요.',
    ],
  },
  'epost-online-post-and-content-proof-guide': {
    reviewedAt: '2026-12-14',
    serviceSlugs: ['koreapost-epost', 'juso-road-address-portal'],
    checklist: [
      '받는 사람의 도로명주소와 우편번호를 조회하고 동·호수를 대조하세요.',
      '신청 전 미리보기에서 문서의 페이지 순서와 발신인·수신인 표기를 확인하세요.',
      '접수 내역과 등기번호를 보관하고 배송 조회에서 배달 결과를 따로 확인하세요.',
    ],
  },
  'empty-bottle-deposit-refund-guide': {
    reviewedAt: '2026-12-14',
    serviceSlugs: ['cosmo-deposit-refund-center'],
    checklist: [
      '병에 보증금 환불 표시가 있는지 살펴보고 표시된 금액별로 나누세요.',
      '빈 병에 남은 내용물을 비우고 깨지거나 오염된 병을 따로 두세요.',
      '반환할 병이 많다면 방문할 곳의 수량 제한과 운영 시간을 확인하세요.',
    ],
  },
  'workplace-rights-violation-guide': {
    reviewedAt,
    serviceSlugs: ['moel-labor-counsel-1350', 'legal-aid-corporation-132'],
    checklist: [
      '근무 기간·약속한 급여일·실제 지급액을 시간순으로 적어 두세요.',
      '근로계약서·급여명세서·입금 내역처럼 상황을 설명할 자료를 모아 두세요.',
      '1350 전화는 통화요금이 부과돼요. 상담과 진정 등 정식 접수는 구분하고 담당기관·신청 방법을 물어보세요.',
    ],
  },
  'gov24-certificate-and-administration-guide': {
    reviewedAt,
    serviceSlugs: ['gov24-portal'],
    checklist: [
      '제출기관이 요구하는 서류 이름과 제출 형태를 먼저 확인하세요.',
      '민원안내 화면에서 신청 대상·구비서류·수수료·처리기간을 살펴보세요.',
      '비회원 신청도 본인인증이 필요할 수 있어요. 발급 뒤에는 문서의 내용과 수령·제출 방법을 확인하세요.',
    ],
  },
  'moving-admin-checklist': {
    reviewedAt,
    serviceSlugs: ['gov24-portal', 'waste-appliance-free-pickup'],
    checklist: [
      '이사 전후 처리할 행정 업무를 나누고 각 민원의 신고 기한과 신청 조건을 공식 안내에서 확인하세요.',
      '버릴 가전의 품목·수량·설치 상태를 확인한 뒤 무상방문수거 가능 여부를 조회하세요.',
      '가구와 수거 불가 품목은 지자체 배출 방법을 별도로 확인하세요.',
    ],
  },
  'teen-part-time-work-rights-guide': {
    reviewedAt,
    serviceSlugs: ['moel-labor-counsel-1350', 'legal-aid-corporation-132'],
    checklist: [
      '근무일·근무시간·약속한 보수와 지급일을 기록해 두세요.',
      '상담에서 확인할 질문과 관련 자료를 미리 정리하세요. 나이와 근무 형태에 따라 확인할 조건이 달라질 수 있어요.',
      '1350의 전화요금·상담시간을 확인하고, 지원 신청은 상담 후 안내받은 정식 창구에서 진행하세요.',
    ],
  },
  'divorce-and-family-legal-support-guide': {
    reviewedAt,
    serviceSlugs: ['legal-aid-corporation-132'],
    checklist: [
      '확인하고 싶은 문제와 이미 진행 중인 절차를 나눠 적어 두세요.',
      '법률 상담을 예약하고 사건별로 필요한 자료와 기한을 공식 창구에 물어보세요.',
      '무료 상담과 소송 지원의 조건은 달라요. 상담 결과만으로 소송 대리가 확정됐다고 생각하지 마세요.',
    ],
  },
};

export function getGuideReview(slug: string) {
  return reviews[slug];
}
export function getGuideReviewSources(review: GuideReview) {
  return [
    ...new Map(
      review.serviceSlugs
        .flatMap((slug) => serviceNotes[slug]?.sources ?? [])
        .map((source) => [source.url, source]),
    ).values(),
  ];
}
