// Exam and admission guides are written once, as short text, in this folder.
// The React page (src/components/guides/GuidePage.tsx), the HTML sent to search engines
// (api/static-seo-router.js) and the plain pages in public/ (scripts/guides/build.mjs) all read it.
//
// Top: "key: value" lines, then ---. Body:
//   ## Tab name | Heading     ### Smaller heading     - list     1. steps
//   | a | b |  table, first row is the header         > note
//   ? question, then = answer                          [text](/link)  **bold**

/** Puts an empty line where a list or table starts or ends, so each becomes its own block. */
const kind = (line) => (line.startsWith('- ') ? 'ul' : /^\d+\. /.test(line) ? 'ol' : line.startsWith('|') ? 'table' : 'text');
const separate = (text) => text.split('\n').map((line, i, all) => (
  i && line && all[i - 1] && kind(line) !== kind(all[i - 1]) && !/^##/.test(all[i - 1]) ? `\n${line}` : line
)).join('\n');

export function parseGuide(slug, source) {
  const [top, ...rest] = source.trim().split('\n---\n');
  const meta = Object.fromEntries(top.split('\n').map((line) => {
    const at = line.indexOf(':');
    return [line.slice(0, at).trim(), line.slice(at + 1).trim()];
  }));
  const intro = { blocks: [] };
  const sections = [];
  const faqs = [];
  let blocks = intro.blocks;
  for (const chunk of separate(rest.join('\n---\n').trim()).split(/\n\s*\n/)) {
    const lines = chunk.split('\n').map((line) => line.trim());
    if (lines[0].startsWith('## ')) {
      const [tab, heading = tab] = lines.shift().slice(3).split(' | ');
      sections.push({ id: tab.toLowerCase().replace(/[^a-z0-9]+/g, '-'), tab, heading, blocks: [] });
      blocks = sections[sections.length - 1].blocks;
      if (!lines.length) continue;
    }
    if (lines[0].startsWith('### ')) {
      blocks.push({ type: 'h3', text: lines.shift().slice(4) });
      if (!lines.length) continue;
    }
    const first = lines[0];
    if (first.startsWith('? ')) {
      faqs.push({ question: first.slice(2), answer: lines.slice(1).join(' ').replace(/^= /, '') });
    } else if (first.startsWith('- ')) {
      blocks.push({ type: 'ul', items: lines.map((line) => line.slice(2)) });
    } else if (/^\d+\. /.test(first)) {
      blocks.push({ type: 'ol', items: lines.map((line) => line.replace(/^\d+\. /, '')) });
    } else if (first.startsWith('|')) {
      const [head, ...rows] = lines.map((line) => line.split('|').slice(1, -1).map((cell) => cell.trim()));
      blocks.push({ type: 'table', head, rows });
    } else if (first.startsWith('> ')) {
      blocks.push({ type: 'note', text: lines.map((line) => line.replace(/^> ?/, '')).join(' ') });
    } else {
      blocks.push({ type: 'p', text: lines.join(' ') });
    }
  }
  const pairs = (value) => (value ? value.split(' ; ').map((item) => item.split(' | ')) : []);
  return {
    slug,
    ...meta,
    stats: pairs(meta.stats),
    sources: pairs(meta.sources),
    related: pairs(meta.related),
    lead: intro.blocks,
    sections,
    faqs,
  };
}

/** Splits a line into plain text, bold text and links. */
export function inline(text) {
  return text.split(/(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*)/).filter(Boolean).map((part) => {
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) return { text: link[1], href: link[2] };
    return part.startsWith('**') ? { text: part.slice(2, -2), bold: true } : { text: part };
  });
}

export const plain = (text) => inline(text).map((part) => part.text).join('');

const escape = (text) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const rich = (text) => inline(text).map(({ text: words, href, bold }) => {
  if (href) return `<a href="${escape(href)}">${escape(words)}</a>`;
  return bold ? `<strong>${escape(words)}</strong>` : escape(words);
}).join('');

export function blocksToHtml(blocks) {
  return blocks.map((block) => {
    if (block.type === 'h3') return `<h3>${rich(block.text)}</h3>`;
    if (block.type === 'ul' || block.type === 'ol') {
      return `<${block.type}>${block.items.map((item) => `<li>${rich(item)}</li>`).join('')}</${block.type}>`;
    }
    if (block.type === 'table') {
      const row = (cells, tag) => `<tr>${cells.map((cell) => `<${tag}>${rich(cell)}</${tag}>`).join('')}</tr>`;
      return `<div class="guide-table"><table><thead>${row(block.head, 'th')}</thead><tbody>${block.rows.map((cells) => row(cells, 'td')).join('')}</tbody></table></div>`;
    }
    if (block.type === 'note') return `<p class="guide-note">${rich(block.text)}</p>`;
    return `<p>${rich(block.text)}</p>`;
  }).join('\n');
}

export const sourcesToHtml = (guide) => (guide.sources.length
  ? `<p class="guide-sources">Checked in December 2026 against ${guide.sources.map(([label, href]) => `<a href="${escape(href)}" rel="noopener">${escape(label)}</a>`).join(', ')}.</p>`
  : '');

/** What api/static-seo-router.js needs to send the same page to search engines. */
export function guideSeo(guide) {
  return {
    title: `${guide.title} | ItaloStudy`,
    description: guide.description,
    canonical: `https://italostudy.com/${guide.slug}`,
    h1: guide.h1,
    intro: guide.intro,
    html: `\n${guide.stats.length ? `<ul>${guide.stats.map(([value, label]) => `<li><strong>${escape(value)}</strong> ${escape(label)}</li>`).join('')}</ul>\n` : ''}${blocksToHtml(guide.lead)}\n${guide.sections
      .map(({ heading, blocks }) => `<section class="ssr-section"><h2>${escape(heading)}</h2>\n${blocksToHtml(blocks)}</section>`).join('\n')}\n${sourcesToHtml(guide)}`,
    faqs: guide.faqs.map(({ question, answer }) => ({ question, answer: plain(answer) })),
    relatedLinks: guide.related.map(([label, href]) => ({ label, href })),
  };
}
