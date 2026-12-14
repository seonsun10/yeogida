import type { EditorialNotes } from '@/types/editorial';

const reviewedAt = '2026-12-14';

/** 여행 예약 전, 각 플랫폼의 공식 안내에서 확인할 항목을 정리한 메모. */
export const tripNotes: Record<string, EditorialNotes> = {
  skyscanner: {
    reviewedAt,
    audience:
      '항공권을 여러 판매처에서 비교한 뒤 실제 판매처에서 예약하려는 여행자',
    preparation: [
      '출발·도착 날짜와 승객 수, 위탁수하물 필요 여부를 먼저 정해 두세요.',
      '가격 알림을 쓰려면 스카이스캐너 계정과 알림을 받을 이메일을 준비하세요.',
    ],
    steps: [
      '같은 날짜·공항·승객 조건으로 검색하고, 항공편 조합과 판매처를 함께 확인하세요.',
      '가격 알림이 필요하면 저장한 항공편에 알림을 설정하고, 최종 결제 전 판매처 페이지에서 금액과 조건을 다시 확인하세요.',
      '예약·변경 문의는 실제 예약한 여행 제공업체의 예약번호와 함께 해당 업체에 하세요.',
    ],
    cautions: [
      '스카이스캐너는 여행 상품을 직접 제공하는 여행사가 아니며, 표시 가격·좌석은 판매처에서 다시 달라질 수 있어요.',
      '비교 화면의 최저가만 보지 말고 수하물, 환불·변경 조건, 결제 통화를 같은 기준으로 비교하세요.',
    ],
    sources: [
      {
        label: 'Skyscanner Help Centre — 검색 결과의 가격·예약 관련 안내',
        url: 'https://help.skyscanner.net/hc/en-gb/sections/200350582',
      },
      {
        label: 'Skyscanner — 가격 알림 이용 안내',
        url: 'https://www.skyscanner.net/flights/advice/get-best-air-fares-skyscanner-price-alerts?development=true',
      },
      {
        label: 'Skyscanner — 이용약관',
        url: 'https://www.skyscanner.net/terms-of-service?locale=en-us&market=ws',
      },
    ],
  },
  booking: {
    reviewedAt,
    audience: '숙소 후보를 비교하고 취소·결제 조건까지 확인하려는 여행자',
    preparation: [
      '투숙일, 투숙 인원, 필요한 침대 수와 조식·주차 같은 필수 조건을 적어 두세요.',
      '예약 후 확인 메일을 받을 이메일 주소를 다시 확인하세요.',
    ],
    steps: [
      '같은 객실·인원·날짜 조건으로 총액과 객실 조건을 비교하세요.',
      '예약 화면과 확인 메일에서 숙소가 정한 취소 마감, 선결제, 추가 비용 조건을 저장하세요.',
      '취소했다면 취소 확인 메일을 받고, 보이지 않으면 예약 확인 내역이나 고객 지원에서 상태를 확인하세요.',
    ],
    cautions: [
      '취소·노쇼 비용과 환불은 숙소별 정책에 따라 달라져요. “무료 취소”라도 표시된 마감 전인지 확인해야 해요.',
      '세금·추가 비용, 조식·추가 침대 같은 조건은 숙소와 현지 규정에 따라 달라질 수 있으므로 예약 조건과 확인 메일을 기준으로 보세요.',
    ],
    sources: [
      {
        label: 'Booking.com — 고객 이용약관: 숙소별 정책과 취소 조건',
        url: 'https://www.booking.com/content/terms.html',
      },
      {
        label: 'Booking.com — 자주 묻는 질문: 취소·확인 메일·결제 안내',
        url: 'https://secure.booking.com/faq.html?aid=330843',
      },
    ],
  },
  airbnb: {
    reviewedAt,
    audience: '숙소 예약 전 취소 조건과 결제 일정을 확인하려는 여행자',
    preparation: [
      '체크인·체크아웃 날짜, 인원, 필요한 침대·편의시설을 정해 두세요.',
      '예약을 요청하기 전 숙소 페이지의 취소 정책과 총액 표시를 읽어 보세요.',
    ],
    steps: [
      '후보 숙소마다 날짜와 인원을 같게 입력하고 총액과 취소 정책을 비교하세요.',
      '예약이 확정되면 예약 상세 화면에서 적용된 취소 정책과 결제 일정을 다시 확인하세요.',
      '취소가 필요하면 예약 상세에서 취소 시점에 따른 환불 금액을 확인한 뒤 진행하세요.',
    ],
    cautions: [
      '환불 가능 금액은 해당 예약의 취소 정책과 취소 시점에 따라 달라져요. 숙소마다 같은 조건이라고 가정하지 마세요.',
      '예약 내용 변경은 총액을 다시 계산할 수 있으므로, 날짜·인원 변경 전후의 표시를 비교하세요.',
    ],
    sources: [
      {
        label: 'Airbnb 도움말 — 예약 요청 철회와 취소 정책',
        url: 'https://www.airbnb.com/help/article/90',
      },
      {
        label: 'Airbnb 도움말 — 예약 취소 시 환불 확인',
        url: 'https://www.airbnb.com/help/article/987',
      },
      {
        label: 'Airbnb 도움말 — 예약 변경과 결제 일정',
        url: 'https://www.airbnb.com/help/article/2143',
      },
    ],
  },
  klook: {
    reviewedAt,
    audience:
      '여행지 입장권·투어·교통 상품의 이용일과 바우처 조건을 비교하려는 여행자',
    preparation: [
      '방문 날짜·시간, 참여 인원, 여권 표기 이름이나 현장 제시 문서가 필요한지 확인하세요.',
      '예약 전 상품 페이지에서 취소 정책, 사용 방법, 집합 장소를 확인하세요.',
    ],
    steps: [
      '상품별로 이용일·시간·인원을 맞춘 뒤 바우처 사용 방법과 취소 조건을 비교하세요.',
      '예약 후 확인 메일과 바우처의 예약번호, 집합 장소, 유효 기간을 별도로 저장하세요.',
      '변경·환불이 필요하면 예약 상세의 취소 정책을 먼저 확인하고, 가능할 때는 Bookings에서 신청하세요.',
    ],
    cautions: [
      '취소·변경 가능 여부와 마감은 상품·운영사별로 다릅니다. 결제 전 상품 페이지와 예약 확인 페이지의 조건을 확인하세요.',
      '일부 바우처는 현장에서 확인번호 또는 바우처 제시가 필요할 수 있으므로, 출발 전 사용 방법을 다시 읽어 두세요.',
    ],
    sources: [
      {
        label: 'Klook FAQ — 예약 변경·취소 및 환불 정책 확인',
        url: 'https://www.klook.com/en-US/faq/category-162-question-18986/',
      },
      {
        label: 'Klook 이용약관 — 바우처 확인번호와 현장 사용 조건',
        url: 'https://www.klook.com/conditions/',
      },
    ],
  },
};
