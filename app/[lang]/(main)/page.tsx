import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  Truck,
  BriefcaseBusiness,
  School,
  Trees,
  HeartHandshake,
} from 'lucide-react';
import { CategoryNav } from '@/components/CategoryNav';
import { HeroGuideCarousel } from '@/components/HeroGuideCarousel';
import { SearchBar } from '@/components/SearchBar';
import { getDictionary } from '@/lib/dictionaries';
import {
  getAllGuides,
  getGuideTranslation,
  resolveGuideForLocale,
} from '@/lib/guides';
import { DEFAULT_LOCALE, isLocale, localeHref } from '@/lib/i18n';
import {
  getAllCategories,
  getAllServices,
  resolveCategoryForLocale,
} from '@/lib/services';
import { getSearchItems } from '@/lib/search';

const HERO_GUIDE_COUNT = 8;
const checklistLinks = [
  ['moving-admin-checklist', '이사 준비', Truck],
  ['public-institution-job-search-guide', '공공 채용', BriefcaseBusiness],
  ['school-and-university-information-check-guide', '학교 비교', School],
  ['forest-and-national-park-reservation-guide', '휴양림 예약', Trees],
  ['volunteer-activity-search-and-record-guide', '봉사활동', HeartHandshake],
] as const;

export default async function Home({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: rawLang } = await params;
  const lang = isLocale(rawLang) ? rawLang : DEFAULT_LOCALE;
  const dict = await getDictionary(lang);
  const categories = getAllCategories();
  const resolvedCategories = categories.map((category) =>
    resolveCategoryForLocale(category, lang),
  );
  const services = await getAllServices();
  const serviceCounts = services.reduce<Record<string, number>>(
    (counts, service) => {
      counts[service.categorySlug] = (counts[service.categorySlug] ?? 0) + 1;
      return counts;
    },
    {},
  );
  const availableGuides = getAllGuides()
    .filter((guide) => lang !== 'en' || getGuideTranslation(guide.slug))
    .map((guide) => resolveGuideForLocale(guide, lang));
  const heroGuides = availableGuides
    .slice(0, HERO_GUIDE_COUNT)
    .map(({ slug, title }) => ({ slug, title }));
  const guides = availableGuides.slice(HERO_GUIDE_COUNT, HERO_GUIDE_COUNT + 4);

  return (
    <div className="flex flex-1 flex-col">
      <section aria-labelledby="home-heading" className="bg-[#eff5ff]">
        <div className="relative mx-auto flex w-full max-w-6xl items-center justify-between gap-6 px-4 py-8 sm:py-12 lg:py-14">
          <div className="w-full min-w-0 md:w-3/5 lg:max-w-[38rem]">
            <div className="relative flex min-h-20 items-center sm:min-h-28 md:min-h-0">
              <h1
                id="home-heading"
                className="relative z-[1] max-w-[65%] text-[clamp(1.2rem,5.95vw,1.85rem)] leading-[1.36] font-bold tracking-[-0.045em] break-keep text-slate-900 sm:text-3xl md:max-w-none lg:text-[2.25rem]"
              >
                {lang === 'ko' ? (
                  <>
                    필요한 <span className="text-primary">생활 서비스</span>를
                    <br className="md:hidden" /> 찾아보세요
                  </>
                ) : (
                  dict.homePage.heading
                )}
              </h1>
              <Image
                className="pointer-events-none absolute right-0 w-[35%] max-w-48 md:hidden"
                src="/neighborhood.svg"
                width={480}
                height={310}
                alt=""
              />
            </div>
            <p className="mt-2 mb-5 text-sm text-slate-600 sm:mb-6 sm:text-base">
              {dict.homePage.totalServicesTemplate.replace(
                '{count}',
                services.length.toLocaleString(
                  lang === 'ko' ? 'ko-KR' : 'en-US',
                ),
              )}
            </p>
            {lang === 'ko' ? (
              <>
                <SearchBar
                  items={getSearchItems(services, 'main', categories)}
                  placeholder="야간 약국, 법률 상담, 교통 등 검색"
                  label={dict.homePage.searchLabel}
                  prominent
                />
                <nav
                  aria-label="상황별 확인 목록"
                  className="mt-4 grid grid-cols-5 items-center sm:flex sm:justify-between sm:gap-1 md:grid lg:flex"
                >
                  {checklistLinks.map(([slug, label, Icon]) => (
                    <Link
                      key={slug}
                      href={`/guides/${slug}`}
                      className="group focus-visible:ring-ring hover:text-primary inline-flex min-h-11 flex-col items-center justify-center gap-1.5 rounded-md py-1 text-[clamp(.6875rem,3.35vw,.875rem)] font-medium tracking-tight text-slate-700 outline-none focus-visible:ring-2 sm:flex-row sm:px-1 sm:text-sm md:flex-col lg:flex-row"
                    >
                      <Icon
                        aria-hidden="true"
                        className="size-5 text-blue-600 transition-transform group-hover:-translate-y-0.5 sm:size-[18px]"
                        strokeWidth={1.8}
                      />
                      {label}
                    </Link>
                  ))}
                </nav>
              </>
            ) : (
              <p className="text-sm text-slate-600">
                {dict.search.koOnlyNotice}
              </p>
            )}
          </div>
          <Image
            className="pointer-events-none hidden w-[38%] max-w-[26rem] md:block"
            src="/neighborhood.svg"
            width={480}
            height={310}
            alt=""
          />
        </div>
      </section>
      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-8 px-4 pb-12 sm:gap-10 sm:pb-16">
        <HeroGuideCarousel
          guides={heroGuides}
          lang={lang}
          dict={dict.homePage}
        />
        <section className="flex flex-col gap-5">
          <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
            {dict.homePage.categoriesHeading}
          </h2>
          <CategoryNav
            categories={categories}
            lang={lang}
            serviceCounts={serviceCounts}
            serviceCountTemplate={dict.homePage.serviceCountTemplate}
          />
        </section>

        <section aria-labelledby="guides-heading" className="border-t pt-8">
          <div className="mb-3 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 id="guides-heading" className="text-xl font-semibold">
                {dict.homePage.guidesHeading}
              </h2>
              <p className="text-muted-foreground mt-1 text-sm">
                {dict.homePage.guidesDescription}
              </p>
            </div>
            <Link
              href={localeHref(lang, '/guides')}
              className="text-primary focus-visible:ring-ring inline-flex min-h-11 items-center gap-1 text-sm font-medium outline-none hover:underline focus-visible:rounded-sm focus-visible:ring-2"
            >
              {dict.homePage.viewAllGuides}
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
          <ul className="divide-y border-y">
            {guides.map((guide) => {
              const category = resolvedCategories.find(
                (item) => item.slug === guide.categorySlug,
              );
              return (
                <li key={guide.slug}>
                  <Link
                    href={localeHref(lang, `/guides/${guide.slug}`)}
                    className="group focus-visible:ring-ring flex min-h-20 items-center justify-between gap-4 py-4 outline-none focus-visible:ring-2"
                  >
                    <span className="min-w-0">
                      {category && (
                        <span className="text-muted-foreground text-xs">
                          {category.name}
                        </span>
                      )}
                      <span className="group-hover:text-primary mt-1 block leading-snug font-medium">
                        {guide.title}
                      </span>
                      <span className="text-muted-foreground mt-1 line-clamp-2 block text-sm">
                        {guide.summary}
                      </span>
                    </span>
                    <ArrowRight
                      aria-hidden="true"
                      className="text-muted-foreground size-4 shrink-0 transition-transform group-hover:translate-x-0.5"
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      </div>
    </div>
  );
}
