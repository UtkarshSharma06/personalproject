import { useEffect, useState, type ReactNode } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { getOptimizedImageUrl } from '@/lib/image-optimizer';
import FAQSchema from '@/components/seo/FAQSchema';
import StoreBadges from '@/components/apple/StoreBadges';
import { A, Img, More, Phone, Stars } from '@/components/apple/ui';
import { centsBooks, centsBundle, courses, guides, homeFaqs, imatBooks, imatBundle, mockPacks, storeUrl } from '@/data/home';

const START = 'https://app.italostudy.com/auth';
const WHATSAPP = 'https://chat.whatsapp.com/JZxQCS4A4ZO8k7bOEMYtTz';

const shortcuts: [string, string, ReactNode][] = [
    ['CEnT‑S mock test', '/cent-s-mock', <><rect x="3" y="4" width="18" height="13" rx="2" /><path d="M8 21h8M12 17v4M9 10.5l2 2 4-4" /></>],
    ['CEnT‑S sample paper', '/cent-s-previous-year-papers-pdf', <path d="M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h4" />],
    ['CEnT‑S books PDF', '/cent-s-exam-preparation-book-pdf-free-download', <path d="M12 6c-2-1.5-5-2-9-2v14c4 0 7 .5 9 2 2-1.5 5-2 9-2V4c-4 0-7 .5-9 2zM12 6v14" />],
    ['CEnT‑S exam dates', '/cent-s-important-dates-2027', <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" /></>],
    ['IMAT mock test', '/imat-mock', <><circle cx="12" cy="13" r="8" /><path d="M12 9v4l2.5 2M9 2h6" /></>],
    ['IMAT past papers', '/imat-past-papers', <path d="M8 3h11v14H8zM5 7v14h11M11 8h5M11 12h5" />],
    ['IMAT score calculator', '/imat-score-calculator', <><rect x="5" y="3" width="14" height="18" rx="2" /><path d="M8.5 7h7M8.5 12h.01M12 12h.01M15.5 12h.01M8.5 16.5h.01M12 16.5h.01M15.5 16.5h.01" /></>],
    ['IMAT syllabus', '/imat-syllabus-2027', <path d="M9 6h12M9 12h12M9 18h12M4 6h.01M4 12h.01M4 18h.01" />]
];

const sections: [string, number][] = [['Reading', 10], ['Maths', 15], ['Reasoning', 15], ['Biology', 10], ['Chemistry', 10], ['Physics', 5]];
const tolcs = [['TOLC‑I', 'Engineering'], ['TOLC‑E', 'Economics'], ['TOLC‑F', 'Pharmacy'], ['TOLC‑SU', 'Humanities'], ['TOLC‑B', 'Biology']];
const universities: [string, string, number][] = [['Spienza', 'Sapienza University of Rome', 119], ['milano', 'University of Milan', 148], ['bologana', 'University of Bologna', 106], ['Pavia', 'University of Pavia', 145], ['Padua', 'University of Padua', 173]];
const reviews = [
    ['The interface is clean, the mock exams feel realistic, and the question bank covers all the main topics.', 'Angelo Fernando'],
    ['Lots of questions for practice and easy to understand lectures.', 'Devashish Parihar'],
    ['Holds plenty of mock tests, and in general is super generous with its resources.', 'galuh iswardani']
];

const euro = (n: number) => `€${Number.isInteger(n) ? n : n.toFixed(2)}`;

/** Live store prices by slug. Some slugs are stored with a leading space, so match on the trimmed one. */
function useStorePrices() {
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
    return (slug: string, fallback: number) => euro(prices[slug] || fallback);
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
function StudentVideo() {
    const [playing, setPlaying] = useState(false);
    return (
        <div className="ap-video">
            {playing
                ? <iframe src="https://www.youtube.com/embed/Q5-m1_gZoJI?autoplay=1&playsinline=1&rel=0" title="George’s ItaloStudy review" allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />
                : (
                    <button type="button" onClick={() => setPlaying(true)} aria-label="Play George’s video review">
                        <Img src="student-review-george" alt="George Sadrish Veliyath, ItaloStudy student" w={464} h={832} />
                        <span><svg width="26" height="30" viewBox="0 0 26 30" fill="currentColor" aria-hidden="true"><path d="M25 13.3a2 2 0 0 1 0 3.4L3 29.5a2 2 0 0 1-3-1.7V2.2A2 2 0 0 1 3 .5z" /></svg></span>
                    </button>
                )}
        </div>
    );
}

export default function HomeSections() {
    const price = useStorePrices();
    const courseList = useCourses();

    return (
        <main className="ap">
            <FAQSchema items={homeFaqs} />

            <section className="ap-w ap-intro">
                <h1>CEnT‑S and IMAT mock tests. <span className="ap-g">Know the exam before you sit it.</span></h1>
                <div>
                    <p>Practice tests, sample papers, past papers and books for the 2027 exams.</p>
                    <A to={START} className="ap-btn">Start a free mock test</A>
                    <More to={WHATSAPP}>Join our WhatsApp group</More>
                </div>
            </section>

            <nav className="ap-w ap-short" aria-label="Popular pages">
                {shortcuts.map(([label, to, icon]) => (
                    <A key={to} to={to}>
                        <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{icon}</svg>
                        {label}
                    </A>
                ))}
            </nav>

            <section className="ap-exam">
                <div className="ap-w">
                    <h2><span>Proctored mock tests.</span> <span>As close as practice gets.</span></h2>
                    <p className="ap-lead">Full CEnT‑S and IMAT simulations with the real timing, the real marking and your camera on.</p>
                    <div className="ap-links">
                        <More to="/cent-s-mock">Free CEnT‑S mock test</More>
                        <More to="/imat-mock">Free IMAT mock test</More>
                        <More to="/pricing#global-plus">All plans</More>
                    </div>
                    <div className="ap-laptop">
                        <div><Img src="cent-s-proctored-mock-test" alt="A CEnT-S mock test on ItaloStudy: a reasoning question with a diagram, the exam timer and the question list" w={2116} h={1322} /></div>
                        <Img src="exam-proctoring-camera-check" alt="Exam proctoring panel showing the camera, face, phone and screen checks" w={560} h={626} className="ap-cam" />
                    </div>
                    <div className="ap-facts">
                        <div><h3>Camera check</h3><p>It watches for a phone, a second person or an empty chair.</p></div>
                        <div><h3>Exam timing</h3><p>140 minutes for CEnT‑S. 100 minutes for IMAT.</p></div>
                        <div><h3>Negative marking</h3><p>A wrong answer costs marks, so you learn when to skip.</p></div>
                        <div><h3>Your score at the end</h3><p>See your marks by subject and where you lost them.</p></div>
                    </div>
                </div>
            </section>

            <section className="ap-w ap-sec ap-center">
                <h2>CEnT‑S and IMAT practice questions. <span className="ap-g">In every form the exam uses.</span></h2>
                <div className="ap-links">
                    <More to="/cent-s-mock">CEnT‑S practice test</More>
                    <More to="/imat-question-bank">IMAT question bank</More>
                </div>
                <div className="ap-forms">
                    <div><h3>Diagrams</h3><p>Family trees, graphs, circuits and cells.</p><Phone src="cent-s-practice-question-diagram" alt="CEnT-S practice question with a family tree diagram" /></div>
                    <div><h3>Reading passages</h3><p>A paragraph to read, then the question.</p><Phone src="cent-s-reading-passage-question" alt="CEnT-S reading comprehension question with its passage" /></div>
                    <div><h3>Tables and data</h3><p>Find the numbers, then work it out.</p><Phone src="cent-s-data-table-question" alt="CEnT-S reasoning question with a data table" /></div>
                </div>
            </section>

            <section className="ap-grey ap-why">
                <div className="ap-w">
                    <div>
                        <h2>Detailed explanations. <span className="ap-g">Step by step.</span></h2>
                        <p>See how to reach the right answer, one line at a time. Then see why the one you picked was wrong.</p>
                        <p>Still stuck? Ask Doubtster about the question you’re on.</p>
                        <More to="/doubtster-ai-video-explanations">See how Doubtster works</More>
                    </div>
                    <div className="ap-pair">
                        <Phone src="cent-s-question-solution-graph" alt="A solved question with its graph and worked steps" />
                        <Phone src="cent-s-detailed-explanation" alt="Explanation of why each wrong option is wrong" />
                    </div>
                </div>
            </section>

            <section className="ap-w ap-sec">
                <h2>Sample papers, past papers and exam guides.</h2>
                <div className="ap-tiles">
                    <div className="ap-tile ap-4">
                        <h3>CEnT‑S sample paper and exam questions.</h3>
                        <p>CISIA has not released any past CEnT‑S papers. Practice with sample questions in the 2027 format instead.</p>
                        <div className="ap-links">
                            <More to="/cent-s-previous-year-papers-pdf">Sample paper</More>
                            <More to="/cent-s-exam-preparation-book-pdf-free-download">Exam questions PDF</More>
                        </div>
                        <ul className="ap-ticks">
                            {sections.map(([name, count]) => (
                                <li key={name}><span aria-hidden="true">{Array.from({ length: count }, (_, i) => <i key={i} />)}</span><b>{count}</b>{name}</li>
                            ))}
                        </ul>
                    </div>
                    <div className="ap-tile ap-2">
                        <h3>IMAT past papers, 2016 to 2026.</h3>
                        <p>Every paper as a PDF, with answers.</p>
                        <More to="/imat-past-papers">Open the papers</More>
                        <div className="ap-years" aria-hidden="true">{Array.from({ length: 11 }, (_, i) => <span key={i}>’{16 + i}</span>)}</div>
                    </div>
                    <div className="ap-tile ap-2 ap-purple">
                        <h3>IMAT score calculator.</h3>
                        <p>Enter your answers. Compare your score with past cutoffs.</p>
                        <More to="/imat-score-calculator">Work out your score</More>
                        <dl className="ap-marks">
                            <div><dt>Right</dt><dd>+1.5</dd></div>
                            <div><dt>Wrong</dt><dd>−0.4</dd></div>
                            <div><dt>Blank</dt><dd>0</dd></div>
                        </dl>
                    </div>
                    <div className="ap-tile ap-4">
                        <h3>TOLC 2027. Guide, syllabus and exam dates.</h3>
                        <p>Find the TOLC your degree asks for, then plan the exam.</p>
                        <div className="ap-links">
                            <More to="/tolc-exam-ultimate-guide-2027">TOLC guide</More>
                            <More to="/tolc-syllabus-2027">TOLC syllabus</More>
                            <More to="/tolc-mock-test-free-2027">TOLC mock test</More>
                        </div>
                        <ul className="ap-tolc">{tolcs.map(([name, field]) => <li key={name}><b>{name}</b>{field}</li>)}</ul>
                    </div>
                </div>
            </section>

            <section className="ap-grey ap-shop">
                <div className="ap-w">
                    <h2>Preparation books and mock test bundles.</h2>

                    <div className="ap-shelf">
                        <div className="ap-head">
                            <div><h3>CEnT‑S mock test bundles</h3><p>5 to 20 full‑length mock tests in PDF, with answer keys and solutions.</p></div>
                            <More to={storeUrl('products')}>See all mock bundles</More>
                        </div>
                        <div className="ap-row">
                            {mockPacks.map((p) => (
                                <A key={p.slug} to={storeUrl(p.slug)}>
                                    <Img src={p.img} alt={`CEnT-S ${p.name} mock test bundle`} w={440} h={440} />
                                    <h4>{p.name}</h4><p>{p.text}</p><p className="ap-price">{price(p.slug, p.price)}</p>
                                </A>
                            ))}
                        </div>
                    </div>

                    <div className="ap-shelf">
                        <div className="ap-head">
                            <div><h3>IMAT 2027 books</h3><p>Five theory books. 543 pages and 1,016 questions. {price(imatBooks[0].slug, 12)} each, or {price(imatBundle, 49)} for all five.</p></div>
                            <div className="ap-links"><More to={storeUrl(imatBundle)}>Get all five</More><More to="/imat-preparation-books">See the IMAT books</More></div>
                        </div>
                        <div className="ap-row ap-row5">
                            {imatBooks.map((b) => <A key={b.slug} to={storeUrl(b.slug)}><Img src={b.img} alt={`IMAT 2027 ${b.name} book`} w={440} h={660} /></A>)}
                        </div>
                    </div>

                    <div className="ap-shelf">
                        <div className="ap-head">
                            <div><h3>CEnT‑S 2027 books</h3><p>Six theory books. 707 pages and 465+ solved questions. {price(centsBooks[0].slug, 9)} each, or {price(centsBundle, 35)} for all six.</p></div>
                            <div className="ap-links"><More to={storeUrl(centsBundle)}>Get all six</More><More to="/best-books-for-cent-s-2027">See the CEnT‑S books</More></div>
                        </div>
                        <div className="ap-row">
                            {centsBooks.map((b) => <A key={b.slug} to={storeUrl(b.slug)}><Img src={b.img} alt={`CEnT-S 2027 ${b.name} book`} w={440} h={440} /></A>)}
                        </div>
                    </div>
                </div>
            </section>

            <section className="ap-w ap-sec">
                <div className="ap-head">
                    <h2>CEnT‑S and IMAT video courses. <span className="ap-g">In English.</span></h2>
                    <More to="/courses">View all courses</More>
                </div>
                <div className="ap-courses">
                    {courseList.map((c) => (
                        <A key={c.slug} to={c.path}>
                            <Img src={c.img} alt={`${c.title} video course`} w={800} h={450} />
                            <h3>{c.title}</h3>
                            <p className={c.open ? 'ap-open' : undefined}>{c.open ? 'Open now' : 'Coming soon'}</p>
                        </A>
                    ))}
                </div>
            </section>

            <section className="ap-w ap-sec">
                <h2>CEnT‑S 2027 and IMAT 2027. <span className="ap-g">Dates, syllabus and format.</span></h2>
                <table className="ap-table">
                    <thead><tr><td /><th scope="col">CEnT‑S 2027</th><th scope="col">IMAT 2027</th></tr></thead>
                    <tbody>
                        <tr><th scope="row">For degrees in</th><td>Engineering, science and architecture</td><td>Medicine, surgery and dentistry</td></tr>
                        <tr><th scope="row">Exam dates</th><td>February to August 2027<small>Several sessions, plus September</small></td><td>Mid‑September 2027, expected<small>One day for everyone</small></td></tr>
                        <tr><th scope="row">Registration</th><td>From January 2027<small>On the CISIA website</small></td><td>July 2027, expected<small>On Universitaly</small></td></tr>
                        <tr><th scope="row">Exam pattern</th><td>65 questions in 140 minutes</td><td>60 questions in 100 minutes</td></tr>
                        <tr><th scope="row">Marking</th><td>+1 right, −0.25 wrong, 0 blank</td><td>+1.5 right, −0.4 wrong, 0 blank</td></tr>
                        <tr><th scope="row">Syllabus</th><td>Reading, maths, reasoning, biology, chemistry, physics</td><td>Logic, general knowledge, biology, chemistry, physics, maths</td></tr>
                        <tr>
                            <th scope="row">Read more</th>
                            <td><More to="/cent-s-syllabus-2027">Syllabus</More><More to="/cent-s-important-dates-2027">Exam dates</More><More to="/cent-s-registration-process-2027">Registration</More></td>
                            <td><More to="/imat-syllabus-2027">Syllabus</More><More to="/imat-exam-dates-2027">Exam dates</More><More to="/imat-registration-2027">Registration</More></td>
                        </tr>
                    </tbody>
                </table>
            </section>

            <section className="ap-grey ap-why ap-app">
                <div className="ap-w">
                    <div>
                        <h2>Your exam prep app.</h2>
                        <p>Practice questions, mocks, lessons and books on your phone. Same account, same progress.</p>
                        <StoreBadges />
                        <More to="/app">See the app</More>
                    </div>
                    <div className="ap-pair">
                        <Phone src="italostudy-app-home" alt="ItaloStudy app home screen with weeks left to the exam and the daily streak" />
                        <Phone src="italostudy-app-study-plan" alt="Study plan in the ItaloStudy app, split by subject" />
                    </div>
                </div>
            </section>

            <section className="ap-w ap-sec">
                <div className="ap-head">
                    <h2 className="ap-h2s">Our students study in</h2>
                    <p className="ap-rating"><b>4.5 on Trustpilot</b><Stars /><span className="ap-g">100+ reviews</span></p>
                </div>
                <div className="ap-unis">{universities.map(([file, name, h]) => <img key={file} src={`/${file}.webp`} alt={name} width={400} height={h} loading="lazy" decoding="async" />)}</div>
                <div className="ap-story">
                    <figure>
                        <blockquote>“The ItaloStudy method transformed my preparation. I went from being uncertain to a top-tier candidate.”</blockquote>
                        <figcaption><b>George Sadrish Veliyath</b>University of Padua</figcaption>
                        <p><b>40/55</b>CEnT‑S score</p>
                    </figure>
                    <StudentVideo />
                </div>
                <div className="ap-quotes">{reviews.map(([text, name]) => <figure key={name}><blockquote>“{text}”</blockquote><figcaption>{name}</figcaption></figure>)}</div>
            </section>

            <section className="ap-grey ap-guides">
                <div className="ap-w">
                    <h2>Free guides. <span className="ap-g">From exam registration to your visa.</span></h2>
                    <div>
                        {guides.map((g) => (
                            <div key={g.title}><h3>{g.title}</h3><ul>{g.links.map(([label, to]) => <li key={to}><A to={to}>{label}</A></li>)}</ul></div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="ap-w ap-sec ap-faq">
                <div><h2 className="ap-h2s">Questions students ask</h2><More to="/contact">Contact support</More></div>
                <div>
                    {homeFaqs.map((f, i) => (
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
