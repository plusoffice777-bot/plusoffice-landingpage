import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const distHtmlPath = path.join(rootDir, 'dist', 'index.html');
const faqJsonPath = path.join(rootDir, 'src', 'data', 'faq.json');

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

const faqData = JSON.parse(fs.readFileSync(faqJsonPath, 'utf8'));

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqData.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.answer,
    },
  })),
};

const safeJsonLd = JSON.stringify(faqSchema, null, 2).replaceAll('</script>', '<\\/script>');
const headInjection = `<script type="application/ld+json">\n${safeJsonLd}\n  </script>`;

const branches = [
  { name: '강남점', area: '서울시 강남구 논현동 인근' },
  { name: '서초점', area: '서울시 서초구 서초동 인근' },
  { name: '송파점', area: '서울시 송파구 풍납동 인근' },
  { name: '마포점', area: '서울 마포구 상수동 인근' },
  { name: '여의도점', area: '서울 영등포구 여의도동 인근' },
  { name: '용인점', area: '경기도 용인시 기흥구 구갈동 인근 (비과밀억제권역)' },
  { name: '동탄점', area: '경기도 화성시 오산동 인근 (비과밀억제권역)' },
];

const faqItemsHtml = faqData
  .map(
    (item) => `
          <article class="bg-white rounded-2xl border border-gray-100 p-6">
            <h3 class="text-lg font-bold text-gray-900 mb-2">${escapeHtml(item.question)}</h3>
            <p class="text-gray-600 leading-relaxed">${escapeHtml(item.answer)}</p>
          </article>`
  )
  .join('');

const branchesHtml = branches
  .map(
    (b) => `
          <li class="bg-white rounded-xl border border-gray-200 px-4 py-3 text-sm text-gray-700">
            <strong class="font-bold text-gray-900">${escapeHtml(b.name)}</strong> · ${escapeHtml(b.area)}
          </li>`
  )
  .join('');

// 검색 로봇(네이버·구글)이 자바스크립트 없이도 전체 본문을 바로 읽을 수 있도록
// 빌드 시점에 완성된 시맨틱 HTML을 #root에 미리 채워 둔다.
// 브라우저에서 React(createRoot)가 마운트되면 인터랙티브 화면으로 자연스럽게 전환된다.
const prerenderedBody = `<main class="min-h-screen bg-[#fafafa] flex flex-col font-sans relative">
    <section id="hero-section" class="relative w-full min-h-screen bg-white flex flex-col items-center justify-center px-4 pt-24 pb-16 text-center">
      <header class="fixed top-0 left-0 w-full px-6 py-4 md:px-12 md:py-5 flex items-center justify-between z-[100] bg-white/80 backdrop-blur-md border-b border-gray-100 shadow-sm">
        <a href="#" class="text-xl font-extrabold text-[#111] tracking-tighter no-underline">Plus Office</a>
        <nav class="hidden lg:flex gap-8" aria-label="메인 네비게이션">
          <a href="#hero-service" class="text-gray-800 text-[15px] font-semibold no-underline">서비스</a>
          <a href="#pricing" class="text-gray-800 text-[15px] font-semibold no-underline">이용요금</a>
          <a href="#review" class="text-gray-800 text-[15px] font-semibold no-underline">후기</a>
          <a href="#location" class="text-gray-800 text-[15px] font-semibold no-underline">위치안내</a>
          <a href="#faq" class="text-gray-800 text-[15px] font-semibold no-underline">자주 묻는 질문</a>
        </nav>
        <div class="flex items-center gap-3">
          <a href="tel:1551-5586" class="text-gray-900 font-bold text-sm no-underline">1551-5586</a>
          <a href="https://pf.kakao.com/_xnWMwG" target="_blank" rel="noopener noreferrer" class="hidden sm:inline-flex items-center px-4 py-2 rounded-full border border-gray-200 bg-white text-gray-700 text-sm font-semibold no-underline">1:1 문의</a>
          <a href="#pricing" class="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 text-white text-sm font-bold no-underline">빠른 상담 신청</a>
        </div>
      </header>
      <div class="max-w-[960px] mx-auto">
        <h1 class="mb-6 break-keep">
          <span class="inline-flex items-center px-4 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-xs sm:text-sm md:text-base font-bold mb-4">전 지점 본사 직영 비상주사무실</span>
          <span class="block text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#111] leading-tight tracking-tight">초기 비용은 성장에 투자하세요.</span>
        </h1>
        <p class="text-base md:text-xl text-gray-700 font-medium max-w-2xl mx-auto break-keep">강남 및 주요 역세권 주소지를 월 1만원대부터 이용하고 비즈니스 신뢰도를 높이세요. (36개월 기준, VAT 별도)</p>
      </div>
    </section>

    <section aria-labelledby="trust-section-title" class="bg-[#f8fafc] py-16 px-4">
      <div class="max-w-7xl mx-auto">
        <h2 id="trust-section-title" class="text-3xl font-bold text-slate-900 text-center mb-8">신뢰할 수 있는 플러스오피스</h2>
        <p class="text-center text-gray-500 mb-10">법인 직영의 안정성과 100% 환불 정책으로 대표님의 시작을 보호합니다</p>
        <ul class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <li class="bg-white rounded-3xl p-8">
            <h3 class="text-xl font-bold text-slate-900 mb-3">전 지점 본사 직영 운영</h3>
            <p class="text-slate-600">본사 법인이 지점을 직접 임차·운영해 계약이 안정적으로 이어집니다.</p>
          </li>
          <li class="bg-white rounded-3xl p-8">
            <h3 class="text-xl font-bold text-slate-900 mb-3">사업자등록 반려 시 100% 환불</h3>
            <p class="text-slate-600">1:1 전담 매니저의 업종 컨설팅 후, 반려 시 복잡한 절차 없이 즉시 환불해 드립니다.</p>
          </li>
          <li class="bg-white rounded-3xl p-8">
            <h3 class="text-xl font-bold text-slate-900 mb-3">추가 요금 없는 투명한 가격</h3>
            <p class="text-slate-600">보증금, 예치금, 우편 알림, 실사 지원 및 회의실 이용료 모두 0원입니다.</p>
          </li>
        </ul>
      </div>
    </section>

    <section id="hero-service" class="bg-white py-16 px-4">
      <div class="max-w-7xl mx-auto space-y-10">
        <div class="text-center">
          <h2 class="text-3xl font-extrabold text-gray-900 mb-3">플러스오피스만의 4가지 핵심 서비스</h2>
          <p class="text-gray-500">대표님만을 위한 전담 매니저부터 사업자등록 대행까지, 플러스오피스에선 당연한 서비스입니다</p>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
          <article>
            <h2 class="text-2xl font-bold text-gray-900 mb-2">대표님만의 우편 관리 시스템을 제공합니다.</h2>
            <p class="text-gray-600">중요 우편물 도착 당일 알림톡을 발송해 드립니다. 편리한 스캔 서비스로 어디서 보낸 우편물인지 그리고 내용물까지 모두 스캔해서 전달드립니다.</p>
          </article>
          <article>
            <h2 class="text-2xl font-bold text-gray-900 mb-2">대표님은 사업에만 집중하세요.</h2>
            <p class="text-gray-600">사업의 시작을 1:1 전담 매니저가 가이드해 드립니다. 복잡한 업종과 인허가, 세금 신고, 법인과 개인사업자 유불리, 사업자 통장과 카드 사용까지 안내합니다.</p>
          </article>
          <article>
            <h2 class="text-2xl font-bold text-gray-900 mb-2">단 5분이면 끝! 100% 비대면 간편 계약</h2>
            <p class="text-gray-600">24시간 언제든 5분 만에 비대면 전자계약이 가능하며, 네이버페이·카카오페이 간편결제를 지원합니다.</p>
          </article>
          <article>
            <h2 class="text-2xl font-bold text-gray-900 mb-2">프리미엄 주소지로 사업장의 신뢰를 확보하세요.</h2>
            <p class="text-gray-600">월 1만원대부터(36개월 기준, VAT 별도) 강남, 서초, 송파 등 프리미엄 주소지와 비과밀억제권역 주소지를 확보하세요.</p>
          </article>
        </div>
      </div>
    </section>

    <section id="location" class="bg-white py-16 px-4">
      <div class="max-w-5xl mx-auto">
        <h2 class="text-3xl font-extrabold text-gray-900 text-center mb-3">플러스오피스 지점 위치 안내</h2>
        <p class="text-gray-500 text-center mb-8">프리미엄 주소지로 사업의 신뢰도를 확보하세요</p>
        <ul class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">${branchesHtml}
        </ul>
      </div>
    </section>

    <section id="pricing" class="bg-[#fafafa] py-16 px-4">
      <div class="max-w-6xl mx-auto space-y-8">
        <div class="text-center">
          <h2 class="text-3xl font-bold text-gray-900 mb-3">개인도 법인도 같은 가격, 추가 요금 없이</h2>
          <p class="text-gray-500">사업 단계에 딱 맞는 패키지를 선택하세요. 길게 이용할수록 할인율이 커집니다. (모든 요금 VAT 별도)</p>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <article class="bg-white rounded-2xl p-6 border border-gray-100">
            <h3 class="text-xl font-bold text-gray-900 mb-2">비상주 패키지</h3>
            <p class="text-sm text-gray-500 mb-4">월 15,000원부터 (36개월 기준, VAT 별도)</p>
            <ul class="space-y-1 text-sm text-gray-700">
              <li>3개월: 월 40,000원 (총 120,000원, VAT 별도)</li>
              <li>6개월: 월 30,000원 (총 180,000원, VAT 별도)</li>
              <li>12개월: 월 20,000원 (총 240,000원, VAT 별도)</li>
              <li>24개월 (BEST): 월 18,000원 (총 432,000원, VAT 별도)</li>
              <li>36개월: 월 15,000원 (총 540,000원, VAT 별도)</li>
            </ul>
          </article>
          <article class="bg-white rounded-2xl p-6 border border-gray-100">
            <h3 class="text-xl font-bold text-gray-900 mb-2">세무기장 패키지</h3>
            <p class="text-sm text-gray-500 mb-4">비상주사무실과 세무기장서비스 함께 이용 시 월 1만원 할인</p>
            <ul class="space-y-1 text-sm text-gray-700">
              <li>12개월: 월 10,000원 (총 120,000원, VAT 별도)</li>
              <li>24개월 (BEST): 월 8,000원 (총 192,000원, VAT 별도)</li>
            </ul>
          </article>
          <article class="bg-white rounded-2xl p-6 border border-gray-100">
            <h3 class="text-xl font-bold text-gray-900 mb-2">법인설립 패키지</h3>
            <p class="text-sm text-gray-500 mb-4">비상주사무실과 세무기장서비스 함께 이용 시 법인설립 대행 수수료 무료 (등록면허세 등 공과금·세금 별도)</p>
            <ul class="space-y-1 text-sm text-gray-700">
              <li>12개월: 월 20,000원 + 법인설립 대행 무료 (총 240,000원, VAT 별도)</li>
              <li>24개월 (BEST): 월 18,000원 + 법인설립 대행 무료 (총 432,000원, VAT 별도)</li>
            </ul>
          </article>
        </div>
      </div>
    </section>

    <section aria-labelledby="process-heading" class="bg-[#0f131a] text-white py-16 px-4">
      <div class="max-w-6xl mx-auto">
        <h2 id="process-heading" class="text-3xl font-bold text-center mb-3">간편한 진행 절차</h2>
        <p class="text-gray-400 text-center mb-8">커피 한 잔 마시는 5분이면 계약과 사업자등록 준비가 끝납니다.</p>
        <ol class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <li>
            <h3 class="text-lg font-bold mb-1">STEP 01. 지점·기간 선택 및 신청</h3>
            <p class="text-gray-400 text-sm">지점·기간을 고르고 신청하면 매니저가 확인 후 간편 결제를 안내합니다.</p>
          </li>
          <li>
            <h3 class="text-lg font-bold mb-1">STEP 02. 비대면 전자계약 서명</h3>
            <p class="text-gray-400 text-sm">카카오톡 또는 이메일로 발송된 계약서 링크를 클릭하여 모바일로 간편하게 서명합니다.</p>
          </li>
          <li>
            <h3 class="text-lg font-bold mb-1">STEP 03. 임대차계약서 수령 및 사업자등록</h3>
            <p class="text-gray-400 text-sm">서명 즉시 계약서 PDF 파일이 발급되며, 사업자등록 직접 발급 또는 대행이 가능합니다.</p>
          </li>
        </ol>
      </div>
    </section>

    <section id="review" class="bg-[#0f131a] text-white py-16 px-4">
      <div class="max-w-5xl mx-auto text-center">
        <h2 class="text-3xl font-bold mb-3">실제 고객님들의 생생한 후기</h2>
        <p class="text-gray-300">고객 이용후기 평점 4.86 / 5.0 · 강남점, 서초점, 송파점, 마포점, 여의도점, 용인점, 동탄점 실제 이용 고객 후기</p>
      </div>
    </section>

    <section id="faq" class="bg-[#f5f6f8] py-16 px-4">
      <div class="max-w-4xl mx-auto">
        <h2 class="text-3xl font-bold text-gray-900 text-center mb-3">무엇이든 물어보세요</h2>
        <p class="text-gray-500 text-center mb-8">플러스오피스 서비스에 대해 궁금하신 점을 해결해 드립니다.</p>
        <div class="space-y-4">${faqItemsHtml}
        </div>
      </div>
    </section>

    <footer class="w-full bg-[#f8f9fa] border-t border-gray-200 py-10 px-6 text-sm text-gray-500">
      <div class="max-w-7xl mx-auto space-y-1">
        <p>법인명 : (주)플러스오피스 | 사업자등록번호 : 890-86-03495</p>
        <p>주소 : 서울특별시 송파구 풍성로 20길 5, 2층 전체 | 통신판매업 신고번호 : 2023-서울송파-6612호</p>
        <p>고객센터 : 1551-5586 | 이메일 : plusoffice777@gmail.com | 운영 시간 : 09:00 ~ 19:00 (월~금, 주말 및 공휴일 휴무)</p>
      </div>
    </footer>
  </main>`;

let html = fs.readFileSync(distHtmlPath, 'utf8');

if (!html.includes('<!-- PRERENDER_HEAD -->')) {
  throw new Error('dist/index.html에 <!-- PRERENDER_HEAD --> 자리표시자가 없습니다.');
}
if (!html.includes('<div id="root"></div>')) {
  throw new Error('dist/index.html에 <div id="root"></div>가 없습니다.');
}

html = html.replace('<!-- PRERENDER_HEAD -->', headInjection);
html = html.replace('<div id="root"></div>', `<div id="root">${prerenderedBody}</div>`);

fs.writeFileSync(distHtmlPath, html, 'utf8');

// --- 빌드 자동 검증 게이트 (운영 안전장치) ---
const checks = [
  {
    name: 'H1 태그 정확히 1개',
    pass: (html.match(/<h1[\s>]/g) || []).length === 1,
  },
  {
    name: 'H1에 핵심 키워드(비상주사무실) 포함',
    pass: /<h1[^>]*>[\s\S]*비상주사무실[\s\S]*<\/h1>/.test(html),
  },
  {
    name: 'FAQPage JSON-LD 포함',
    pass: html.includes('"@type": "FAQPage"') && html.includes('Q10.'),
  },
  {
    name: 'Organization · WebSite JSON-LD 유지',
    pass: html.includes('"@type": "Organization"') && html.includes('"@type": "WebSite"'),
  },
  {
    name: 'GA4 운영 측정 코드 유지',
    pass: html.includes('G-EKJ5MD309Z') && html.includes("location.hostname === 'www.plusoffice.co.kr'"),
  },
  {
    name: '네이버·구글 소유확인 메타 유지',
    pass:
      html.includes('9efdb27e33add01b10762dd0449ba8bb21727090') &&
      html.includes('Q2atoGjFL2bn0PVzAyUlRIXoi3D-kkk4CLuCgsuZ3UQ'),
  },
  {
    name: 'canonical(www) 유지',
    pass: html.includes('<link rel="canonical" href="https://www.plusoffice.co.kr/" />'),
  },
  {
    name: 'VAT 별도 표기 유지',
    pass: html.includes('VAT 별도'),
  },
  {
    name: '금지 문구 0건 (최저가, 100% 합법)',
    pass: !html.includes('최저가') && !html.includes('100% 합법'),
  },
  {
    name: '불필요 외부 스크립트/CSS 제거 (democpay, jquery, font-awesome)',
    pass: !html.includes('democpay.payple.kr') && !html.includes('jquery') && !html.includes('font-awesome'),
  },
];

// JSON-LD 구문 유효성 검사
const jsonLdMatches = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
let allJsonLdValid = jsonLdMatches.length === 3;
for (const m of jsonLdMatches) {
  try {
    JSON.parse(m[1]);
  } catch {
    allJsonLdValid = false;
  }
}
checks.push({
  name: `JSON-LD 3종 구문 유효성 (발견: ${jsonLdMatches.length}개)`,
  pass: allJsonLdValid,
});

const failed = checks.filter((c) => !c.pass);
console.log('\n[Prerender & SEO Safety Gate]');
for (const c of checks) {
  console.log(`  ${c.pass ? 'PASS' : 'FAIL'} - ${c.name}`);
}
console.log(`  dist/index.html 크기: ${Buffer.byteLength(html, 'utf8').toLocaleString()} bytes\n`);

if (failed.length > 0) {
  console.error(`빌드 검증 실패 (${failed.length}건):`, failed.map((f) => f.name).join(', '));
  process.exit(1);
}
