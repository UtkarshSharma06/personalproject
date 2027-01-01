import { useEffect, useState, type ReactNode } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { getOptimizedImageUrl } from '@/lib/image-optimizer';
import FAQSchema from '@/components/seo/FAQSchema';
import StoreBadges from '@/components/apple/StoreBadges';
import { A, Img, More, Phone, Stars } from '@/components/apple/ui';
import { bocconiBooks, bocconiBundle, centsBooks, centsBundle, courses, imatBooks, imatBundle, mockPacks, storeUrl } from '@/data/home';
import { homeText, type HomeText } from '@/data/home-text';

const START = 'https://app.italostudy.com/auth';
const WHATSAPP = 'https://chat.whatsapp.com/JZxQCS4A4ZO8k7bOEMYtTz';

const icons: Record<string, ReactNode> = {
    mock: <><rect x="3" y="4" width="18" height="13" rx="2" /><path d="M8 21h8M12 17v4M9 10.5l2 2 4-4" /></>,
    paper: <path d="M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h4" />,
    book: <path d="M12 6c-2-1.5-5-2-9-2v14c4 0 7 .5 9 2 2-1.5 5-2 9-2V4c-4 0-7 .5-9 2zM12 6v14" />,
    dates: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" /></>,
    timer: <><circle cx="12" cy="13" r="8" /><path d="M12 9v4l2.5 2M9 2h6" /></>,
    papers: <path d="M8 3h11v14H8zM5 7v14h11M11 8h5M11 12h5" />,
    calculator: <><rect x="5" y="3" width="14" height="18" rx="2" /><path d="M8.5 7h7M8.5 12h.01M12 12h.01M15.5 12h.01M8.5 16.5h.01M12 16.5h.01M15.5 16.5h.01" /></>,
    list: <path d="M9 6h12M9 12h12M9 18h12M4 6h.01M4 12h.01M4 18h.01" />
};

const sectionQuestions = [10, 15, 15, 10, 10, 5];
const universityLogos: [string, number][] = [['Spienza', 119], ['milano', 148], ['bologana', 106], ['Pavia', 145], ['Padua', 173]];
const formImages = ['cent-s-practice-question-diagram', 'cent-s-reading-passage-question', 'cent-s-data-table-question'];

/** Live store prices by slug. Some slugs are stored with a leading space, so match on the trimmed one. */
function useStorePrices(format: (n: number) => string) {
    const [prices, setPrices] = useState<Record<string, number>>({});
    useEffect(() => {
        let active = true;
        (async () => {
            const { data } = await (supabase.from('store_products' as any) as any).select('slug, price').eq('is_active', true);
            if (active && Array.isArray(data)) {
                setPrices(Object.fromEntries(data.map((p: any) => [String(p.slug).trim(), Number(p.price)])));
            }
        })().catch(() => { /* keep the fallback prices */ });
        return () => { active = false; };
    }, []);
    return (slug: string, fallback: number) => format(prices[slug] || fallback);
}

/** Courses as set in the admin panel. The built-in list shows until they load. */
function useCourses() {
    const [list, setList] = useState(courses.map((c) => ({ ...c, img: c.img as string })));
    useEffect(() => {
        let active = true;
        (async () => {
            const { data } = await (supabase as any).from('courses').select('id, slug, title, launch_date, banner_url').eq('is_active', true);
            if (!active || !Array.isArray(data) || !data.length) return;
            const order = (slug: string) => { const i = courses.findIndex((c) => c.slug === slug); return i < 0 ? 99 : i; };
            const live = data.map((c: any) => {
                const known = courses.find((k) => k.slug === c.slug);
                const open = c.launch_date?.toLowerCase() !== 'coming soon';
                return {
                    slug: c.slug || c.id,
                    title: known?.title || c.title.trim(),
                    img: known?.img || getOptimizedImageUrl(c.banner_url, 800),
                    path: !open ? '/courses' : known?.open ? known.path : `/courses/${c.slug || c.id}`,
                    open
                };
            });
            live.sort((a, b) => Number(b.open) - Number(a.open) || order(a.slug) - order(b.slug));
            setList(live.filter((c) => c.img).slice(0, 6));
        })().catch(() => { /* keep the built-in list */ });
        return () => { active = false; };
    }, []);
    return list;
}

/** The YouTube player loads only after a tap, so the page stays fast. */
function StudentVideo({ text }: { text: string[] }) {
    const [playing, setPlaying] = useState(false);
    return (
        <div className="ap-video">
            {playing
                ? <iframe src="https://www.youtube.com/embed/Q5-m1_gZoJI?autoplay=1&playsinline=1&rel=0" title={text[0]} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />
                : (
                    <button type="button" onClick={() => setPlaying(true)} aria-label={text[1]}>
                        <Img src="student-review-george" alt={text[2]} w={464} h={832} />
                        <span><svg width="26" height="30" viewBox="0 0 26 30" fill="currentColor" aria-hidden="true"><path d="M25 13.3a2 2 0 0 1 0 3.4L3 29.5a2 2 0 0 1-3-1.7V2.2A2 2 0 0 1 3 .5z" /></svg></span>
                    </button>
                )}
        </div>
    );
}

const Links = ({ items }: { items: string[][] }) => <>{items.map(([label, to]) => <More key={label} to={to}>{label}</More>)}</>;
/** A heading whose second half is grey */
const Two = ({ of }: { of: string[] }) => <>{of[0]} <span className="ap-g">{of[1]}</span></>;

export default function HomeSections({ text: x = homeText, lang }: { text?: HomeText; lang?: 'it' | 'tr' }) {
    const price = useStorePrices(x.shop.price);
    const courseList = useCourses();
    const { exam, practice, explain, papers, shop, table, app, students } = x;

    return (
        <main className="ap">
            <FAQSchema items={x.faq.items} />

            <section className="ap-w ap-intro">
                <h1><Two of={x.intro.title} /></h1>
                <div>
                    <p>{x.intro.text}</p>
                    <A to={START} className="ap-btn">{x.intro.button}</A>
                    <More to={WHATSAPP}>{x.intro.whatsapp}</More>
                </div>
            </section>

            <nav className={`ap-w ap-short ap-s${x.shortcuts.length}`} aria-label={x.shortcutsLabel}>
                {x.shortcuts.map(([icon, label, to]) => (
                    <A key={label} to={to}>
                        <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{icons[icon]}</svg>
                        {label}
                    </A>
                ))}
            </nav>

            <section className="ap-exam">
                <div className="ap-w">
                    <h2><span>{exam.title[0]}</span> <span>{exam.title[1]}</span></h2>
                    <p className="ap-lead">{exam.text}</p>
                    <div className="ap-links"><Links items={exam.links} /></div>
                    <div className="ap-laptop">
                        <div><Img src="cent-s-proctored-mock-test" alt={exam.alts[0]} w={2116} h={1322} /></div>
                        <Img src="exam-proctoring-camera-check" alt={exam.alts[1]} w={560} h={626} className="ap-cam" />
                    </div>
                    <div className="ap-facts">
                        {exam.facts.map(([name, text]) => <div key={name}><h3>{name}</h3><p>{text}</p></div>)}
                    </div>
                </div>
            </section>

            <section className="ap-w ap-sec ap-center">
                <h2><Two of={practice.title} /></h2>
                <div className="ap-links"><Links items={practice.links} /></div>
                <div className="ap-forms">
                    {practice.forms.map(([name, text, alt], i) => <div key={name}><h3>{name}</h3><p>{text}</p><Phone src={formImages[i]} alt={alt} /></div>)}
                </div>
            </section>

            <section className="ap-grey ap-why">
                <div className="ap-w">
                    <div>
                        <h2><Two of={explain.title} /></h2>
                        {explain.text.map((p) => <p key={p}>{p}</p>)}
                        <Links items={[explain.link]} />
                    </div>
                    <div className="ap-pair">
                        <Phone src="cent-s-question-solution-graph" alt={explain.alts[0]} />
                        <Phone src="cent-s-detailed-explanation" alt={explain.alts[1]} />
                    </div>
                </div>
            </section>

            <section className="ap-w ap-sec">
                <h2>{papers.title}</h2>
                <div className="ap-tiles">
                    <div className="ap-tile ap-4">
                        <h3>{papers.cents.title}</h3>
                        <p>{papers.cents.text}</p>
                        <div className="ap-links"><Links items={papers.cents.links} /></div>
                        <ul className="ap-ticks">
                            {papers.cents.sections.map((name, s) => (
                                <li key={name}><span aria-hidden="true">{Array.from({ length: sectionQuestions[s] }, (_, i) => <i key={i} />)}</span><b>{sectionQuestions[s]}</b>{name}</li>
                            ))}
                        </ul>
                    </div>
                    <div className="ap-tile ap-2">
                        <h3>{papers.imat.title}</h3>
                        <p>{papers.imat.text}</p>
                        <Links items={[papers.imat.link]} />
                        <div className="ap-years" aria-hidden="true">{Array.from({ length: 11 }, (_, i) => <span key={i}>’{16 + i}</span>)}</div>
                    </div>
                    <div className="ap-tile ap-2 ap-purple">
                        <h3>{papers.score.title}</h3>
                        <p>{papers.score.text}</p>
                        <Links items={[papers.score.link]} />
                        <dl className="ap-marks">
                            {papers.score.marks.map(([name, mark]) => <div key={name}><dt>{name}</dt><dd>{mark}</dd></div>)}
                        </dl>
                    </div>
                    {papers.bocconi && (
                        <div className="ap-tile ap-6">
                            <h3>{papers.bocconi.title}</h3>
                            <p>{papers.bocconi.text}</p>
                            <div className="ap-links"><Links items={papers.bocconi.links} /></div>
                            <ul className="ap-ticks">
                                {papers.bocconi.sections.map(([name, n]) => (
                                    <li key={name}><span aria-hidden="true">{Array.from({ length: n }, (_, i) => <i key={i} />)}</span><b>{n}</b>{name}</li>
                                ))}
                            </ul>
                        </div>
                    )}
                    <div className="ap-tile ap-4">
                        <h3>{papers.tolc.title}</h3>
                        <p>{papers.tolc.text}</p>
                        <div className="ap-links"><Links items={papers.tolc.links} /></div>
                        <ul className="ap-tolc">{papers.tolc.tests.map(([name, field]) => <li key={name}><b>{name}</b>{field}</li>)}</ul>
                    </div>
                </div>
            </section>

            <section className="ap-grey ap-shop">
                <div className="ap-w">
                    <h2>{shop.title}</h2>

                    <div className="ap-shelf">
                        <div className="ap-head">
                            <div><h3>{shop.mocks.title}</h3><p>{shop.mocks.text}</p></div>
                            <More to={storeUrl('products')}>{shop.mocks.link}</More>
                        </div>
                        <div className="ap-row">
                            {mockPacks.map((p) => (
                                <A key={p.slug} to={storeUrl(p.slug)}>
                                    <Img src={p.img} alt={shop.mocks.alt(p.name)} w={440} h={440} />
                                    <h4>{p.name}</h4><p>{shop.packs[p.slug] || p.text}</p><p className="ap-price">{price(p.slug, p.price)}</p>
                                </A>
                            ))}
                        </div>
                    </div>

                    <div className="ap-shelf">
                        <div className="ap-head">
                            <div><h3>{shop.bocconi.title}</h3><p>{shop.bocconi.text(price(bocconiBooks[0].slug, 9), price(bocconiBundle, 29))}</p></div>
                            <div className="ap-links"><More to={storeUrl(bocconiBundle)}>{shop.bocconi.links[0]}</More><More to="/bocconi">{shop.bocconi.links[1]}</More></div>
                        </div>
                        <div className="ap-row ap-row5">
                            {bocconiBooks.map((b) => <A key={b.slug} to={storeUrl(b.slug)}><Img src={b.img} alt={shop.bocconi.alt(b.name)} w={440} h={660} /></A>)}
                            <A to={storeUrl(bocconiBundle)} className="ap-all"><b>{price(bocconiBundle, 29)}</b><span>{shop.bocconi.set}</span></A>
                        </div>
                    </div>

                    <div className="ap-shelf">
                        <div className="ap-head">
                            <div><h3>{shop.imat.title}</h3><p>{shop.imat.text(price(imatBooks[0].slug, 12), price(imatBundle, 49))}</p></div>
                            <div className="ap-links"><More to={storeUrl(imatBundle)}>{shop.imat.links[0]}</More><More to="/imat-preparation-books">{shop.imat.links[1]}</More></div>
                        </div>
                        <div className="ap-row ap-row5">
                            {imatBooks.map((b) => <A key={b.slug} to={storeUrl(b.slug)}><Img src={b.img} alt={shop.imat.alt(b.name)} w={440} h={660} /></A>)}
                        </div>
                    </div>

                    <div className="ap-shelf">
                        <div className="ap-head">
                            <div><h3>{shop.cents.title}</h3><p>{shop.cents.text(price(centsBooks[0].slug, 9), price(centsBundle, 35))}</p></div>
                            <div className="ap-links"><More to={storeUrl(centsBundle)}>{shop.cents.links[0]}</More><More to="/best-books-for-cent-s-2027">{shop.cents.links[1]}</More></div>
                        </div>
                        <div className="ap-row">
                            {centsBooks.map((b) => <A key={b.slug} to={storeUrl(b.slug)}><Img src={b.img} alt={shop.cents.alt(b.name)} w={440} h={440} /></A>)}
                        </div>
                    </div>
                </div>
            </section>

            <section className="ap-w ap-sec">
                <div className="ap-head">
                    <h2><Two of={x.courses.title} /></h2>
                    <More to="/courses">{x.courses.link}</More>
                </div>
                <div className="ap-courses">
                    {courseList.map((c) => {
                        const name = x.courses.names[c.slug] || c.title;
                        return (
                            <A key={c.slug} to={c.path}>
                                <Img src={c.img} alt={x.courses.alt(name)} w={800} h={450} />
                                <h3>{name}</h3>
                                <p className={c.open ? 'ap-open' : undefined}>{c.open ? x.courses.open : x.courses.soon}</p>
                            </A>
                        );
                    })}
                </div>
            </section>

            <section className="ap-w ap-sec">
                <h2><Two of={table.title} /></h2>
                <table className={`ap-table ap-t${table.head.length}`}>
                    <thead><tr><td />{table.head.map((name) => <th key={name} scope="col">{name}</th>)}</tr></thead>
                    <tbody>
                        {table.rows.map(([name, ...cells]) => (
                            <tr key={name}><th scope="row">{name}</th>{cells.map(([text, small], i) => <td key={i}>{text}{small && <small>{small}</small>}</td>)}</tr>
                        ))}
                        <tr>
                            <th scope="row">{table.more}</th>
                            {table.links.map((items, i) => <td key={i}><Links items={items} /></td>)}
                        </tr>
                    </tbody>
                </table>
            </section>

            <section className="ap-grey ap-why ap-app">
                <div className="ap-w">
                    <div>
                        <h2>{app.title}</h2>
                        <p>{app.text}</p>
                        <StoreBadges lang={lang} />
                        <More to="/app">{app.link}</More>
                    </div>
                    <div className="ap-pair">
                        <Phone src="italostudy-app-home" alt={app.alts[0]} />
                        <Phone src="italostudy-app-study-plan" alt={app.alts[1]} />
                    </div>
                </div>
            </section>

            <section className="ap-w ap-sec">
                <div className="ap-head">
                    <h2 className="ap-h2s">{students.title}</h2>
                    <p className="ap-rating"><b>{students.rating[0]}</b><Stars label={students.rating[2]} /><span className="ap-g">{students.rating[1]}</span></p>
                </div>
                <div className="ap-unis">{universityLogos.map(([file, h], i) => <img key={file} src={`/${file}.webp`} alt={students.universities[i]} width={400} height={h} loading="lazy" decoding="async" />)}</div>
                <div className="ap-story">
                    <figure>
                        <blockquote>{students.story.quote}</blockquote>
                        <figcaption><b>George Sadrish Veliyath</b>{students.story.university}</figcaption>
                        <p><b>{students.story.score[0]}</b>{students.story.score[1]}</p>
                    </figure>
                    <StudentVideo text={students.story.video} />
                </div>
                <div className="ap-quotes">{students.reviews.map(([text, name]) => <figure key={name}><blockquote>{text}</blockquote><figcaption>{name}</figcaption></figure>)}</div>
                {students.note && <p className="ap-note">{students.note}</p>}
            </section>

            <section className="ap-grey ap-guides">
                <div className="ap-w">
                    <h2><Two of={x.guides.title} /></h2>
                    <div>
                        {x.guides.groups.map((g) => (
                            <div key={g.title}><h3>{g.title}</h3><ul>{g.links.map(([label, to]) => <li key={label}><A to={to}>{label}</A></li>)}</ul></div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="ap-w ap-sec ap-faq">
                <div><h2 className="ap-h2s">{x.faq.title}</h2><More to="/contact">{x.faq.link}</More></div>
                <div>
                    {x.faq.items.map((f, i) => (
                        <details key={f.question} open={i < 2}>
                            <summary>{f.question.replace('CEnT-S', 'CEnT‑S')}<svg width="16" height="16" viewBox="0 0 16 16" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M8 1v14M1 8h14" /></svg></summary>
                            <p>{f.answer.replace('CEnT-S', 'CEnT‑S')}</p>
                            <More to={f.link[1]}>{f.link[0]}</More>
                        </details>
                    ))}
                </div>
            </section>
        </main>
    );
}
