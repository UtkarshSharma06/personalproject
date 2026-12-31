import React, { useEffect, useState } from 'react';
import Layout from '@/components/Layout';
import SEOHead from '@/components/seo/SEOHead';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
    BookOpen,
    Clock,
    CheckCircle2,
    ArrowRight,
    HelpCircle,
    ChevronRight,
    AlertCircle,
    Layers,
    ExternalLink,
    ShoppingCart,
    MonitorPlay,
    FileText,
    Download,
} from 'lucide-react';
import { LocalizedLink as Link } from '@/components/LocalizedLink';
import FAQSchema from '@/components/seo/FAQSchema';
import CTASection from '@/components/exams/CTASection';
import GlobalPlusPassPromo from '@/components/pricing/GlobalPlusPassPromo';
import { usePageContent } from '@/hooks/usePageContent';
import CmsPageWrapper from '@/components/cms/CmsPageWrapper';
import EditableText from '@/components/cms/EditableText';
import KnowledgeHubSidebar from '@/components/exams/KnowledgeHubSidebar';
import LanguageLinks from '@/components/seo/LanguageLinks';
import PageNavigation from '@/components/exams/PageNavigation';
import { centsLinks } from '@/lib/nav-links';
import { getBreadcrumbSchema } from '@/utils/seo-schemas';
import { supabase } from '@/integrations/supabase/client';
import { getOptimizedImageUrl, buildResponsiveSrcSet } from '@/lib/image-optimizer';
import {
    MEGA_BUNDLES,
    THEORY_BOOKS,
    MOCK_SERIES,
    ALL_CENTS_CATALOG,
    normalizeCentsSlug,
} from '@/data/centsCatalog';
import { pdfGroups, samplePaper, samplePapersFaqs as faqs, samplePapersSeo as seo } from '@/data/cents-pdfs.js';

const sections = [
    { id: 'overview', label: 'Sample Paper' },
    { id: 'pdfs', label: 'All Free PDFs' },
    { id: 'simulation', label: 'Online Mock' },
    { id: 'mock-series', label: 'Mock Test Series' },
    { id: 'books', label: '6 Theory Books' },
    { id: 'faqs', label: 'FAQs' },
];

export default function CentsPreviousPapers() {
    const { getField } = usePageContent('cent-s-previous-papers-2027');
    const [activeSection, setActiveSection] = useState('overview');
    const [liveProducts, setLiveProducts] = useState<Record<string, { price?: number; image?: string }>>({});

    useEffect(() => {
        const handleScroll = () => {
            const scrollPosition = window.scrollY + 120;
            for (const section of sections) {
                const element = document.getElementById(section.id);
                if (
                    element &&
                    element.offsetTop <= scrollPosition &&
                    element.offsetTop + element.offsetHeight > scrollPosition
                ) {
                    setActiveSection(section.id);
                    break;
                }
            }
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        let active = true;
        const loadStoreProducts = async () => {
            try {
                const { data } = await (supabase.from('store_products' as any) as any)
                    .select('slug, price, images')
                    .eq('is_active', true)
                    .ilike('slug', '%cent-s%');

                if (active && Array.isArray(data)) {
                    const map: Record<string, { price?: number; image?: string }> = {};
                    data.forEach((p: any) => {
                        const rawImg = Array.isArray(p.images) ? p.images[0] : undefined;
                        map[normalizeCentsSlug(p.slug)] = {
                            price: typeof p.price === 'number' ? p.price : undefined,
                            image: rawImg || undefined,
                        };
                    });
                    setLiveProducts(map);
                }
            } catch {
                // fallback gracefully
            }
        };
        loadStoreProducts();
        return () => {
            active = false;
        };
    }, []);

    const getProductLive = (slug: string) => liveProducts[normalizeCentsSlug(slug)] || {};

    const breadcrumbSchema = getBreadcrumbSchema([
        { name: 'Home', item: '/' },
        { name: 'CEnT-S 2027', item: '/cent-s' },
        { name: 'CEnT-S Sample Papers, Books & Mocks', item: '/cent-s-previous-year-papers-pdf' },
    ]);

    const itemListSchema = {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: 'ItaloStudy CEnT-S 2027 Books & Mock Test Series',
        numberOfItems: ALL_CENTS_CATALOG.length,
        itemListElement: ALL_CENTS_CATALOG.map((item, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: item.title,
            url: item.url,
            description: item.description,
        })),
    };

    return (
        <CmsPageWrapper slug="cent-s-previous-papers-2027">
            <Layout
                variant="public"
                subNavigation={
                    <PageNavigation
                        sections={sections}
                        activeSection={activeSection}
                        setActiveSection={setActiveSection}
                    />
                }
            >
                <SEOHead
                    title={seo.title}
                    description={seo.description}
                    keywords="cent-s sample paper pdf, cent-s exam questions pdf, cent-s exam sample paper, cent-s mock test pdf, cent-s past papers, cisia cent-s sample test 2027"
                    canonicalUrl="https://italostudy.com/cent-s-previous-year-papers-pdf"
                    schemas={[breadcrumbSchema, itemListSchema]}
                />

                <FAQSchema items={faqs} />

                <div className="bg-slate-50 dark:bg-slate-950 min-h-screen">
                    <main className="container mx-auto px-4 pt-14 pb-12">
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                            {/* Sidebar Hub */}
                            <div className="lg:col-span-4 hidden lg:block">
                                <div className="sticky top-32 self-start">
                                    <KnowledgeHubSidebar examType="cents" />
                                </div>
                            </div>

                            <div className="lg:col-span-8 space-y-16">
                                {/* Hero + Clear CISIA Past Paper Status */}
                                <section id="overview" className="scroll-mt-[120px]">
                                    <EditableText
                                        fieldKey="hero_headline"
                                        as="h1"
                                        className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 leading-[1.08] mb-6"
                                    >
                                        {getField('hero_headline', seo.h1)}
                                    </EditableText>
                                    <p className="text-lg md:text-xl text-slate-600 leading-relaxed font-medium mb-8">{seo.intro}</p>

                                    <div className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 mb-6 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-sm">
                                        <div>
                                            <h2 className="text-xl md:text-2xl font-black text-slate-900 mb-2">{samplePaper.title}</h2>
                                            <p className="text-slate-600 font-medium leading-relaxed">{samplePaper.note}</p>
                                        </div>
                                        <a
                                            href={samplePaper.href}
                                            target="_blank"
                                            rel="noopener"
                                            className="shrink-0 inline-flex items-center justify-center gap-2 h-12 px-7 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-black transition-colors"
                                        >
                                            <Download size={18} />
                                            Download PDF
                                        </a>
                                    </div>

                                    <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 mb-8 flex items-start gap-4">
                                        <AlertCircle className="text-amber-700 shrink-0 mt-0.5" size={20} />
                                        <p className="text-sm text-amber-950 leading-relaxed font-medium">
                                            <strong>Looking for real past papers?</strong> CISIA hasn’t published any. The questions come from a private bank and are used again. Its own free practice tests are on the CISIA website after you register. The PDFs here are practice questions written by ItaloStudy.
                                        </p>
                                    </div>

                                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                        {[
                                            { label: 'Free PDFs', value: '16 Files', icon: FileText },
                                            { label: 'Online Simulation', value: 'Free Mock', icon: MonitorPlay },
                                            { label: 'Theory Library', value: '6 Books (707p)', icon: BookOpen },
                                            { label: 'Current Format', value: '65 Q, 140 Min', icon: Layers },
                                        ].map((item, i) => (
                                            <div
                                                key={i}
                                                className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex flex-col items-center text-center"
                                            >
                                                <item.icon className="text-indigo-600 mb-2" size={22} />
                                                <div className="text-base font-black text-slate-900">{item.value}</div>
                                                <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">
                                                    {item.label}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                    <LanguageLinks it="/it/simulazione-cent-s" tr="/tr/cents-sinavi-sorulari" className="mt-6" />
                                </section>

                                {/* Free PDFs */}
                                <section id="pdfs" className="scroll-mt-[120px] space-y-10">
                                    <h2 className="text-3xl font-black text-slate-900">All free CEnT-S PDFs</h2>
                                    {pdfGroups.map((group) => (
                                        <div key={group.heading}>
                                            <h3 className="text-xl font-black text-slate-900 mb-1">{group.heading}</h3>
                                            <p className="text-slate-600 font-medium leading-relaxed mb-4">{group.text}</p>
                                            <ul className="bg-white rounded-2xl border border-slate-200 divide-y divide-slate-100 overflow-hidden">
                                                {group.items.map((item) => (
                                                    <li key={item.href}>
                                                        <a
                                                            href={item.href}
                                                            className="group flex items-center gap-4 px-5 py-4 hover:bg-slate-50 transition-colors"
                                                            {...(item.href.endsWith('.pdf') && { target: '_blank', rel: 'noopener' })}
                                                        >
                                                            <FileText className="text-indigo-600 shrink-0" size={20} />
                                                            <span className="min-w-0 flex-1">
                                                                <span className="block font-bold text-slate-900 group-hover:text-indigo-700">{item.title}</span>
                                                                <span className="block text-sm text-slate-500 font-medium">{item.note}</span>
                                                            </span>
                                                            {item.href.endsWith('.pdf')
                                                                ? <Download className="text-slate-400 shrink-0 group-hover:text-indigo-600" size={18} />
                                                                : <ChevronRight className="text-slate-400 shrink-0 group-hover:text-indigo-600" size={18} />}
                                                        </a>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    ))}
                                    <p className="text-slate-600 font-medium leading-relaxed">
                                        Not sure what to study first? The <a href="/cent-s-syllabus-2027" className="text-indigo-600 font-semibold underline underline-offset-2">CEnT-S syllabus</a> lists every topic, and the <a href="/cent-s-exam-pattern-2027" className="text-indigo-600 font-semibold underline underline-offset-2">exam pattern</a> explains the sections and the marking.
                                    </p>
                                </section>

                                {/* Online Simulation CTA */}
                                <section id="simulation" className="scroll-mt-[120px]">
                                    <div className="bg-slate-900 text-white rounded-[2.5rem] p-8 sm:p-10 relative overflow-hidden">
                                        <div className="absolute top-0 right-0 p-8 opacity-5">
                                            <Clock size={180} />
                                        </div>
                                        <div className="relative z-10 max-w-2xl">
                                            <span className="inline-block text-[11px] font-black uppercase tracking-widest text-indigo-300 mb-3">
                                                Computer-Based Test Interface
                                            </span>
                                            <h2 className="text-3xl font-black mb-4">
                                                Practice on Our Free CEnT-S Digital Mock Test
                                            </h2>
                                            <p className="text-slate-300 font-medium leading-relaxed mb-7">
                                                The real CEnT-S is a computer test with six timed sections and +1 / -0.25 scoring. Take a free online simulation to test your pacing before buying any paid pack.
                                            </p>
                                            <div className="flex flex-wrap gap-3">
                                                <Link to="/cent-s-mock">
                                                    <Button className="bg-indigo-600 hover:bg-indigo-500 h-12 px-7 rounded-xl font-black text-sm shadow-lg">
                                                        Start Free CEnT-S Mock
                                                        <ArrowRight size={16} className="ml-2" />
                                                    </Button>
                                                </Link>
                                                <a
                                                    href="https://app.italostudy.com/mock-exams"
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                >
                                                    <Button
                                                        variant="outline"
                                                        className="h-12 px-6 rounded-xl font-bold text-sm border-white/25 bg-white/10 text-white hover:bg-white/20"
                                                    >
                                                        Open Full Exam Portal
                                                        <ExternalLink size={15} className="ml-2" />
                                                    </Button>
                                                </a>
                                            </div>
                                        </div>
                                    </div>
                                </section>

                                {/* Global Plus Pass Promo */}
                                <GlobalPlusPassPromo />

                                {/* Mock Test Series + Ultimate Bundle */}
                                <section id="mock-series" className="scroll-mt-[120px]">
                                    <div className="flex items-center gap-4 mb-4">
                                        <div className="bg-purple-100 p-3 rounded-2xl">
                                            <Layers className="text-[#6D28D9]" size={26} />
                                        </div>
                                        <div>
                                            <h2 className="text-3xl font-black text-slate-900">
                                                CEnT-S 2027 Mock Test Series (Pulse &amp; International)
                                            </h2>
                                            <p className="text-sm text-slate-500 font-medium mt-1">
                                                Up to 20 full-length timed mock exams (1,000+ realistic CISIA questions) with answer keys and QR step-by-step solutions.
                                            </p>
                                        </div>
                                    </div>

                                    {/* Flagship Bundles */}
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                                        {MEGA_BUNDLES.map((bundle) => {
                                            const live = getProductLive(bundle.slug);
                                            return (
                                                <Card
                                                    key={bundle.slug}
                                                    className="overflow-hidden border border-slate-200/80 shadow-sm hover:shadow-xl transition-all bg-white rounded-[1.75rem] flex flex-col justify-between"
                                                >
                                                    <div>
                                                        <div className={`bg-gradient-to-br ${bundle.accentClass} p-6 text-white`}>
                                                            <span className="inline-block bg-white/15 text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest mb-3">
                                                                {bundle.badge}
                                                            </span>
                                                            <h3 className="text-xl font-black leading-snug">{bundle.title}</h3>
                                                            <div className="flex flex-wrap gap-3 mt-3 text-xs font-bold text-purple-100">
                                                                <span>{bundle.pagesOrMocks}</span>
                                                                <span>•</span>
                                                                <span>{bundle.questionCount}</span>
                                                            </div>
                                                        </div>

                                                        {live.image && (
                                                            <div className="bg-slate-50 border-b border-slate-100 aspect-square overflow-hidden">
                                                                <img
                                                                    src={getOptimizedImageUrl(live.image, 600)}
                                                                    srcSet={buildResponsiveSrcSet(live.image, [360, 600])}
                                                                    sizes="(max-width: 768px) 92vw, 380px"
                                                                    alt={bundle.title}
                                                                    loading="lazy"
                                                                    decoding="async"
                                                                    className="w-full h-full object-cover"
                                                                />
                                                            </div>
                                                        )}

                                                        <div className="p-6 space-y-3">
                                                            <p className="text-slate-600 text-sm leading-relaxed font-medium">
                                                                {bundle.description}
                                                            </p>
                                                            <ul className="space-y-1.5 pt-1">
                                                                {bundle.highlights.slice(0, 3).map((hl, idx) => (
                                                                    <li key={idx} className="flex items-start gap-2 text-xs font-semibold text-slate-700">
                                                                        <CheckCircle2 size={14} className="text-emerald-600 shrink-0 mt-0.5" />
                                                                        <span>{hl}</span>
                                                                    </li>
                                                                ))}
                                                            </ul>
                                                        </div>
                                                    </div>

                                                    <div className="px-6 py-4 bg-slate-50/70 border-t border-slate-100 flex items-center justify-between gap-3">
                                                        <span className="text-base font-black text-slate-900">
                                                            {live.price !== undefined
                                                                ? `€${Number(live.price).toFixed(2)}`
                                                                : bundle.pagesOrMocks}
                                                        </span>
                                                        <a
                                                            href={bundle.url}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#6D28D9] hover:bg-[#5B21B6] text-white text-xs font-black transition-colors"
                                                        >
                                                            <ShoppingCart size={14} />
                                                            View on Store
                                                            <ExternalLink size={12} />
                                                        </a>
                                                    </div>
                                                </Card>
                                            );
                                        })}
                                    </div>

                                    {/* Individual Mock Series */}
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-6">
                                        {MOCK_SERIES.map((pack) => {
                                            const live = getProductLive(pack.slug);
                                            return (
                                                <Card
                                                    key={pack.slug}
                                                    className="overflow-hidden border border-slate-200/80 shadow-sm hover:shadow-lg transition-all bg-white rounded-2xl flex flex-col justify-between"
                                                >
                                                    <div className="p-5 flex gap-4 items-start">
                                                        {live.image && (
                                                            <img
                                                                src={getOptimizedImageUrl(live.image, 240)}
                                                                alt={pack.title}
                                                                loading="lazy"
                                                                decoding="async"
                                                                className="w-20 h-24 rounded-xl object-cover bg-slate-100 shrink-0 border border-slate-100"
                                                            />
                                                        )}
                                                        <div className="min-w-0 flex-1">
                                                            <span className={`inline-block text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full mb-2 ${pack.pillClass}`}>
                                                                {pack.badge}
                                                            </span>
                                                            <h3 className="font-black text-slate-900 text-base leading-snug mb-1.5">
                                                                {pack.title}
                                                            </h3>
                                                            <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                                                                {pack.description}
                                                            </p>
                                                        </div>
                                                    </div>
                                                    <div className="px-5 py-3.5 bg-slate-50/70 border-t border-slate-100 flex items-center justify-between gap-3">
                                                        <span className="text-sm font-black text-slate-900">
                                                            {live.price !== undefined
                                                                ? `€${Number(live.price).toFixed(2)}`
                                                                : pack.questionCount}
                                                        </span>
                                                        <a
                                                            href={pack.url}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-colors"
                                                        >
                                                            Get Mock Pack
                                                            <ExternalLink size={12} />
                                                        </a>
                                                    </div>
                                                </Card>
                                            );
                                        })}
                                    </div>
                                </section>

                                {/* 6 Theory Books */}
                                <section id="books" className="scroll-mt-[120px]">
                                    <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                                        <div className="flex items-center gap-4">
                                            <div className="bg-indigo-100 p-3 rounded-2xl">
                                                <BookOpen className="text-indigo-600" size={26} />
                                            </div>
                                            <div>
                                                <h2 className="text-3xl font-black text-slate-900">
                                                    Our 6 CEnT-S 2027 Subject Theory Books
                                                </h2>
                                                <p className="text-sm text-slate-500 font-medium mt-1">
                                                    707 total pages across all CISIA syllabus chapters, written natively in English with 465+ solved questions.
                                                </p>
                                            </div>
                                        </div>
                                        <Link to="/best-books-for-cent-s-2027" className="text-sm font-bold text-indigo-600 hover:underline inline-flex items-center gap-1">
                                            Full Book Guide
                                            <ArrowRight size={15} />
                                        </Link>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                        {THEORY_BOOKS.map((book) => {
                                            const live = getProductLive(book.slug);
                                            return (
                                                <Card
                                                    key={book.slug}
                                                    className="overflow-hidden border border-slate-200/80 shadow-sm hover:shadow-lg transition-all bg-white rounded-2xl flex flex-col justify-between"
                                                >
                                                    <div>
                                                        <div className={`bg-gradient-to-r ${book.accentClass} p-4 text-white`}>
                                                            <div className="flex items-center justify-between gap-2 text-[10px] font-black uppercase tracking-wider opacity-90 mb-1">
                                                                <span>{book.badge}</span>
                                                                <span>{book.questionCount}</span>
                                                            </div>
                                                            <h3 className="text-lg font-black leading-snug">{book.title}</h3>
                                                        </div>
                                                        <div className="p-5 flex gap-4 items-start">
                                                            {live.image && (
                                                                <img
                                                                    src={getOptimizedImageUrl(live.image, 240)}
                                                                    alt={book.title}
                                                                    loading="lazy"
                                                                    decoding="async"
                                                                    className="w-20 h-24 rounded-xl object-cover bg-slate-100 shrink-0 border border-slate-100"
                                                                />
                                                            )}
                                                            <p className="text-xs text-slate-600 leading-relaxed font-medium">
                                                                {book.description}
                                                            </p>
                                                        </div>
                                                    </div>
                                                    <div className="px-5 py-3.5 bg-slate-50/70 border-t border-slate-100 flex items-center justify-between gap-3">
                                                        <span className="text-sm font-black text-slate-900">
                                                            {live.price !== undefined
                                                                ? `€${Number(live.price).toFixed(2)}`
                                                                : `${book.pagesOrMocks} · Theory Book`}
                                                        </span>
                                                        <a
                                                            href={book.url}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition-colors"
                                                        >
                                                            View Book
                                                            <ExternalLink size={12} />
                                                        </a>
                                                    </div>
                                                </Card>
                                            );
                                        })}
                                    </div>
                                </section>

                                {/* FAQs */}
                                <section id="faqs" className="scroll-mt-40">
                                    <div className="flex items-center gap-4 mb-10">
                                        <div className="bg-slate-200 p-3 rounded-2xl">
                                            <HelpCircle className="text-slate-600" size={28} />
                                        </div>
                                        <h2 className="text-3xl font-black text-slate-900">Frequently Asked Questions</h2>
                                    </div>
                                    <div className="space-y-5">
                                        {faqs.map((faq, i) => (
                                            <div key={i} className="bg-white p-7 rounded-3xl border border-slate-100 shadow-sm">
                                                <div className="text-lg font-black text-slate-900 mb-3 flex gap-3">
                                                    <span className="text-indigo-600">Q{i + 1}:</span>
                                                    <EditableText fieldKey={`faq_q_${i}`} as="div">
                                                        {getField(`faq_q_${i}`, faq.question)}
                                                    </EditableText>
                                                </div>
                                                <div className="text-sm text-slate-600 leading-relaxed font-medium pl-8 border-l-2 border-slate-100">
                                                    <EditableText fieldKey={`faq_a_${i}`} multiline as="div">
                                                        {getField(`faq_a_${i}`, faq.answer)}
                                                    </EditableText>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </section>

                                <section className="pt-12 border-t border-slate-200">
                                    <h3 className="text-2xl font-black text-slate-900 mb-8">Explore the Full CEnT-S Cluster</h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                        {centsLinks.map((link, i) => (
                                            <Link
                                                key={i}
                                                to={link.path}
                                                className="group bg-white p-5 rounded-2xl border border-slate-100 shadow-sm hover:border-indigo-600 transition-colors flex items-center justify-between"
                                            >
                                                <span className="font-bold text-slate-600 group-hover:text-slate-900 transition-colors text-sm">
                                                    {link.label}
                                                </span>
                                                <ChevronRight className="text-slate-300 group-hover:text-indigo-600 group-hover:translate-x-1 transition-all" size={18} />
                                            </Link>
                                        ))}
                                    </div>
                                </section>

                                <CTASection fieldKeyPrefix="papers_cta" />
                            </div>
                        </div>
                    </main>
                </div>
            </Layout>
        </CmsPageWrapper>
    );
}
