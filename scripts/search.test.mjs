import test from 'node:test';
import assert from 'node:assert/strict';
import {
  readServices,
  readSites,
  readSiteCategories,
  readCategories,
} from '../lib/admin-data.ts';
import { createSearchIndex, getSearchItems } from '../lib/search.ts';
const services = await readServices(),
  sites = await readSites();
const findService = createSearchIndex(
  getSearchItems(services, 'main', await readCategories()),
);
const findSite = createSearchIndex(
  getSearchItems(sites, 'discover', await readSiteCategories()),
);
test('이름과 태그로 생활 서비스를 찾는다', () => {
  assert.equal(findService('정부24')[0].name, '정부24');
  assert.equal(findService('약국')[0].href, '/service/e-gen-night-pharmacy');
  assert.ok(
    findService('법률 상담').some(
      (item) => item.href === '/service/legal-aid-corporation-132',
    ),
  );
});
test('사이트 이름의 대소문자를 구분하지 않는다', () => {
  assert.equal(findSite('GiThUb')[0].name, 'GitHub');
  assert.equal(findSite('무신사')[0].name, '무신사');
});

test('검색 예시와 띄어쓰기, 구두점, 복수 단어를 처리한다', () => {
  assert.equal(
    findService('야간 약국')[0]?.href,
    '/service/e-gen-night-pharmacy',
  );
  assert.equal(findService('법률행정')[0]?.href, '/category/legal-admin');
  assert.equal(findSite('pdf 합치기')[0]?.href, '/discover/site/ilovepdf');
  assert.equal(findSite('지도 길찾기')[0]?.href, '/discover/maps');
  assert.ok(
    findSite('용량 사진').some((x) => x.href === '/discover/site/squoosh'),
  );
  assert.equal(findSite('  ').length, 0);
});
test('직접 일치하는 결과를 우선하고 없을 때 오타를 허용한다', () => {
  assert.ok(!findSite('무신사').some((x) => x.name === '연합뉴스'));
  assert.equal(findSite('githb')[0]?.name, 'GitHub');
  assert.equal(findSite('파파고')[0]?.href, '/discover/site/papago');
});

test('생활 속 표현과 예전 서비스명으로도 찾을 수 있다', () => {
  assert.equal(findService('LOST112')[0]?.href, '/service/police-found-items');
  assert.equal(
    findService('엠세이퍼')[0]?.href,
    '/service/msafer-identity-protection',
  );
  assert.equal(
    findService('알뜰폰')[0]?.href,
    '/service/smartchoice-telecom-fees',
  );
  assert.equal(findSite('네이버지도')[0]?.href, '/discover/site/naver-map');
});

test('카테고리 안에서는 현재 목록에 있는 결과만 보여준다', () => {
  const files = sites.filter((site) => site.categorySlug === 'file-tools');
  const search = createSearchIndex(getSearchItems(files, 'discover'));
  assert.equal(search('PDF 합치기')[0]?.href, '/discover/site/ilovepdf');
  assert.deepEqual(search('무신사'), []);
});
