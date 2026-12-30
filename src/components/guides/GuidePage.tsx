import React from 'react';
import { useLocation } from 'react-router-dom';
import { ChevronRight, HelpCircle } from 'lucide-react';
import Layout from '@/components/Layout';
import SEOHead from '@/components/seo/SEOHead';
import FAQSchema from '@/components/seo/FAQSchema';
import LanguageLinks from '@/components/seo/LanguageLinks';
import CTASection from '@/components/exams/CTASection';
import KnowledgeHubSidebar from '@/components/exams/KnowledgeHubSidebar';
import PageNavigation from '@/components/exams/PageNavigation';
import { LocalizedLink as Link } from '@/components/LocalizedLink';
import { centsLinks, imatLinks, studyItalyLinks, tolcLinks } from '@/lib/nav-links';
import { getBreadcrumbSchema } from '@/utils/seo-schemas';
import { inline, plain } from '@/data/guides/format.js';

type Block =
    | { type: 'h3' | 'p' | 'note'; text: string }
    | { type: 'ul' | 'ol'; items: string[] }
    | { type: 'table'; head: string[]; rows: string[][] };

export interface Guide {
    slug: string;
    title: string;
    description: string;
    label: string;
    h1: string;
    intro: string;
    italian?: string;
    turkish?: string;
    stats: string[][];
    sources: string[][];
    related: string[][];
    lead: Block[];
    sections: { id: string; tab: string; heading: string; blocks: Block[] }[];
    faqs: { question: string; answer: string }[];
}

const clusters = {
    cents: { hub: { name: 'CEnT-S', item: '/cent-s' }, links: centsLinks, more: 'More CEnT-S guides', cta: 'Try a CEnT-S mock test' },
    imat: { hub: { name: 'IMAT', item: '/imat' }, links: imatLinks, more: 'More IMAT guides', cta: 'Try an IMAT mock test' },
    tolc: { hub: { name: 'TOLC', item: '/tolc-exam-ultimate-guide-2027' }, links: tolcLinks, more: 'More TOLC guides', cta: 'Practise for the TOLC' },
    'study-italy': { hub: { name: 'Study in Italy', item: '/study-in-italy-guide-2027' }, links: studyItalyLinks, more: 'More guides to studying in Italy', cta: 'Start practising free' },
};

const linkClass = 'text-indigo-600 font-semibold underline underline-offset-2 hover:text-indigo-800';

const Text = ({ children }: { children: string }) => (
    <>
        {inline(children).map(({ text, href, bold }: { text: string; href?: string; bold?: boolean }, i: number) => {
            if (href) return <a key={i} href={href} className={linkClass} {...(href.startsWith('http') && { rel: 'noopener' })}>{text}</a>;
            return bold ? <strong key={i} className="font-bold text-slate-900">{text}</strong> : text;
        })}
    </>
);

const BlockView = ({ block }: { block: Block }) => {
    switch (block.type) {
        case 'h3':
            return <h3 className="text-xl font-black text-slate-900 pt-4"><Text>{block.text}</Text></h3>;
        case 'ul':
            return (
                <ul className="list-disc pl-6 space-y-2 marker:text-indigo-500">
                    {block.items.map((item) => <li key={item} className="pl-1"><Text>{item}</Text></li>)}
                </ul>
            );
        case 'ol':
            return (
                <ol className="space-y-4">
                    {block.items.map((item, i) => (
                        <li key={item} className="flex gap-4">
                            <span className="shrink-0 w-8 h-8 rounded-full bg-indigo-600 text-white text-sm font-black flex items-center justify-center">{i + 1}</span>
                            <span className="min-w-0"><Text>{item}</Text></span>
                        </li>
                    ))}
                </ol>
            );
        case 'table':
            return (
                <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-4 md:p-6 overflow-x-auto">
                    <table className="w-full text-left text-sm md:text-base">
                        <thead>
                            <tr className="border-b border-slate-200">
                                {block.head.map((cell, i) => <th key={i} className="py-3 px-3 text-sm font-bold text-slate-500">{cell}</th>)}
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {block.rows.map((row, i) => (
                                <tr key={i}>
                                    {row.map((cell, j) => <td key={j} className={`py-3 px-3 align-top ${j === 0 ? 'font-bold text-slate-900' : ''}`}><Text>{cell}</Text></td>)}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            );
        case 'note':
            return <p className="bg-amber-50 border border-amber-100 rounded-2xl p-5 text-amber-900"><Text>{block.text}</Text></p>;
        default:
            return <p><Text>{block.text}</Text></p>;
    }
};

/** One guide, written in src/data/guides. The address picks which one. */
export default function GuidePage({ guides, cluster }: { guides: Record<string, Guide>; cluster: keyof typeof clusters }) {
    const slug = useLocation().pathname.replace(/^\/((it|tr)\/)?/, '').replace(/\/$/, '');
    const guide = guides[slug];
    const { hub, links, more, cta } = clusters[cluster];
    const tabs = React.useMemo(() => [
        { id: 'overview', label: 'Overview' },
        ...guide.sections.map(({ id, tab }) => ({ id, label: tab })),
        { id: 'faqs', label: 'FAQs' },
    ], [guide]);
    const [activeSection, setActiveSection] = React.useState('overview');
    const faqs = React.useMemo(() => guide.faqs.map(({ question, answer }) => ({ question, answer: plain(answer) })), [guide]);

    return (
        <Layout
            variant="public"
            subNavigation={<PageNavigation sections={tabs} activeSection={activeSection} setActiveSection={setActiveSection} />}
        >
            <SEOHead
                title={guide.title}
                description={guide.description}
                schemas={[getBreadcrumbSchema([
                    { name: 'Home', item: '/' },
                    hub,
                    { name: guide.label, item: `/${guide.slug}` },
                ])]}
            />
            <FAQSchema items={faqs} />

            <div className="bg-slate-50 min-h-screen">
                <main className="container mx-auto px-4 pt-14 pb-12">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                        <div className="lg:col-span-4 hidden lg:block">
                            <div className="sticky top-32 self-start">
                                <KnowledgeHubSidebar examType={cluster} />
                            </div>
                        </div>

                        <div className="lg:col-span-8 min-w-0 space-y-14 text-base md:text-lg text-slate-600 leading-relaxed">
                            <section id="overview" className="scroll-mt-[120px] space-y-6">
                                <h1 className="text-4xl md:text-6xl font-black text-slate-900 leading-[1.1]">{guide.h1}</h1>
                                <p className="text-xl text-slate-600 leading-relaxed font-medium">{guide.intro}</p>
                                {guide.stats.length > 0 && (
                                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                        {guide.stats.map(([value, label]) => (
                                            <div key={label} className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm text-center">
                                                <div className="text-2xl font-black text-slate-900">{value}</div>
                                                <div className="text-sm font-medium text-slate-500 leading-snug mt-1">{label}</div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                                {guide.lead.map((block, i) => <BlockView key={i} block={block} />)}
                                {(guide.italian || guide.turkish) && <LanguageLinks it={guide.italian} tr={guide.turkish} />}
                            </section>

                            {guide.sections.map(({ id, heading, blocks }) => (
                                <section key={id} id={id} className="scroll-mt-[120px] space-y-5">
                                    <h2 className="text-2xl md:text-3xl font-black text-slate-900">{heading}</h2>
                                    {blocks.map((block, i) => <BlockView key={i} block={block} />)}
                                </section>
                            ))}

                            <section id="faqs" className="scroll-mt-[120px]">
                                <h2 className="text-2xl md:text-3xl font-black text-slate-900 mb-8 flex items-center gap-3">
                                    <HelpCircle className="text-indigo-600" size={28} /> Frequently Asked Questions
                                </h2>
                                <div className="space-y-4">
                                    {guide.faqs.map(({ question, answer }) => (
                                        <div key={question} className="bg-white p-6 md:p-8 rounded-3xl border border-slate-100 shadow-sm">
                                            <h3 className="text-lg md:text-xl font-black text-slate-900 mb-3">{question}</h3>
                                            <p><Text>{answer}</Text></p>
                                        </div>
                                    ))}
                                </div>
                                {guide.sources.length > 0 && (
                                    <p className="text-sm text-slate-500 mt-8">
                                        Checked in December 2026 against{' '}
                                        {guide.sources.map(([label, href], i) => (
                                            <React.Fragment key={href}>{i > 0 && ', '}<a href={href} rel="noopener" className={linkClass}>{label}</a></React.Fragment>
                                        ))}.
                                    </p>
                                )}
                            </section>

                            <section className="pt-12 border-t border-slate-200">
                                <h2 className="text-2xl font-black text-slate-900 mb-8">{more}</h2>
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                    {links.filter(({ path }) => path !== `/${guide.slug}`).map(({ path, label }) => (
                                        <Link key={path} to={path} className="group bg-white p-5 rounded-2xl border border-slate-100 shadow-sm hover:border-indigo-600 transition-colors flex items-center justify-between">
                                            <span className="font-bold text-slate-600 group-hover:text-slate-900 transition-colors text-sm">{label}</span>
                                            <ChevronRight className="text-slate-300 group-hover:text-indigo-600 shrink-0" size={18} />
                                        </Link>
                                    ))}
                                </div>
                            </section>

                            <CTASection
                                fieldKeyPrefix="guide_cta"
                                title={cta}
                                subtitle="A free account includes one full mock test and five practice questions every day."
                                buttonText="Start free"
                            />
                        </div>
                    </div>
                </main>
            </div>
        </Layout>
    );
}
