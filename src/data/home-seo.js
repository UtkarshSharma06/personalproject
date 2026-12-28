const plain = (text) => text.replace(/‑/g, '-');
const both = (title) => plain(title.join(' '));

/** Turns a homepage text (home-tr.js, home-it.js) into its PAGE_SEO entry for api/static-seo-router.js. */
export const homeEntry = (home, { canonical, labels, links }) => ({
    title: home.seo.title,
    description: home.seo.description,
    canonical,
    h1: both(home.intro.title),
    intro: home.intro.text,
    labels,
    table: {
        caption: both(home.table.title),
        headers: ['', ...home.table.head.map(plain)],
        rows: home.table.rows.map(([name, ...cells]) => [name, ...cells.map((cell) => plain(cell.join('. ')))])
    },
    sections: [
        { heading: both(home.exam.title), paragraphs: [home.exam.text, ...home.exam.facts.map(([name, text]) => `${name}: ${text}`)] },
        { heading: both(home.practice.title), paragraphs: home.practice.forms.map(([name, text]) => `${name}: ${text}`) },
        { heading: both(home.explain.title), paragraphs: home.explain.text },
        ...[home.papers.cents, home.papers.imat, home.papers.score, home.papers.tolc].map(({ title, text }) => ({ heading: title, paragraphs: [text] })),
        { heading: home.shop.title, paragraphs: [home.shop.mocks.text] },
        { heading: both(home.courses.title), paragraphs: [Object.values(home.courses.names).join(', ') + '.'] },
        { heading: home.app.title, paragraphs: [home.app.text] },
        { heading: home.students.title, paragraphs: [home.students.universities.join(', ') + '.', home.students.story.quote + ' George Sadrish Veliyath'] }
    ].map(({ heading, paragraphs }) => ({ heading: plain(heading), paragraphs: paragraphs.map(plain) })),
    faqs: home.faq.items.map(({ question, answer }) => ({ question, answer })),
    relatedLinks: home.guides.groups
        .flatMap((group) => group.links)
        .filter(([, href]) => !href.includes('#'))
        .map(([label, href]) => ({ href, label: plain(label) }))
        .concat(links)
});
