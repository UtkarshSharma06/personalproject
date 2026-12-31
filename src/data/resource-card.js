// Card of one free resource, used by api/resources-ssr.js and scripts/static-css/build.mjs
const categoryMap = {
  'imat-prep': 'IMAT 2027',
  'cent-s-prep': 'CEnT-S 2027',
  'guide': 'Official Guide',
  'paper': 'Past Paper',
};

function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

export function renderResourceCard(res) {
  const category = categoryMap[res.exam_type] || res.exam_type || 'RESOURCE';
  const description = escapeHtml(res.description || 'Study guides and preparation material for this exam.');
  const title = escapeHtml(res.title || 'Resource');
  const date = new Date(res.created_at).toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric', timeZone: 'UTC' });

  return `
    <div class="group flex flex-col bg-white border-2 border-slate-100 rounded-[2.5rem] p-8 hover:border-indigo-100 hover:shadow-2xl hover:shadow-indigo-500/10 transition-all duration-500 hover:-translate-y-2 h-full">
      <div class="flex items-center justify-between mb-8">
        <div class="w-14 h-14 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-600 border-2 border-indigo-100 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-500">
          <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"></path><polyline points="14.5 2 14.5 8 20 8"></polyline></svg>
        </div>
        <span class="bg-slate-50 text-slate-400 px-4 py-2 rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-sm border border-slate-100 group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-colors">${escapeHtml(category)}</span>
      </div>
      <div class="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">
        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"></rect><line x1="16" x2="16" y1="2" y2="6"></line><line x1="8" x2="8" y1="2" y2="6"></line><line x1="3" x2="21" y1="10" y2="10"></line></svg>
        ${date}
      </div>
      <div>
        <h2 class="text-2xl font-black text-slate-900 leading-tight mb-4 group-hover:text-indigo-600 transition-colors uppercase tracking-tight line-clamp-2">${title}</h2>
        <p class="text-[13px] text-slate-500 font-medium leading-relaxed mb-10 line-clamp-3">${description}</p>
      </div>
      <div class="mt-auto">
        <a href="/resources/${escapeHtml(res.slug)}" class="w-full bg-slate-900 hover:bg-indigo-600 text-white rounded-2xl h-14 font-black uppercase tracking-widest transition-all shadow-xl shadow-slate-900/10 flex items-center justify-center gap-3">
          Open Resource
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
        </a>
      </div>
    </div>`;
}
