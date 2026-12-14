import React, { useEffect, useState } from 'react';
import Layout from '@/components/Layout';
import SEOHead from '@/components/seo/SEOHead';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
    BookOpen,
    ShoppingCart,
    Star,
    CheckCircle2,
    ArrowRight,
    FileText,
    Library,
    Sparkles,
    ChevronRight,
    HelpCircle,
    Layers,
    QrCode,
    ExternalLink,
    Check
} from 'lucide-react';
import { LocalizedLink as Link } from '@/components/LocalizedLink';
import FAQSchema from '@/components/seo/FAQSchema';
import CTASection from '@/components/exams/CTASection';
import GlobalPlusPassPromo from '@/components/pricing/GlobalPlusPassPromo';
import { usePageContent } from '@/hooks/usePageContent';
import CmsPageWrapper from '@/components/cms/CmsPageWrapper';
import EditableText from '@/components/cms/EditableText';
import KnowledgeHubSidebar from '@/components/exams/KnowledgeHubSidebar';
import PageNavigation from '@/components/exams/PageNavigation';
import { centsLinks } from '@/lib/nav-links';
import { getBreadcrumbSchema } from '@/utils/seo-schemas';
import { supabase } from '@/integrations/supabase/client';
import { getOptimizedImageUrl, buildResponsiveSrcSet } from '@/lib/image-optimizer';

interface StoreCatalogItem {
    slug: string;
    url: string;
    title: string;
    shortTitle: string;
    badge: string;
    category: 'bundle' | 'theory' | 'mock';
    accentClass: string;
    pillClass: string;
    pagesOrMocks: string;
    chaptersOrScope: string;
    questionCount: string;
    description: string;
    highlights: string[];
}

const sections = [
    { id: 'overview', label: 'Overview' },
    { id: 'bundles', label: 'Mega Bundles' },
    { id: 'theory-books', label: '6 Theory Books' },
    { id: 'mock-series', label: 'Mock Test Series' },
    { id: 'comparison', label: 'Study Matrix' },
    { id: 'faqs', label: 'FAQs' }
];

const MEGA_BUNDLES: StoreCatalogItem[] = [
    {
        slug: 'cent-s-2027-complete-theory-book-bundle',
        url: 'https://store.italostudy.com/cent-s-2027-complete-theory-book-bundle',
        title: 'The Complete CEnT-S 2027 Theory Book Library (All 6 Books)',
        shortTitle: 'Complete CEnT-S 2027 Library',
        badge: 'ALL 6 THEORY BOOKS',
        category: 'bundle',
        accentClass: 'from-[#6D28D9] to-[#4C1D95]',
        pillClass: 'bg-purple-100 text-[#6D28D9]',
        pagesOrMocks: '707 Pages',
        chaptersOrScope: '95 Syllabus Chapters',
        questionCount: '465+ Practice Questions',
        description:
            'One dedicated English textbook for every section of the 2027 CISIA CEnT-S exam: Reading & Comprehension (96p), Reasoning on Texts & Data (76p), Mathematics (115p), Biology (169p), Chemistry (137p), and Physics (114p). Every answer explained step-by-step.',
        highlights: [
            'Covers 100% of the official 2027 CEnT-S CISIA syllabus',
            '707 pages of plain-English theory & worked examples',
            '465+ practice questions with detailed explanations',
            'Designed for no-calculator speed & accuracy'
        ]
    },
    {
        slug: 'cent-s-ultimate-20-mock-test-bundle-2027',
        url: 'https://store.italostudy.com/cent-s-ultimate-20-mock-test-bundle-2027',
        title: 'CEnT-S Ultimate Bundle: Pulse + International Mega Mock Bundle (20 Mock Tests)',
        shortTitle: 'Ultimate 20-Mock Bundle',
        badge: '15 PULSE + 5 INTERNATIONAL',
        category: 'bundle',
        accentClass: 'from-[#0F172A] to-[#312E81]',
        pillClass: 'bg-indigo-100 text-indigo-700',
        pagesOrMocks: '20 Full Mocks',
        chaptersOrScope: '55 Questions / Mock',
        questionCount: '1,000+ Live Mock Questions',
        description:
            'Our flagship 20-test simulation library combining all 15 CEnT-S Pulse mocks (Warm-Up Test + 14 progressive exams) with 5 full-length CEnT-S International mocks, answer keys, and QR step-by-step solutions.',
        highlights: [
            '20 exam-length mocks (15 Pulse + 5 International)',
            '1,000+ live mock questions in real CISIA test pacing',
            'QR step-by-step solutions & answer keys included',
            'Includes Mock 15 upcoming release at no extra cost'
        ]
    }
];

const THEORY_BOOKS: StoreCatalogItem[] = [
    {
        slug: 'ItaloStudy-CEnT-S-2027-Reading-and-Comprehension-Theory-Textbook',
        url: 'https://store.italostudy.com/ItaloStudy-CEnT-S-2027-Reading-and-Comprehension-Theory-Textbook',
        title: 'CEnT-S 2027 Reading and Comprehension Theory Book',
        shortTitle: 'Reading & Comprehension (2027)',
        badge: '96 PAGES · 11 CHAPTERS',
        category: 'theory',
        accentClass: 'from-[#D95338] to-[#B83B24]',
        pillClass: 'bg-orange-100 text-[#B83B24]',
        pagesOrMocks: '96 Pages',
        chaptersOrScope: '11 Syllabus Chapters',
        questionCount: '40+ Practice Questions',
        description:
            'Every question type of the CEnT-S 2027 reading section taught step-by-step on authentic academic passages: inference, implicit meaning, structure, and argument analysis.',
        highlights: [
            'All 11 chapters of the official CISIA reading syllabus',
            'Worked examples modeled on real test passages',
            '40+ practice questions with explained answers',
            'Chapter summaries & timed passage elimination tips'
        ]
    },
    {
        slug: 'ItaloStudy-CEnT-S-Reasoning-on-Texts-and-Data-Theory-Textbook',
        url: 'https://store.italostudy.com/ItaloStudy-CEnT-S-Reasoning-on-Texts-and-Data-Theory-Textbook',
        title: 'CEnT-S Reasoning on Texts and Data Textbook 2027',
        shortTitle: 'Reasoning on Texts & Data (2027)',
        badge: '76 PAGES · 10 CHAPTERS',
        category: 'theory',
        accentClass: 'from-[#0E7C66] to-[#085A4A]',
        pillClass: 'bg-emerald-100 text-[#085A4A]',
        pagesOrMocks: '76 Pages',
        chaptersOrScope: '10 Syllabus Chapters',
        questionCount: '75 Practice Questions',
        description:
            'Logic, Venn diagrams, truth tables, bar charts, pie charts, and quantitative puzzles made simple—learn repeatable solving frameworks for every CEnT-S data prompt.',
        highlights: [
            'All 10 chapters of the official Reasoning syllabus',
            'Worked examples in authentic CEnT-S test format',
            '75 practice questions with every answer explained',
            'High-speed table & chart interpretation shortcuts'
        ]
    },
    {
        slug: 'ItaloStudy-CEnT-S-Mathematics-Theory-Textbook',
        url: 'https://store.italostudy.com/ItaloStudy-CEnT-S-Mathematics-Theory-Textbook',
        title: 'CEnT-S Mathematics Textbook 2027',
        shortTitle: 'Mathematics Complete Theory (2027)',
        badge: '115 PAGES · 16 CHAPTERS',
        category: 'theory',
        accentClass: 'from-[#1D4ED8] to-[#1E3A8A]',
        pillClass: 'bg-blue-100 text-blue-800',
        pagesOrMocks: '115 Pages',
        chaptersOrScope: '16 Syllabus Chapters',
        questionCount: '100 Practice Questions',
        description:
            'From fractions, algebra, functions, and Euclidean geometry to combinatorics and probability—written with every no-calculator step explicitly shown.',
        highlights: [
            'All 16 chapters of the official Mathematics syllabus',
            '100 practice questions with full written solutions',
            'Real test-format worked examples without calculator reliance',
            'Formula summaries & trap alerts in every chapter'
        ]
    },
    {
        slug: 'ItaloStudy-CEnT-S-Biology-Theory-Textbook',
        url: 'https://store.italostudy.com/ItaloStudy-CEnT-S-Biology-Theory-Textbook',
        title: 'CEnT-S 2027 Biology Book: Complete Theory',
        shortTitle: 'Biology Complete Theory (2027)',
        badge: '169 PAGES · 21 CHAPTERS',
        category: 'theory',
        accentClass: 'from-[#228B4E] to-[#14532D]',
        pillClass: 'bg-green-100 text-green-800',
        pagesOrMocks: '169 Pages',
        chaptersOrScope: '21 Syllabus Chapters',
        questionCount: '80 Practice Questions',
        description:
            'From cell organelles and molecular genetics to human physiology and anatomy—the complete CEnT-S Biology syllabus explained in clear diagrams and plain English.',
        highlights: [
            'All 21 chapters of the official CISIA Biology syllabus',
            '80 practice questions with complete explanations',
            'High-yield labeled biological diagrams',
            'Chapter revision summaries & exam tips throughout'
        ]
    },
    {
        slug: 'ItaloStudy-CEnT-S-Chemistry-Theory-Textbook',
        url: 'https://store.italostudy.com/ItaloStudy-CEnT-S-Chemistry-Theory-Textbook',
        title: 'CEnT-S 2027 Chemistry Book: Theory and Practice',
        shortTitle: 'Chemistry Theory & Practice (2027)',
        badge: '137 PAGES · 21 CHAPTERS',
        category: 'theory',
        accentClass: 'from-[#E07A16] to-[#9A3412]',
        pillClass: 'bg-amber-100 text-amber-800',
        pagesOrMocks: '137 Pages',
        chaptersOrScope: '21 Syllabus Chapters',
        questionCount: '100 Practice Questions',
        description:
            'From atomic structure, stoichiometry, and thermodynamics to acid-base equilibria and organic chemistry—explained one clear calculation step at a time.',
        highlights: [
            'All 21 chapters of the official Chemistry syllabus',
            '100 practice questions with worked explanations',
            'Manual stoichiometry & pH calculation shortcuts',
            'Chapter summaries & high-yield reaction notes'
        ]
    },
    {
        slug: 'ItaloStudy-CEnT-S-Physics-Theory-Textbook',
        url: 'https://store.italostudy.com/ItaloStudy-CEnT-S-Physics-Theory-Textbook',
        title: 'CEnT-S 2027 Physics Book: Theory and Practice',
        shortTitle: 'Physics Theory & Practice (2027)',
        badge: '114 PAGES · 16 CHAPTERS',
        category: 'theory',
        accentClass: 'from-[#3730A3] to-[#1E1B4B]',
        pillClass: 'bg-indigo-100 text-indigo-800',
        pagesOrMocks: '114 Pages',
        chaptersOrScope: '16 Syllabus Chapters',
        questionCount: '70 Practice Questions',
        description:
            'Motion, dynamics, work & energy, fluids, waves, and electromagnetism—master the exact formulas and conceptual intuition behind CISIA Physics problems.',
        highlights: [
            'All 16 chapters of the official Physics syllabus',
            '70 practice questions with every answer explained',
            'Formula derivations and dimensional-analysis checks',
            'Targeted chapter summaries and exam tips'
        ]
    }
];

const MOCK_SERIES: StoreCatalogItem[] = [
    {
        slug: 'cent-s-international-5-mock-test-series-2027',
        url: 'https://store.italostudy.com/cent-s-international-5-mock-test-series-2027',
        title: '5 Full-Length CEnT-S International Mock Tests (2027)',
        shortTitle: 'International Mocks (Set of 5)',
        badge: '5 EXAM-LENGTH MOCKS',
        category: 'mock',
        accentClass: 'from-[#0D5C63] to-[#083D42]',
        pillClass: 'bg-teal-100 text-teal-800',
        pagesOrMocks: '5 Full Mocks',
        chaptersOrScope: 'Mock Tests 1–5',
        questionCount: '275 Questions + QR',
        description:
            '5 international-standard, full-length CEnT-S mock exams modeled after real CISIA difficulty curves—featuring 55 questions per paper, answer keys, and QR step-by-step solutions.',
        highlights: [
            '5 exam-length mocks (275 total questions)',
            'Balanced across all official CEnT-S sections',
            'QR step-by-step solutions for rapid review'
        ]
    },
    {
        slug: 'cent-s-pulse-complete-15-mock-test-series',
        url: 'https://store.italostudy.com/cent-s-pulse-complete-15-mock-test-series',
        title: 'CEnT-S Pulse Complete: 15 Mock Tests',
        shortTitle: 'Pulse Complete (Set of 15)',
        badge: '15 EXAM-LENGTH MOCKS',
        category: 'mock',
        accentClass: 'from-[#5B21B6] to-[#2E1065]',
        pillClass: 'bg-purple-100 text-[#6D28D9]',
        pagesOrMocks: '15 Full Mocks',
        chaptersOrScope: 'Warm-Up + 14 Papers',
        questionCount: '760+ Questions + QR',
        description:
            'The complete progressive Pulse training track: starts with Warm-Up Test 01 and builds up through 15 realistic timed exams to lock in pacing and accuracy.',
        highlights: [
            '15 exam-length mocks (760+ questions live + Mock 15)',
            'Progressive difficulty from Warm-Up to exam-day simulation',
            'Answer keys & QR step-by-step explanations'
        ]
    },
    {
        slug: 'cent-s-pulse-practice-10-mock-tests',
        url: 'https://store.italostudy.com/cent-s-pulse-practice-10-mock-tests',
        title: 'CEnT-S Pulse Practice: 10 Mock Tests',
        shortTitle: 'Pulse Practice (Set of 10)',
        badge: '10 EXAM-LENGTH MOCKS',
        category: 'mock',
        accentClass: 'from-[#6D28D9] to-[#3B0764]',
        pillClass: 'bg-purple-100 text-[#6D28D9]',
        pagesOrMocks: '10 Full Mocks',
        chaptersOrScope: 'Pulse Mocks 01–10',
        questionCount: '550 Questions + QR',
        description:
            'Ideal for a 6-to-10 week intensive prep schedule: 10 complete CEnT-S Pulse mock exams with 550 realistic MCQs, answer keys, and QR step-by-step solutions.',
        highlights: [
            '10 exam-length mocks (550 questions total)',
            '55 questions per mock with realistic section weightings',
            'QR step-by-step solutions after every attempt'
        ]
    },
    {
        slug: 'cent-s-pulse-mini-5-mock-tests',
        url: 'https://store.italostudy.com/cent-s-pulse-mini-5-mock-tests',
        title: 'CEnT-S Pulse Mini: 5 Mock Tests',
        shortTitle: 'Pulse Mini (Set of 5)',
        badge: '5 EXAM-LENGTH MOCKS',
        category: 'mock',
        accentClass: 'from-[#7C3AED] to-[#4C1D95]',
        pillClass: 'bg-violet-100 text-violet-800',
        pagesOrMocks: '5 Full Mocks',
        chaptersOrScope: 'Pulse Starter Pack',
        questionCount: '275 Questions + QR',
        description:
            'A focused starter set of 5 Pulse mock tests (including Warm-Up Test 01) for final-month readiness checks and negative-marking (-0.25) pacing practice.',
        highlights: [
            '5 exam-length mocks (275 questions total)',
            'Instant benchmarking for last-month CEnT-S prep',
            'QR step-by-step solutions included'
        ]
    }
];

const ALL_CATALOG = [...MEGA_BUNDLES, ...THEORY_BOOKS, ...MOCK_SERIES];

const faqs = [
    {
        question: 'What are the best books for CEnT-S 2027 preparation in English?',
        answer:
            'The best books specifically written in English for the 2027 CISIA CEnT-S exam are the 6-volume ItaloStudy CEnT-S 2027 Theory Book Library (covering Reading & Comprehension, Reasoning on Texts & Data, Mathematics, Biology, Chemistry, and Physics across 707 pages and 465+ solved questions) paired with the CEnT-S Ultimate 20-Mock Test Bundle.'
    },
    {
        question: 'Do I need Italian entrance books or translations to prepare for CEnT-S 2027?',
        answer:
            'No. Because the official CISIA CEnT-S exam is administered completely in English, using Italian-language books introduces vocabulary confusion and mismatched syllabus topics. Every ItaloStudy 2027 textbook and mock paper is authored natively in plain English directly from the official CISIA CEnT-S syllabus.'
    },
    {
        question: 'What is included in the Complete CEnT-S 2027 Theory Book Bundle?',
        answer:
            'The Complete CEnT-S 2027 Library bundles all 6 official section textbooks: Reading and Comprehension (96 pages, 11 chapters), Reasoning on Texts and Data (76 pages, 10 chapters), Mathematics (115 pages, 16 chapters), Biology (169 pages, 21 chapters), Chemistry (137 pages, 21 chapters), and Physics (114 pages, 16 chapters)—totalling 707 pages and 465+ fully explained practice questions.'
    },
    {
        question: 'How many mock tests are in the ItaloStudy CEnT-S Pulse and International bundles?',
        answer:
            'ItaloStudy offers four mock packs depending on your timeline: CEnT-S Pulse Mini (5 mocks, 275 questions), CEnT-S International Mock Series (5 mocks, 275 questions), CEnT-S Pulse Practice (10 mocks, 550 questions), CEnT-S Pulse Complete (15 mocks, 760+ questions), and the CEnT-S Ultimate Mega Mock Bundle combining all 20 exam-length mocks (1,000+ questions).'
    },
    {
        question: 'Do the CEnT-S mock test books include step-by-step solutions?',
        answer:
            'Yes. Every ItaloStudy Pulse and International mock book includes both a full answer key and QR step-by-step solutions so you can diagnose mistakes, review calculations without a calculator, and improve your negative-marking (-0.25) decision strategy.'
    },
    {
        question: 'Which ItaloStudy book should I choose if I struggle with no-calculator Math, Physics, or Chemistry?',
        answer:
            'Pick the subject-specific CEnT-S 2027 Theory Textbooks in Mathematics (16 chapters, 100 solved questions), Chemistry (21 chapters, 100 solved questions), and Physics (16 chapters, 70 solved questions). Each chapter breaks problems down step-by-step without calculator reliance and ends with exam tips.'
    },
    {
        question: 'Can I buy just one CEnT-S subject book instead of the full 6-book bundle?',
        answer:
            'Yes! Every ItaloStudy 2027 Theory Book (Reading & Comprehension, Reasoning on Texts & Data, Mathematics, Biology, Chemistry, and Physics) can be purchased individually in the ItaloStudy Store, or together inside the Complete 6-Book Library Bundle.'
    },
    {
        question: 'Are these CEnT-S 2027 books valid for Politecnico di Milano, Sapienza, Padova, and University of Milan?',
        answer:
            'Yes. Because all Italian public universities accepting CEnT-S use the unified CISIA English Test – Sciences syllabus, the 6 ItaloStudy 2027 Theory Books and 20-Mock Series align directly with admissions requirements across Padova, Sapienza, Milan, Bologna, Turin, and partner universities.'
    }
];

function normalizeSlug(slug: string) {
    return decodeURIComponent(slug || '').trim().toLowerCase();
}

export default function CentsBooks() {
    const { getField } = usePageContent('cent-s-books-2027');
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
        const loadStorePrices = async () => {
            try {
                const { data } = await (supabase.from('store_products' as any) as any)
                    .select('slug, price, images')
                    .eq('is_active', true)
                    .ilike('slug', '%cent-s%');

                if (active && Array.isArray(data)) {
                    const map: Record<string, { price?: number; image?: string }> = {};
                    data.forEach((p: any) => {
                        const rawImg = Array.isArray(p.images) ? p.images[0] : undefined;
                        map[normalizeSlug(p.slug)] = {
                            price: typeof p.price === 'number' ? p.price : undefined,
                            image: rawImg || undefined
                        };
                    });
                    setLiveProducts(map);
                }
            } catch {
                // Fallback gracefully to catalog metadata without blocking render
            }
        };
        loadStorePrices();
        return () => {
            active = false;
        };
    }, []);

    const breadcrumbSchema = getBreadcrumbSchema([
        { name: 'Home', item: '/' },
        { name: 'CEnT-S 2027', item: '/cent-s-exam-ultimate-guide' },
        { name: 'Best Books for CEnT-S 2027', item: '/best-books-for-cent-s-2027' }
    ]);

    const itemListSchema = {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: 'Official ItaloStudy CEnT-S 2027 Preparation Books & Mock Test Bundles',
        numberOfItems: ALL_CATALOG.length,
        itemListElement: ALL_CATALOG.map((item, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: item.title,
            url: item.url,
            description: item.description
        }))
    };

    const getProductLive = (slug: string) => liveProducts[normalizeSlug(slug)] || {};

    return (
        <CmsPageWrapper slug="cent-s-books-2027">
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
                    title="Best CEnT-S Preparation Books 2027: 6 Theory Books & 20 Mock Tests | ItaloStudy"
                    description="Official ItaloStudy CEnT-S 2027 preparation books in English. Get all 6 CISIA syllabus textbooks (707 pages, 465+ solved questions) plus Pulse & International mock bundles (up to 20 mocks, 1,000+ questions & QR solutions)."
                    keywords="best books for cent-s 2027, cent-s exam preparation books 2027 pdf, cisia english test sciences preparation books, italostudy cent-s complete theory book bundle, cent-s 2027 biology theory book, cent-s 2027 chemistry book theory and practice, cent-s mathematics textbook 2027 no calculator, cent-s 2027 physics theory book, cent-s reasoning on texts and data textbook 2027, cent-s reading and comprehension book 2027, cent-s pulse mock series 15 mock tests, cent-s international mock tests 2027, cent-s ultimate bundle 20 mock tests, cent-s study material english international students italy"
                    canonicalUrl="https://italostudy.com/best-books-for-cent-s-2027"
                    schemas={[breadcrumbSchema, itemListSchema]}
                />

                <FAQSchema items={faqs} />

                <div className="bg-slate-50 dark:bg-slate-950 min-h-screen">
                    <main className="container mx-auto px-4 pt-0 pb-12">
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                            {/* Sidebar Hub */}
                            <div className="lg:col-span-4 hidden lg:block">
                                <div className="sticky top-32 self-start">
                                    <KnowledgeHubSidebar examType="cents" />
                                </div>
                            </div>

                            <div className="lg:col-span-8 space-y-16">
                                {/* Hero Section */}
                                <section id="overview" className="scroll-mt-[120px]">
                                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-white border border-indigo-100 rounded-full text-indigo-600 text-[10px] font-black uppercase tracking-widest mb-6 shadow-sm">
                                        <Sparkles size={12} className="text-indigo-600 animate-pulse" />
                                        Official ItaloStudy 2027 Book Catalog
                                    </div>

                                    <EditableText
                                        fieldKey="hero_headline"
                                        as="h1"
                                        className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 leading-[1.08] mb-6"
                                    >
                                        {getField(
                                            'hero_headline',
                                            'Best Books for CEnT-S 2027: Official ItaloStudy Theory Library & Mock Series'
                                        )}
                                    </EditableText>

                                    <EditableText
                                        fieldKey="hero_subheadline"
                                        multiline
                                        as="p"
                                        className="text-lg md:text-xl text-slate-600 leading-relaxed font-medium mb-10"
                                    >
                                        {getField(
                                            'hero_subheadline',
                                            'Stop piecing together translated Italian manuals or generic SAT books. Every ItaloStudy 2027 textbook and mock test series is written specifically in English for the CISIA CEnT-S syllabus—covering all 95 official chapters, 465+ textbook questions, and 20 timed full-length mock tests with QR step-by-step solutions.'
                                        )}
                                    </EditableText>

                                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                        {[
                                            { label: 'Theory Library', value: '707 Pages', icon: Library },
                                            { label: 'Theory Questions', value: '465+ Solved', icon: BookOpen },
                                            { label: 'Exam Mock Series', value: '20 Mocks', icon: Layers },
                                            { label: 'Mock Solutions', value: 'QR Guides', icon: QrCode }
                                        ].map((item, i) => (
                                            <div
                                                key={i}
                                                className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex flex-col items-center text-center"
                                            >
                                                <item.icon className="text-indigo-600 mb-2" size={24} />
                                                <div className="text-lg font-black text-slate-900">{item.value}</div>
                                                <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">
                                                    {item.label}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </section>

                                {/* Flagship All-in-One Bundles */}
                                <section id="bundles" className="scroll-mt-[120px]">
                                    <div className="flex items-center gap-4 mb-4">
                                        <div className="bg-purple-100 p-3 rounded-2xl">
                                            <Star className="text-[#6D28D9]" size={28} />
                                        </div>
                                        <div>
                                            <h2 className="text-3xl font-black text-slate-900">
                                                Complete CEnT-S 2027 Flagship Bundles
                                            </h2>
                                            <p className="text-sm text-slate-500 font-medium mt-1">
                                                Pair all 6 CISIA syllabus textbooks with all 20 Pulse + International mock exams.
                                            </p>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                                        {MEGA_BUNDLES.map((bundle) => {
                                            const live = getProductLive(bundle.slug);
                                            return (
                                                <Card
                                                    key={bundle.slug}
                                                    className="overflow-hidden border border-slate-200/80 shadow-sm hover:shadow-xl transition-all bg-white rounded-[2rem] flex flex-col justify-between"
                                                >
                                                    <div>
                                                        {/* Cover Banner Strip */}
                                                        <div
                                                            className={`bg-gradient-to-br ${bundle.accentClass} p-6 text-white relative overflow-hidden`}
                                                        >
                                                            <span className="inline-block bg-white/15 backdrop-blur-sm text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest mb-3">
                                                                {bundle.badge}
                                                            </span>
                                                            <h3 className="text-2xl font-black leading-snug">
                                                                {bundle.title}
                                                            </h3>
                                                            <div className="flex flex-wrap gap-3 mt-4 text-xs font-bold text-purple-100">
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
                                                                    width={600}
                                                                    height={600}
                                                                    decoding="async"
                                                                    fetchPriority="high"
                                                                    className="w-full h-full object-cover"
                                                                />
                                                            </div>
                                                        )}

                                                        <div className="p-7 space-y-4">
                                                            <p className="text-slate-600 text-sm leading-relaxed font-medium">
                                                                {bundle.description}
                                                            </p>

                                                            <ul className="space-y-2 pt-2">
                                                                {bundle.highlights.map((hl, idx) => (
                                                                    <li
                                                                        key={idx}
                                                                        className="flex items-start gap-2 text-xs font-semibold text-slate-700"
                                                                    >
                                                                        <CheckCircle2
                                                                            size={15}
                                                                            className="text-emerald-600 shrink-0 mt-0.5"
                                                                        />
                                                                        <span>{hl}</span>
                                                                    </li>
                                                                ))}
                                                            </ul>
                                                        </div>
                                                    </div>

                                                    <div className="px-7 py-5 bg-slate-50/70 border-t border-slate-100 flex items-center justify-between gap-4">
                                                        <div>
                                                            <div className="text-[10px] font-black uppercase tracking-wider text-slate-400">
                                                                Official ItaloStudy Store
                                                            </div>
                                                            <div className="text-lg font-black text-slate-900">
                                                                {live.price !== undefined
                                                                    ? `€${Number(live.price).toFixed(2)}`
                                                                    : 'Instant Access Bundle'}
                                                            </div>
                                                        </div>
                                                        <a
                                                            href={bundle.url}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#6D28D9] hover:bg-[#5B21B6] text-white text-xs font-black transition-colors shadow-sm"
                                                        >
                                                            <ShoppingCart size={15} />
                                                            Get Bundle
                                                            <ExternalLink size={13} />
                                                        </a>
                                                    </div>
                                                </Card>
                                            );
                                        })}
                                    </div>
                                </section>

                                {/* 6 Individual Theory Textbooks */}
                                <section id="theory-books" className="scroll-mt-[120px]">
                                    <div className="flex items-center gap-4 mb-4">
                                        <div className="bg-indigo-100 p-3 rounded-2xl">
                                            <BookOpen className="text-indigo-600" size={28} />
                                        </div>
                                        <div>
                                            <h2 className="text-3xl font-black text-slate-900">
                                                All 6 ItaloStudy CEnT-S 2027 Subject Theory Books
                                            </h2>
                                            <p className="text-sm text-slate-500 font-medium mt-1">
                                                Written for the 2027 exam: 707 total pages across every single CISIA test section.
                                            </p>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                                        {THEORY_BOOKS.map((book) => {
                                            const live = getProductLive(book.slug);
                                            return (
                                                <Card
                                                    key={book.slug}
                                                    className="overflow-hidden border border-slate-200/80 shadow-sm hover:shadow-xl transition-all bg-white rounded-[1.75rem] flex flex-col justify-between"
                                                >
                                                    <div>
                                                        <div
                                                            className={`bg-gradient-to-r ${book.accentClass} p-5 text-white`}
                                                        >
                                                            <div className="flex items-center justify-between gap-2 mb-2">
                                                                <span className="text-[10px] font-black uppercase tracking-widest bg-white/20 px-2.5 py-0.5 rounded-full">
                                                                    {book.badge}
                                                                </span>
                                                                <span className="text-xs font-extrabold text-white/90">
                                                                    {book.questionCount}
                                                                </span>
                                                            </div>
                                                            <h3 className="text-xl font-black leading-snug">
                                                                {book.title}
                                                            </h3>
                                                        </div>

                                                        {live.image && (
                                                            <div className="bg-slate-50 border-b border-slate-100 aspect-square w-full overflow-hidden">
                                                                <img
                                                                    src={getOptimizedImageUrl(live.image, 600)}
                                                                    srcSet={buildResponsiveSrcSet(live.image, [360, 600])}
                                                                    sizes="(max-width: 768px) 92vw, 380px"
                                                                    alt={book.title}
                                                                    width={600}
                                                                    height={600}
                                                                    loading="lazy"
                                                                    decoding="async"
                                                                    className="w-full h-full object-cover"
                                                                />
                                                            </div>
                                                        )}

                                                        <div className="p-6 space-y-4">
                                                            <p className="text-slate-600 text-sm leading-relaxed font-medium">
                                                                {book.description}
                                                            </p>
                                                            <ul className="space-y-1.5">
                                                                {book.highlights.map((hl, idx) => (
                                                                    <li
                                                                        key={idx}
                                                                        className="flex items-start gap-2 text-xs font-semibold text-slate-700"
                                                                    >
                                                                        <Check
                                                                            size={14}
                                                                            className="text-indigo-600 shrink-0 mt-0.5"
                                                                        />
                                                                        <span>{hl}</span>
                                                                    </li>
                                                                ))}
                                                            </ul>
                                                        </div>
                                                    </div>

                                                    <div className="px-6 py-4 bg-slate-50/70 border-t border-slate-100 flex items-center justify-between gap-3">
                                                        <span className="text-sm font-black text-slate-900">
                                                            {live.price !== undefined
                                                                ? `€${Number(live.price).toFixed(2)}`
                                                                : `${book.pagesOrMocks} · Theory PDF`}
                                                        </span>
                                                        <a
                                                            href={book.url}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-[#6D28D9] text-white text-xs font-bold transition-colors"
                                                        >
                                                            View Book in Store
                                                            <ArrowRight size={14} />
                                                        </a>
                                                    </div>
                                                </Card>
                                            );
                                        })}
                                    </div>
                                </section>

                                {/* 4 Standalone Mock Test Series */}
                                <section id="mock-series" className="scroll-mt-[120px]">
                                    <div className="flex items-center gap-4 mb-4">
                                        <div className="bg-violet-100 p-3 rounded-2xl">
                                            <Layers className="text-[#6D28D9]" size={28} />
                                        </div>
                                        <div>
                                            <h2 className="text-3xl font-black text-slate-900">
                                                CEnT-S 2027 Timed Mock Test Series (Pulse &amp; International)
                                            </h2>
                                            <p className="text-sm text-slate-500 font-medium mt-1">
                                                Exam-length 55-question mocks with answer keys and QR step-by-step explanations.
                                            </p>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                                        {MOCK_SERIES.map((mock) => {
                                            const live = getProductLive(mock.slug);
                                            return (
                                                <Card
                                                    key={mock.slug}
                                                    className="overflow-hidden border border-slate-200/80 shadow-sm hover:shadow-xl transition-all bg-white rounded-[1.75rem] flex flex-col justify-between"
                                                >
                                                    <div>
                                                        <div
                                                            className={`bg-gradient-to-br ${mock.accentClass} p-5 text-white`}
                                                        >
                                                            <div className="flex items-center justify-between gap-2 mb-2">
                                                                <span className="text-[10px] font-black uppercase tracking-widest bg-amber-400 text-slate-950 px-2.5 py-0.5 rounded-full">
                                                                    {mock.badge}
                                                                </span>
                                                                <span className="text-xs font-bold text-slate-200">
                                                                    {mock.questionCount}
                                                                </span>
                                                            </div>
                                                            <h3 className="text-xl font-black leading-snug">
                                                                {mock.title}
                                                            </h3>
                                                        </div>

                                                        {live.image && (
                                                            <div className="bg-slate-950 border-b border-slate-800 aspect-square w-full overflow-hidden">
                                                                <img
                                                                    src={getOptimizedImageUrl(live.image, 600)}
                                                                    srcSet={buildResponsiveSrcSet(live.image, [360, 600])}
                                                                    sizes="(max-width: 768px) 92vw, 380px"
                                                                    alt={mock.title}
                                                                    width={600}
                                                                    height={600}
                                                                    loading="lazy"
                                                                    decoding="async"
                                                                    className="w-full h-full object-cover"
                                                                />
                                                            </div>
                                                        )}

                                                        <div className="p-6 space-y-4">
                                                            <p className="text-slate-600 text-sm leading-relaxed font-medium">
                                                                {mock.description}
                                                            </p>
                                                            <ul className="space-y-1.5">
                                                                {mock.highlights.map((hl, idx) => (
                                                                    <li
                                                                        key={idx}
                                                                        className="flex items-start gap-2 text-xs font-semibold text-slate-700"
                                                                    >
                                                                        <CheckCircle2
                                                                            size={14}
                                                                            className="text-[#6D28D9] shrink-0 mt-0.5"
                                                                        />
                                                                        <span>{hl}</span>
                                                                    </li>
                                                                ))}
                                                            </ul>
                                                        </div>
                                                    </div>

                                                    <div className="px-6 py-4 bg-slate-50/70 border-t border-slate-100 flex items-center justify-between gap-3">
                                                        <span className="text-sm font-black text-slate-900">
                                                            {live.price !== undefined
                                                                ? `€${Number(live.price).toFixed(2)}`
                                                                : mock.pagesOrMocks}
                                                        </span>
                                                        <a
                                                            href={mock.url}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#6D28D9] hover:bg-[#5B21B6] text-white text-xs font-bold transition-colors"
                                                        >
                                                            Get Mock Pack
                                                            <ArrowRight size={14} />
                                                        </a>
                                                    </div>
                                                </Card>
                                            );
                                        })}
                                    </div>
                                </section>

                                {/* Comparison Matrix for Long-Tail Discovery */}
                                <section id="comparison" className="scroll-mt-[120px]">
                                    <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-6">
                                        <div>
                                            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
                                                Quick Comparison: Which ItaloStudy CEnT-S 2027 Book Should You Buy?
                                            </h2>
                                            <p className="text-sm text-slate-600 mt-1 font-medium">
                                                Match your current study stage and exam date to the exact book or mock bundle below.
                                            </p>
                                        </div>

                                        <div className="overflow-x-auto">
                                            <table className="w-full text-left border-collapse text-xs sm:text-sm">
                                                <thead>
                                                    <tr className="border-b border-slate-200 text-slate-500 uppercase text-[10px] tracking-wider">
                                                        <th className="py-3 pr-4">Book / Bundle</th>
                                                        <th className="py-3 px-4">Volume / Scope</th>
                                                        <th className="py-3 px-4">Practice Questions</th>
                                                        <th className="py-3 pl-4 text-right">Store Link</th>
                                                    </tr>
                                                </thead>
                                                <tbody className="divide-y divide-slate-100">
                                                    {ALL_CATALOG.map((item) => (
                                                        <tr key={item.slug} className="hover:bg-slate-50/70">
                                                            <td className="py-3 pr-4 font-bold text-slate-900">
                                                                {item.shortTitle}
                                                            </td>
                                                            <td className="py-3 px-4 text-slate-600 font-medium">
                                                                {item.pagesOrMocks} · {item.chaptersOrScope}
                                                            </td>
                                                            <td className="py-3 px-4 text-slate-600 font-medium">
                                                                {item.questionCount}
                                                            </td>
                                                            <td className="py-3 pl-4 text-right">
                                                                <a
                                                                    href={item.url}
                                                                    target="_blank"
                                                                    rel="noopener noreferrer"
                                                                    className="text-[#6D28D9] font-extrabold hover:underline inline-flex items-center gap-1"
                                                                >
                                                                    Open <ExternalLink size={12} />
                                                                </a>
                                                            </td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>
                                </section>

                                {/* Online Companion Banner */}
                                <section className="scroll-mt-[120px]">
                                    <div className="bg-slate-900 text-white rounded-[2.5rem] p-8 sm:p-10 relative overflow-hidden">
                                        <div className="absolute top-0 right-0 p-8 opacity-5">
                                            <Library size={180} />
                                        </div>
                                        <div className="relative z-10 max-w-2xl">
                                            <h2 className="text-2xl sm:text-3xl font-black mb-4 flex items-center gap-3">
                                                <Sparkles className="text-purple-400" size={26} />
                                                Combine Your Books with the Free Interactive Simulator
                                            </h2>
                                            <p className="text-slate-300 font-medium leading-relaxed mb-7 text-sm sm:text-base">
                                                Master concepts offline with our 6 Theory Textbooks and 20 Mock Books, then benchmark your timing on ItaloStudy&apos;s free browser-based CEnT-S exam simulator.
                                            </p>
                                            <div className="flex flex-wrap gap-3">
                                                <a
                                                    href="https://store.italostudy.com/cent-s-2027-complete-theory-book-bundle"
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                >
                                                    <Button className="bg-[#7C3AED] hover:bg-[#6D28D9] h-12 px-6 rounded-xl font-black">
                                                        Shop 6-Book Theory Library
                                                        <FileText size={16} className="ml-2" />
                                                    </Button>
                                                </a>
                                                <Link to="/cent-s-mock-test-free-2027">
                                                    <Button
                                                        variant="outline"
                                                        className="border-white/25 text-white hover:bg-white/10 h-12 px-6 rounded-xl font-black"
                                                    >
                                                        Try Free Online Mock
                                                        <ArrowRight size={16} className="ml-2" />
                                                    </Button>
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                </section>

                                {/* FAQs */}
                                <section id="faqs" className="scroll-mt-40">
                                    <div className="flex items-center gap-4 mb-10">
                                        <div className="bg-slate-200 p-3 rounded-2xl">
                                            <HelpCircle className="text-slate-600" size={30} />
                                        </div>
                                        <h2 className="text-3xl sm:text-4xl font-black text-slate-900">
                                            Frequently Asked Questions
                                        </h2>
                                    </div>
                                    <div className="space-y-5">
                                        {faqs.map((faq, i) => (
                                            <div
                                                key={i}
                                                className="bg-white p-7 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow"
                                            >
                                                <div className="text-lg sm:text-xl font-black text-slate-900 mb-3 flex gap-3">
                                                    <span className="text-indigo-600">Q{i + 1}:</span>
                                                    <EditableText fieldKey={`faq_q_${i}`} as="div">
                                                        {getField(`faq_q_${i}`, faq.question)}
                                                    </EditableText>
                                                </div>
                                                <div className="text-slate-600 leading-relaxed font-medium pl-9 sm:pl-11 border-l-2 border-slate-100 text-sm sm:text-base">
                                                    <EditableText fieldKey={`faq_a_${i}`} multiline as="div">
                                                        {getField(`faq_a_${i}`, faq.answer)}
                                                    </EditableText>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </section>

                                <section className="pt-12 border-t border-slate-200">
                                    <h3 className="text-2xl font-black text-slate-900 mb-8">
                                        Explore the Full CEnT-S 2027 Cluster
                                    </h3>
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
                                                <ChevronRight
                                                    className="text-slate-300 group-hover:text-indigo-600 group-hover:translate-x-1 transition-all"
                                                    size={18}
                                                />
                                            </Link>
                                        ))}
                                    </div>
                                </section>

                                <GlobalPlusPassPromo
                                    variant="banner"
                                    className="my-8"
                                    subtitle="Unlock every CEnT-S theory book, mock pack, video batch, and 1-year test platform in one pass."
                                />
                                <CTASection fieldKeyPrefix="books_cta" />
                            </div>
                        </div>
                    </main>
                </div>
            </Layout>
        </CmsPageWrapper>
    );
}
