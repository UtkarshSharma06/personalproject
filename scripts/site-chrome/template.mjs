// Static versions of src/components/home/PWNavbar.tsx, src/components/Footer.tsx,
// src/components/exams/PageNavigation.tsx, KnowledgeHubSidebar.tsx and
// src/components/ui/Breadcrumbs.tsx. Keep the class names in step with them.
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import * as Icons from 'lucide-react';

export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const icon = (name, className, size) =>
  renderToStaticMarkup(createElement(Icons[name], { className, 'aria-hidden': true, ...(size ? { size } : {}) }));
const ext = (href) => (href.startsWith('http') ? ' target="_blank" rel="noopener noreferrer"' : '');

const flags = {
  uk: (c) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 30" class="${c}" aria-hidden="true"><path d="M0,0 v30 h60 v-30 z" fill="#012169"/><path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" stroke-width="6"/><path d="M0,0 L60,30 M60,0 L0,30" stroke="#C8102E" stroke-width="2.5"/><path d="M30,0 v30 M0,15 h60" stroke="#fff" stroke-width="10"/><path d="M30,0 v30 M0,15 h60" stroke="#C8102E" stroke-width="6"/></svg>`,
  it: (c) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 30" class="${c}" aria-hidden="true"><path d="M0,0 h20 v30 h-20 z" fill="#009246"/><path d="M20,0 h20 v30 h-20 z" fill="#fff"/><path d="M40,0 h20 v30 h-20 z" fill="#ce2b37"/></svg>`,
  tr: (c) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 600" class="${c}" aria-hidden="true"><rect width="1200" height="600" fill="#E30A17"/><circle cx="425" cy="300" r="150" fill="#fff"/><circle cx="463" cy="300" r="120" fill="#E30A17"/><polygon points="583,300 697,337 626,240 626,360 697,263" fill="#fff"/></svg>`,
};

const home = (lang) => (lang === 'en' ? '/' : `/${lang}`);
const languages = [['en', 'uk', 'English'], ['it', 'it', 'Italiano'], ['tr', 'tr', 'Türkçe']];
const LOGIN = 'https://app.italostudy.com/auth';

// lang is 'it' or 'tr' for the pages in public/it/ and public/tr/. at holds the page's address in each language
export function header({ links, url, tabs, lang = 'en', at, examPaths = {} }) {
  const exams = [
    { id: 'imat', name: 'IMAT (Medicine)', icon: 'Stethoscope', links: links.imat, path: '/imat' },
    { id: 'cents', name: 'CEnT-S', icon: 'FileText', links: links.cents, path: '/cent-s' },
    // The Italian and Turkish menus have no Bocconi links yet
    ...(links.bocconi ? [{ id: 'bocconi', name: 'Bocconi Test', icon: 'Landmark', links: links.bocconi, path: '/bocconi' }] : []),
    { id: 'tolc', name: 'TOLC (CISIA)', icon: 'GraduationCap', links: links.tolc, path: '/tolc-exam-ultimate-guide-2027' },
    ...(links.italian ? [{ id: 'italian', name: 'Italian Language', icon: 'Languages', links: links.italian, path: '/learn-italian' }] : []),
  ];
  for (const e of exams) e.path = examPaths[e.id] || e.path;
  const nav = 'text-[14px] 2xl:text-[15px] font-semibold text-slate-900 hover:text-[#5a4bda] transition-colors whitespace-nowrap';
  const drop = 'px-4 py-2 hover:bg-slate-50 text-[14px] font-medium text-slate-900 hover:text-indigo-600 transition-colors';
  const row = 'flex items-center justify-between p-4 border-b border-[#eaeaea] hover:bg-slate-50 transition-colors';
  const free = (size) => `<span class="px-1.5 py-0.5 bg-emerald-100 text-emerald-700 rounded text-[${size}px] font-black uppercase tracking-wider">Free</span>`;
  const flag = 'w-6 lg:w-7 h-auto rounded-[2px] shadow-sm shrink-0';

  return `<div class="sc" data-sc-header>
<header class="fixed top-0 left-0 right-0 z-50 transition-all duration-300 shadow-[0_4px_20px_rgba(0,0,0,0.03)]">
<div class="absolute inset-0 bg-white/95 backdrop-blur-md border-b border-slate-200/50 -z-10 pointer-events-none"></div>
<div class="sc-wrap px-4 lg:px-8 h-[80px] flex items-center justify-between">
<div class="flex items-center gap-4 lg:gap-8">
<button type="button" class="xl:hidden text-slate-900" aria-label="Open navigation menu" aria-expanded="false" data-sc-menu-open>${icon('Menu', '', 28)}</button>
<a href="${home(lang)}" class="flex items-center shrink-0 notranslate" translate="no"><img src="/logo.webp" alt="ItaloStudy Logo" width="136" height="32" class="h-8 md:h-10 w-auto object-contain"></a>
<div class="hidden xl:block relative" data-sc-dropdown>
<button type="button" class="flex items-center gap-2 border border-indigo-200/70 px-5 py-2.5 rounded-lg text-[#5a4bda] font-bold shadow-sm hover:shadow hover:bg-indigo-50/50 transition-all bg-white text-[15px]" aria-expanded="false" data-sc-toggle><span>Exams</span>${icon('ChevronDown', 'sc-caret w-4 h-4 transition-transform')}</button>
<div class="absolute top-full left-0 mt-3 w-[700px] bg-white border border-slate-200 shadow-2xl rounded-xl overflow-hidden z-50 flex h-[400px]" data-sc-panel hidden>
<div class="w-1/3 bg-slate-50 border-r border-slate-200 py-3 flex flex-col">
${exams.map((e, i) => `<a href="${url(e.path)}" class="sc-exam flex items-center justify-between px-4 py-3 text-left transition-colors border-l-4 border-transparent hover:bg-slate-100${i ? '' : ' is-active'}" data-sc-exam="${e.id}"><span class="flex items-center gap-3"><span class="sc-exam-icon w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors bg-slate-200 text-slate-500">${icon(e.icon, 'w-5 h-5')}</span><span class="sc-exam-name font-bold text-[14px] text-slate-600">${e.name}</span></span>${icon('ChevronRight', 'sc-exam-arrow w-4 h-4 transition-colors text-transparent')}</a>`).join('\n')}
</div>
${exams.map((e, i) => `<div class="w-2/3 bg-white p-6 overflow-y-auto" data-sc-hub="${e.id}"${i ? ' hidden' : ''}>
<div class="flex items-center justify-between mb-4 pb-2 border-b border-slate-100"><span class="font-black text-slate-900 flex items-center gap-2">${icon(e.icon, 'w-5 h-5')}${e.name} Hub</span><a href="${url(e.path)}" class="text-xs font-bold text-indigo-600 hover:text-indigo-800 transition-colors">View Main Guide &rarr;</a></div>
<div class="grid grid-cols-2 gap-3">
${e.links.map((l) => `<a href="${url(l.path)}" class="flex items-center gap-2.5 px-3 py-2.5 bg-white border border-slate-200 rounded-lg shadow-sm hover:border-indigo-400 hover:shadow-md transition-all group"><span class="w-1.5 h-1.5 rounded-full bg-slate-300 group-hover:bg-indigo-500 transition-colors shrink-0"></span><span class="text-[13px] font-semibold text-slate-900 group-hover:text-indigo-700 leading-tight">${esc(l.label)}</span></a>`).join('\n')}
</div></div>`).join('\n')}
</div></div>
<nav class="hidden xl:flex items-center gap-3.5 2xl:gap-5" aria-label="Main">
<div class="relative" data-sc-dropdown>
<button type="button" class="flex items-center gap-1 ${nav}" aria-expanded="false" data-sc-toggle>Mocks${icon('ChevronDown', 'sc-caret w-4 h-4 transition-transform')}</button>
<div class="absolute top-full left-0 mt-3 w-48 bg-white border border-slate-200 shadow-xl rounded-xl overflow-hidden z-50 flex flex-col py-2" data-sc-panel hidden><a href="/imat-mock" class="${drop}">IMAT Mocks</a><a href="/cent-s-mock" class="${drop}">CEnT-S Mocks</a>${links.bocconi ? `<a href="/bocconi-mock-test" class="${drop}">Bocconi Mocks</a>` : ''}</div>
</div>
<a href="/resources" class="${nav} flex items-center gap-1.5">Resources${free(9)}</a>
<a href="/pricing" class="${nav}">Pricing</a>
<a href="/courses" class="${nav}">Courses</a>
<a href="/blog" class="${nav}">Blog</a>
<a href="/about" class="${nav}">About</a>
<a href="https://store.italostudy.com" class="${nav}">Store</a>
<a href="/contact" class="${nav}">Contact</a>
</nav>
</div>
<div class="flex items-center gap-1.5 sm:gap-2.5 xl:gap-4 shrink-0">
<a href="/doubtster-ai-video-explanations" title="Doubtster video explanations" class="group relative inline-flex items-center justify-center gap-1.5 h-9 px-2 sm:pl-2 sm:pr-3 xl:px-2 2xl:pr-3 rounded-full bg-slate-900/[0.03] hover:bg-slate-900/[0.06] border border-slate-900/10 hover:border-slate-900/20 transition-all duration-200 shrink-0 whitespace-nowrap"><img src="/doubtster-icon.svg" alt="Doubtster" width="20" height="20" class="w-5 h-5 rounded-[5px] object-contain"><span class="hidden sm:inline xl:hidden 2xl:inline text-[13px] font-semibold text-[#1d1d1f] tracking-tight">Doubtster</span>${icon('ChevronRight', 'hidden sm:block xl:hidden 2xl:block w-3.5 h-3.5 text-slate-400 group-hover:text-slate-800 group-hover:translate-x-0.5 transition-all duration-200 shrink-0')}</a>
<div class="relative" data-sc-dropdown>
<button type="button" class="flex items-center gap-1 sm:gap-2 text-slate-600 hover:text-[#5a4bda] transition-colors py-1.5 px-1 sm:px-2" aria-label="Change language" aria-expanded="false" data-sc-toggle>${flags[lang === 'en' ? 'uk' : lang]('w-5 sm:w-6 lg:w-7 h-auto rounded-[2px] shadow-sm')}${icon('ChevronDown', 'sc-caret w-3.5 h-3.5 sm:w-4 sm:h-4 lg:w-5 lg:h-5 transition-transform opacity-70')}</button>
<div class="absolute top-full right-0 mt-2 w-40 lg:w-44 bg-white border border-slate-200 shadow-xl rounded-xl overflow-hidden z-50 py-2 notranslate" translate="no" data-sc-panel hidden>
${languages.map(([l, f, name]) => (l === lang
  ? `<span class="w-full flex items-center gap-3 px-4 py-2.5 text-[15px] font-bold text-indigo-600 bg-indigo-50/30" aria-current="true">${flags[f](flag)}${name}</span>`
  : `<a href="${at[l]}" data-sc-lang="${l.toUpperCase()}" class="w-full flex items-center gap-3 px-4 py-2.5 text-[15px] hover:bg-slate-50 transition-colors font-medium text-slate-900">${flags[f](flag)}${name}</a>`)).join('\n')}
</div></div>
<a href="${LOGIN}" data-sc-login class="bg-gradient-to-r from-[#5a4bda] to-indigo-600 hover:from-[#4a3eb3] hover:to-indigo-700 text-white font-bold rounded-lg px-2.5 sm:px-4 xl:px-5 h-9 md:h-[42px] flex items-center justify-center shadow-[0_4px_14px_0_rgba(90,75,218,0.39)] hover:shadow-[0_6px_20px_rgba(90,75,218,0.23)] hover:-translate-y-0.5 transition-all duration-200 text-[12px] sm:text-[13px] lg:text-[14px] whitespace-nowrap"><span class="sm:hidden" data-sc-login-short>Login</span><span class="hidden sm:inline" data-sc-login-label>Login / Register</span></a>
</div>
</div>
${tabs ? `<div class="bg-white/95 backdrop-blur-md border-t border-slate-100 h-12"><div class="sc-wrap px-4 lg:px-8 h-full flex items-center">
<nav class="sc-tabs flex items-center gap-6 md:gap-10 px-1 py-2 overflow-x-auto whitespace-nowrap" aria-label="On this page">
${tabs.map(([label, id], i) => `<a href="#${id}" class="sc-tab relative py-1 text-[11px] font-black uppercase tracking-[0.16em] transition-colors duration-300 text-slate-500 hover:text-slate-900${i ? '' : ' is-active'}" data-sc-tab="${id}">${esc(label)}</a>`).join('\n')}
</nav></div></div>
<div class="absolute bottom-0 left-0 right-0 h-[3px] bg-[#fca311] origin-left z-50" style="transform:scaleX(0)" data-sc-progress></div>` : ''}
</header>
<div class="xl:hidden fixed inset-0 z-[100] bg-white flex flex-col" role="dialog" aria-modal="true" aria-label="Menu" data-sc-menu hidden>
<div class="h-[72px] px-4 flex items-center justify-between border-b border-[#eaeaea] shrink-0"><a href="${home(lang)}" class="shrink-0 notranslate" translate="no"><img src="/logo.webp" alt="ItaloStudy Logo" width="136" height="32" class="h-8 w-auto object-contain"></a><button type="button" class="text-[#333333]" aria-label="Close navigation menu" data-sc-menu-close>${icon('X', '', 28)}</button></div>
<div class="flex-1 overflow-y-auto flex flex-col">
${exams.map((e) => `<details class="border-b border-[#eaeaea]"><summary class="flex items-center justify-between p-4 hover:bg-slate-50 transition-colors cursor-pointer"><span class="flex items-center gap-3"><span class="w-10 h-10 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">${icon(e.icon, 'w-5 h-5')}</span><span class="font-bold text-[#333333] text-[16px]">${e.name}</span></span>${icon('ChevronDown', 'sc-caret w-5 h-5 text-[#777777] transition-transform')}</summary><div class="p-4 border-t border-[#eaeaea] bg-slate-50 flex flex-col gap-1" data-sc-mobile-hub="${e.id}"><a href="${url(e.path)}" class="flex items-center justify-center px-4 py-3 bg-indigo-600 text-white rounded-lg font-bold mb-3">View Main ${e.name} Guide &rarr;</a></div></details>`).join('\n')}
${[['IMAT Mocks', '/imat-mock'], ['CEnT-S Mocks', '/cent-s-mock'], ...(links.bocconi ? [['Bocconi Mocks', '/bocconi-mock-test']] : []), ['Resources', '/resources', 1], ['Pricing', '/pricing'], ['Courses', '/courses'], ['Blog', '/blog'], ['About Us', '/about'], ['Store', 'https://store.italostudy.com'], ['Contact', '/contact'], ['Doubtster', '/doubtster-ai-video-explanations']].map(([n, p, f]) => `<a href="${p}" class="${row}"><span class="flex items-center gap-2 font-bold text-[#333333] text-[16px]">${n}${f ? free(10) : ''}</span></a>`).join('\n')}
<div class="px-4 mt-6 mb-6"><div class="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Language</div><div class="grid grid-cols-3 gap-2 text-center text-sm font-bold">${languages.map(([l]) => (l === lang ? `<span class="py-2 rounded-lg border bg-indigo-50 border-indigo-200 text-indigo-700">${l.toUpperCase()}</span>` : `<a href="${at[l]}" data-sc-lang="${l.toUpperCase()}" class="py-2 rounded-lg border bg-white border-slate-200 text-slate-600">${l.toUpperCase()}</a>`)).join('')}</div></div>
</div>
<div class="p-4 bg-white border-t border-[#eaeaea] shrink-0 flex justify-center"><a href="${LOGIN}" data-sc-login class="px-10 bg-[#5a4bda] text-white font-bold rounded-[6px] h-11 flex items-center justify-center text-[15px]"><span data-sc-login-label>Login / Register</span></a></div>
</div>
</div>`;
}

export function breadcrumbs({ trail, current, url }) {
  const sep = icon('ChevronRight', 'text-slate-300 shrink-0', 14);
  const link = 'text-slate-500 hover:text-indigo-600 transition-colors whitespace-nowrap';
  return `<div class="sc"><nav aria-label="Breadcrumb" class="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs md:text-sm font-medium mb-6">
<a href="/" class="flex items-center ${link}">${icon('Home', 'mr-1', 14)}Home</a>
${trail.map(([label, path]) => `${sep}<a href="${url(path)}" class="${link}">${esc(label)}</a>`).join('\n')}
${sep}<span class="text-slate-900 font-bold" aria-current="page">${esc(current)}</span>
</nav></div>`;
}

const hubs = {
  imat: { title: 'IMAT Knowledge Hub', mock: '/imat-mock', books: '/imat-preparation-books', cross: [['Universitaly Pre-Enrollment Guide', '/universitaly-pre-enrollment-guide'], ['Tuition Fees & DSU Scholarships', '/study-in-italy/tuition-fees-2027'], ['IMAT vs NEET Comparison Guide', '/imat-vs-neet'], ['Top Italian Medical Universities', '/study-in-italy/universities-2027'], ['CEnT-S English STEM Entrance', '/cent-s']] },
  cents: { title: 'CEnT-S Knowledge Hub', mock: '/cent-s-mock', books: '/best-books-for-cent-s-2027', cross: [['Universitaly Pre-Enrollment Guide', '/universitaly-pre-enrollment-guide'], ['Tuition Fees & DSU Scholarships', '/study-in-italy/tuition-fees-2027'], ['CEnT-S Exam Fees Guide', '/cent-s-exam-fees'], ['Study Engineering & STEM in Italy', '/study-in-italy-guide-2027'], ['IMAT vs CEnT-S Comparison', '/imat-vs-cents-2027']] },
  'study-italy': { title: 'Study in Italy Hub', mock: '/imat-mock', books: '/imat-preparation-books', cross: [['IMAT Medicine Entrance Guide', '/imat'], ['CEnT-S Science Entrance Guide', '/cent-s'], ['TOLC Engineering & Economics', '/tolc-exam-ultimate-guide-2027'], ['How to Apply, Step by Step', '/study-in-italy/how-to-apply'], ['Tuition Fees & DSU Scholarships', '/study-in-italy/tuition-fees-2027']] },
  tolc: { title: 'TOLC Knowledge Hub', mock: '/tolc-mock-test-free-2027', books: '/tolc-best-books-2027', cross: [['Universitaly Pre-Enrollment Guide', '/universitaly-pre-enrollment-guide'], ['Study in Italy Without IELTS', '/study-in-italy/without-ielts'], ['Politecnico di Torino 2027', '/til-i-exam-guide-2027'], ['IMAT vs CEnT-S Comparison', '/imat-vs-cents-2027'], ['CEnT-S Science & STEM Guide', '/cent-s']] },
  italian: { title: 'Learn Italian', mock: '/ita-l2-test', books: '/italian-worksheets-pdf', cross: [['Italian Verb Tables PDF', '/pdf/italian-verb-conjugation-tables.pdf'], ['Italian Level Check', '/learn-italian#level'], ['CEnT-S, Degrees in English', '/cent-s'], ['IMAT, Medicine in English', '/imat']] },
  bocconi: { title: 'Bocconi Test Hub', mock: '/bocconi-mock-test', books: '/bocconi-test-sample-questions-pdf', cross: [['Top Italian Universities', '/study-in-italy/universities-2027'], ['Tuition Fees & Scholarships', '/study-in-italy/tuition-fees-2027'], ['CEnT-S for Public Universities', '/cent-s']] },
};

export function sidebar({ hub, links, url, slug }) {
  const h = hubs[hub];
  const seen = new Set(['/' + slug]);
  const list = links[{ 'study-italy': 'italy' }[hub] || hub].filter((l) => !seen.has(url(l.path)) && seen.add(url(l.path)));
  const cross = h.cross.filter(([, p]) => url(p) !== '/' + slug);
  const card = 'p-6 border border-slate-200/80 bg-white shadow-sm rounded-3xl';
  const head = 'text-sm font-black mb-4 flex items-center gap-2 uppercase tracking-wider text-slate-900';
  return `<aside class="sc sc-side" aria-label="Related guides"><div class="flex flex-col gap-6" data-sc-side>
<div class="${card}"><div class="${head}">${icon('Grid', 'text-indigo-600', 16)}${h.title}</div><div class="grid grid-cols-2 gap-x-2 gap-y-0.5">
${list.map((l) => `<a href="${url(l.path)}" class="px-2 py-1.5 rounded-lg hover:bg-indigo-50 font-semibold text-slate-600 hover:text-indigo-600 transition-colors text-[12px] leading-snug">${esc(l.label)}</a>`).join('\n')}
</div></div>
<div class="${card}"><div class="${head}">${icon('Globe', 'text-indigo-600', 16)}Admissions &amp; Guides</div>
${cross.map(([label, p]) => `<a href="${url(p)}" class="group flex items-center justify-between py-1.5 px-2 rounded-xl hover:bg-indigo-50/50 text-slate-600 hover:text-indigo-600 text-[13px] font-medium transition-colors">${esc(label)}${icon('ChevronRight', 'text-slate-400 group-hover:text-indigo-600 shrink-0 ml-1', 13)}</a>`).join('\n')}
</div>
<div class="p-6 border-2 border-indigo-600 bg-indigo-50/50 rounded-3xl"><div class="text-base font-black text-indigo-900 mb-2">Ready to see your real score?</div><p class="text-[13px] text-indigo-700 font-medium leading-relaxed mb-4">Take a free full-length mock and find your weak spots before test day.</p><a href="${url(h.mock)}" class="flex items-center justify-between w-full bg-indigo-600 text-white p-3 rounded-xl font-black text-[11px] uppercase tracking-widest hover:bg-slate-900 transition-colors">Take Free Mock Test${icon('ChevronRight', '', 14)}</a><a href="${url(h.books)}" class="inline-block mt-4 text-[13px] font-bold text-indigo-600 hover:text-slate-900 transition-colors">View recommended books</a></div>
</div></aside>`;
}

// Link lists at the end of the full-width guide pages.
export function guideLinks({ sets, links, url, slug }) {
  const col = (set) => {
    const h = hubs[set];
    const seen = new Set(['/' + slug]);
    const all = [...links[{ 'study-italy': 'italy' }[set] || set].map((l) => [l.label, l.path]), ...h.cross];
    const list = all.filter(([, p]) => !seen.has(url(p)) && seen.add(url(p)));
    return `<nav aria-label="${esc(h.title)}"><h3>${esc(h.title)}</h3><ul>
${list.map(([label, p]) => `<li><a href="${url(p)}">${esc(label)}</a></li>`).join('\n')}
</ul></nav>`;
  };
  return `<section class="ap-guides ap-grey"><div class="ap-w"><h2 class="ap-h2s">Keep going</h2><div>
${sets.map(col).join('\n')}
</div></div></section>`;
}

const badge = (small, name, svg) => `<a href="/app" class="inline-flex items-center gap-2 h-[46px] px-3 rounded-[10px] bg-black text-white font-medium whitespace-nowrap text-[16px] leading-none">${svg}<span><span class="block mb-[3px] text-[10px] leading-none">${small}</span>${name}</span></a>`;
const storeBadges = `<div class="flex lg:flex-col gap-2">${badge('Coming soon on', 'Google Play', '<svg viewBox="0 0 28 31" width="20" height="22" aria-hidden="true"><path d="M1 1.2v28.6c0 .3.1.5.3.7L15.8 15.5 1.3.5c-.2.2-.3.4-.3.7z" fill="#00d0ff"/><path d="M20.7 10.5 4 .8C3 .2 2 .1 1.3.5l14.5 15z" fill="#00f076"/><path d="M20.7 20.5 15.8 15.5 1.3 30.5c.7.4 1.7.3 2.7-.3z" fill="#ff3a44"/><path d="m20.7 10.5-4.9 5 4.9 5 5.6-3.2c1.6-.9 1.6-2.6 0-3.6z" fill="#ffd500"/></svg>')}${badge('Coming soon on the', 'App Store', '<svg viewBox="0 0 24 24" width="23" height="23" fill="#fff" aria-hidden="true"><path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701"/></svg>')}</div>`;

// The same section for pages that bring their own lists: [[title, [[label, path], ...]], ...]
export function linkColumns({ heading, columns, url, slug }) {
  return `<section class="ap-guides ap-grey"><div class="ap-w"><h2 class="ap-h2s">${esc(heading)}</h2><div>
${columns.map(([title, list]) => `<nav aria-label="${esc(title)}"><h3>${esc(title)}</h3><ul>
${list.filter(([, p]) => url(p) !== '/' + slug).map(([label, p]) => `<li><a href="${url(p)}">${esc(label)}</a></li>`).join('\n')}
</ul></nav>`).join('\n')}
</div></div></section>`;
}

export function footer({ links, url, year, lang = 'en', at }) {
  const cols = [
    ['Company', [['About Us', '/about'], ['Blog & News', '/blog'], ['ItaloStudy Store', 'https://store.italostudy.com'], ['Pricing Plans', '/pricing'], ['Contact Us', '/contact'], ['Status', '/status']]],
    ['CENT-S 2027', links.cents.slice(0, 6).map((l) => [l.label, l.path])],
    ['IMAT 2027', links.imat.slice(0, 6).map((l) => [l.label, l.path])],
    ...(links.bocconi ? [['Bocconi 2027', links.bocconi.slice(0, 6).map((l) => [l.label, l.path])]] : []),
    ['Study in Italy', links.italy.slice(0, links.bocconi ? 8 : 6).map((l) => [l.label, l.path])],
  ];
  const a = 'text-[13px] text-[#555555] hover:text-[#5a4bda] transition-colors';
  const social = 'w-10 h-10 rounded-[4px] bg-white flex items-center justify-center text-[#555555] hover:text-[#5a4bda] transition-all border border-[#eaeaea] shadow-sm hover:border-[#5a4bda]/30';
  return `<div class="sc" data-sc-footer>
<footer class="py-12 bg-[#fcfcfc] border-t border-[#eaeaea] relative z-10 overflow-hidden text-left"><div class="sc-wrap px-6">
<div class="grid grid-cols-2 md:grid-cols-3 ${links.bocconi ? 'lg:grid-cols-6' : 'lg:grid-cols-5'} gap-10 mb-12">
<div class="col-span-2 md:col-span-3 lg:col-span-1 flex flex-col items-start gap-5">
<a href="${home(lang)}" class="notranslate block shrink-0" translate="no"><img src="/logo.webp" alt="ItaloStudy Logo" width="140" height="33" loading="lazy" class="h-8 w-auto object-contain"></a>
<p class="text-[13px] text-[#555555] max-w-xs leading-relaxed">Empowering students for Italian entrance exams with expert-led preparation and strategic guidance for success.</p>
<div class="flex gap-3">${[['Instagram', 'https://www.instagram.com/italostudycom', 'Follow ItaloStudy on Instagram'], ['MessageCircle', 'https://chat.whatsapp.com/JZxQCS4A4ZO8k7bOEMYtTz', 'Join the ItaloStudy WhatsApp Community'], ['Linkedin', 'https://www.linkedin.com/company/italostudy', 'Follow ItaloStudy on LinkedIn']].map(([i, h, t]) => `<a href="${h}" target="_blank" rel="noopener noreferrer" aria-label="${t}" class="${social}">${icon(i, 'w-5 h-5')}</a>`).join('')}</div>
${storeBadges}
</div>
${cols.map(([title, items]) => `<div class="flex flex-col gap-4"><div class="text-[14px] font-bold text-[#333333] mb-2">${title}</div><ul class="flex flex-col gap-2.5">${items.map(([label, p]) => `<li><a href="${url(p)}"${ext(p)} class="${a}">${esc(label)}</a></li>`).join('')}</ul></div>`).join('\n')}
</div>
<div class="pt-8 border-t border-[#eaeaea] flex flex-col lg:flex-row justify-between items-center gap-8">
<div class="flex flex-col items-center lg:items-start gap-1"><p class="text-[13px] text-[#767676] font-medium">© <span data-sc-year>${year}</span> ITALOSTUDY PRIVATE LIMITED. ALL RIGHTS RESERVED.</p><p class="text-[11px] text-[#767676]">ItaloStudy is owned and operated by ITALOSTUDY PRIVATE LIMITED.</p><div class="flex flex-wrap justify-center lg:justify-start gap-6 mt-2">${[['Privacy', '/privacy'], ['Terms', '/terms'], ['Refunds', '/refund'], ...languages.filter(([l]) => l !== lang).map(([l, , name]) => [name, at[l]])].map(([l, p]) => `<a href="${p}" class="text-[13px] text-[#767676] hover:text-[#5a4bda] transition-colors">${l}</a>`).join('')}</div></div>
<div class="flex flex-wrap justify-center items-center gap-4 md:gap-6">${[['visa', 'Visa'], ['mastercard', 'Mastercard'], ['amex', 'Amex'], ['paypal', 'PayPal'], ['applepay', 'Apple Pay'], ['googlepay', 'Google Pay'], ['ideal', 'iDEAL'], ['pix', 'Pix'], ['upi', 'UPI'], ['cashapp', 'Cash App']].map(([f, n]) => `<img src="/payments/${f}.webp" alt="${n}" loading="lazy" class="h-4 md:h-5 w-auto object-contain opacity-90">`).join('')}</div>
</div></div></footer>
</div>`;
}
