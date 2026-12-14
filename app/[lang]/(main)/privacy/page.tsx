import type { Metadata } from 'next';
import { DEFAULT_LOCALE, isLocale, localeHref } from '@/lib/i18n';

const CONTACT_EMAIL = process.env.NEXT_PUBLIC_SUBMIT_EMAIL ?? '';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang: rawLang } = await params;
  const lang = isLocale(rawLang) ? rawLang : DEFAULT_LOCALE;

  return {
    title: '개인정보처리방침',
    alternates: { canonical: localeHref(lang, '/privacy') },
  };
}

export default function PrivacyPage() {
  return (
    <div className="text-foreground/90 mx-auto flex w-full max-w-2xl flex-1 flex-col gap-6 px-4 py-16 text-sm leading-relaxed">
      <h1 className="text-foreground text-2xl font-bold">개인정보처리방침</h1>
      <p className="text-muted-foreground">최종 수정일: 2026년 12월 14일</p>

      <p>
        여기다(이하 &quot;사이트&quot;)는 생활 서비스 정보를 정리하는 개인
        프로젝트입니다. 이 방침은 사이트가 현재 처리하는 정보와 그 목적을
        설명합니다.
      </p>

      <section className="flex flex-col gap-2">
        <h2 className="text-foreground text-lg font-semibold">
          1. 회원가입과 이메일 제보
        </h2>
        <p>
          회원가입 없이 이용할 수 있습니다. 서비스 제보 페이지에서 메일 쓰기를
          선택하면 이용자의 메일 앱이 열립니다. 메일을 보내면 운영자는 발신자
          이메일 주소와 본문을 받아 제보 확인과 회신에 사용합니다.
        </p>
      </section>

      <section className="flex flex-col gap-2">
        <h2 className="text-foreground text-lg font-semibold">
          2. 게시판과 정보 신고
        </h2>
        <p>
          게시판에 글을 등록하면 입력한 이름, 제목, 내용, 작성 시각을
          저장합니다. 게시판 글의 이름·제목·내용은 다른 방문자에게 공개될 수
          있으므로 연락처, 주소, 계좌번호 등 개인정보를 게시하지 마세요. 서비스
          정보 오류 신고는 신고 사유와 선택 입력한 상세 내용을 저장하며,
          공개하지 않습니다.
        </p>
        <p>
          게시판 도배와 신고 중복을 막기 위해 글 또는 신고를 보낼 때 접속 IP
          주소를 함께 저장합니다. IP 주소는 공개하지 않으며, 게시판 등록 횟수
          제한과 같은 운영·보안 목적에만 사용합니다.
        </p>
      </section>

      <section className="flex flex-col gap-2">
        <h2 className="text-foreground text-lg font-semibold">
          3. 보관과 삭제
        </h2>
        <p>
          게시판 글과 신고 정보는 운영·검토가 필요한 동안 데이터베이스에
          보관됩니다. 현재 자동 삭제 기간은 정해져 있지 않습니다. 공개 게시글의
          삭제 또는 개인정보 처리 관련 요청은 아래 문의처로 보내 주세요. 요청
          내용과 법령상 보관 필요 여부를 확인한 뒤 처리합니다.
        </p>
      </section>

      <section className="flex flex-col gap-2">
        <h2 className="text-foreground text-lg font-semibold">
          4. 분석·광고와 쿠키
        </h2>
        <p>
          사이트는 Google Tag Manager와 Google Analytics를 사용해 방문과 외부
          링크 이동 같은 이용 현황을 측정합니다. Google AdSense 광고 코드가
          설정된 경우 Google과 제3자 공급업체는 쿠키를 이용해 이 사이트 또는
          다른 사이트 방문 기록에 기반한 광고를 표시할 수 있습니다.
        </p>
        <p>
          Google의 광고 쿠키 사용 방식은{' '}
          <a
            href="https://policies.google.com/technologies/ads"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2"
          >
            Google 광고 정책
          </a>
          에서 확인할 수 있습니다. 맞춤 광고는{' '}
          <a
            href="https://adssettings.google.com"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2"
          >
            Google 광고 설정
          </a>
          이나{' '}
          <a
            href="https://www.aboutads.info/choices/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2"
          >
            DAA 광고 선택
          </a>
          에서 관리할 수 있습니다. 브라우저 설정에서 쿠키를 차단하거나 삭제할
          수도 있으나 일부 기능의 동작에 영향을 줄 수 있습니다.
        </p>
      </section>

      <section className="flex flex-col gap-2">
        <h2 className="text-foreground text-lg font-semibold">5. 문의</h2>
        <p>
          개인정보 열람·정정·삭제 요청이나 방침 관련 문의는
          {CONTACT_EMAIL
            ? ' 아래 이메일로 보내 주세요.'
            : ' 게시판에서 문의 방법을 요청해 주세요. 개인정보는 공개 글에 적지 마세요.'}
        </p>
        {CONTACT_EMAIL && (
          <a
            className="w-fit font-medium underline"
            href={`mailto:${CONTACT_EMAIL}`}
          >
            {CONTACT_EMAIL}
          </a>
        )}
      </section>
    </div>
  );
}
