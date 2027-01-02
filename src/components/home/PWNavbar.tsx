import { useState, useRef, useEffect } from 'react';
import { LocalizedLink as Link } from '@/components/LocalizedLink';
import { useTranslation } from 'react-i18next';
import { useAuth } from '@/lib/auth';
import { useLocation } from 'react-router-dom';
import { 
    Menu, 
    X, 
    ChevronDown, 
    Globe, 
    BookOpen, 
    GraduationCap, 
    Stethoscope, 
    ChevronRight,
    ChevronLeft,
    LayoutDashboard,
    FileText,
    Landmark,
    Languages
} from 'lucide-react';

const FlagUK = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 30" className={className}>
        <clipPath id="s"><path d="M0,0 v30 h60 v-30 z"/></clipPath>
        <clipPath id="t"><path d="M30,15 h30 v15 z v-15 h-30 z h-30 v-15 z v15 h30 z"/></clipPath>
        <g clipPath="url(#s)">
            <path d="M0,0 v30 h60 v-30 z" fill="#012169"/>
            <path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" strokeWidth="6"/>
            <path d="M0,0 L60,30 M60,0 L0,30" clipPath="url(#t)" stroke="#C8102E" strokeWidth="4"/>
            <path d="M30,0 v30 M0,15 h60" stroke="#fff" strokeWidth="10"/>
            <path d="M30,0 v30 M0,15 h60" stroke="#C8102E" strokeWidth="6"/>
        </g>
    </svg>
);

const FlagIT = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 3 2" className={className}>
        <rect width="1" height="2" fill="#009246"/>
        <rect x="1" width="1" height="2" fill="#ffffff"/>
        <rect x="2" width="1" height="2" fill="#ce2b37"/>
    </svg>
);

const FlagTR = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800" className={className}>
        <rect width="1200" height="800" fill="#E30A17"/>
        <circle cx="425" cy="400" r="200" fill="#fff"/>
        <circle cx="475" cy="400" r="160" fill="#E30A17"/>
        <polygon points="583.334,400 735.654,449.52 641.348,319.64 641.348,480.36 735.654,350.48" fill="#fff"/>
    </svg>
);

import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { motion, useScroll, AnimatePresence } from 'framer-motion';
import { imatLinks, centsLinks, tolcLinks, bocconiLinks, italianLinks } from '@/lib/nav-links';
import { languageOf, nav, versions, word } from '@/data/nav';

export default function PWNavbar({ subNavigation }: { subNavigation?: React.ReactNode }) {
    const { t: translate } = useTranslation();
    const { user } = useAuth();
    const location = useLocation();
    // The Italian and Turkish homepages have their own menu words and links
    const lang = languageOf(location.pathname) as 'it' | 'tr' | undefined;
    const own = lang && nav[lang];
    const w = (text: string): string => word(lang, text);
    const t = (key: string, fallback: string, options?: any): string =>
        own && (own.words as any)[fallback] ? w(fallback) : (translate(key, fallback, options) as unknown as string);
    const homePath = lang ? `/${lang}` : '/';
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [mobileMenuView, setMobileMenuView] = useState<'main' | 'exams'>('main');
    const [isExamsDropdownOpen, setIsExamsDropdownOpen] = useState(false);
    const [activeExamId, setActiveExamId] = useState('imat');
    const [expandedMobileExam, setExpandedMobileExam] = useState<string | null>(null);
    const [isMocksDropdownOpen, setIsMocksDropdownOpen] = useState(false);
    const [isLangDropdownOpen, setIsLangDropdownOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);
    const mocksDropdownRef = useRef<HTMLDivElement>(null);
    const langDropdownRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll();

    // Close dropdown on click outside
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsExamsDropdownOpen(false);
            }
            if (mocksDropdownRef.current && !mocksDropdownRef.current.contains(event.target as Node)) {
                setIsMocksDropdownOpen(false);
            }
            if (langDropdownRef.current && !langDropdownRef.current.contains(event.target as Node)) {
                setIsLangDropdownOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const allExamsData = [
        {
            id: 'imat',
            name: t('nav.exam_items.imat', 'IMAT (Medicine)'),
            icon: <Stethoscope className="w-5 h-5" />,
            links: own ? own.links.imat : imatLinks,
            path: own ? own.examPaths.imat : '/imat-exam-ultimate-guide-2027'
        },
        {
            id: 'cents',
            name: t('nav.exam_items.cents', 'CEnT-S'),
            icon: <FileText className="w-5 h-5" />,
            links: own ? own.links.cents : centsLinks,
            path: own ? own.examPaths.cents : '/cent-s-exam-ultimate-guide'
        },
        // The Italian and Turkish menus have no Bocconi links yet
        ...(own ? [] : [{
            id: 'bocconi',
            name: 'Bocconi Test',
            icon: <Landmark className="w-5 h-5" />,
            links: bocconiLinks,
            path: '/bocconi'
        }]),
        {
            id: 'tolc',
            name: t('nav.exam_items.tolc', 'TOLC (CISIA)'),
            icon: <GraduationCap className="w-5 h-5" />,
            links: own ? own.links.tolc : tolcLinks,
            path: '/tolc-exam-ultimate-guide-2027'
        },
        ...(own ? [] : [{
            id: 'italian',
            name: 'Italian Language',
            icon: <Languages className="w-5 h-5" />,
            links: italianLinks,
            path: '/learn-italian'
        }])
    ];

    const activeExam = allExamsData.find(e => e.id === activeExamId) || allExamsData[0];

    const currentLang = (lang || 'en').toUpperCase();

    // Each language opens this page in that language, or that language's homepage
    const path = location.pathname.replace(/(.)\/$/, '$1');
    const at = versions(path);
    const languageLinks = { EN: at.en, IT: at.it, TR: at.tr };

    const handleLanguageChange = (event: React.MouseEvent, lang: 'EN' | 'IT' | 'TR') => {
        if (lang === currentLang) {
            event.preventDefault();
            setIsLangDropdownOpen(false);
            setIsMobileMenuOpen(false);
            return;
        }
        // Stops the country redirect from overriding the visitor's choice
        try { localStorage.setItem('italo_lang_preference', lang); } catch { /* storage blocked */ }
        if (lang !== 'EN') return;
        const domains = [window.location.hostname, '.' + window.location.hostname, 'localhost', '.localhost', 'italostudy.com', '.italostudy.com'];
        ['googtrans', 'i18next'].forEach(name => {
            domains.forEach(d => {
                document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=${d}`;
            });
            document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
        });
        try {
            localStorage.removeItem('i18nextLng');
            localStorage.removeItem('i18nextLng-italostudy');
            sessionStorage.removeItem('user_country');
        } catch { /* storage blocked */ }
    };

    return (
        <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 shadow-[0_4px_20px_rgba(0,0,0,0.03)]">
            <div className="absolute inset-0 bg-white/95 backdrop-blur-md border-b border-slate-200/50 -z-10 pointer-events-none" />
            <div className="container mx-auto px-4 lg:px-8 h-[80px] flex items-center justify-between">
                
                {/* Left Side: Hamburger, Logo, All Exams, Links */}
                <div className="flex items-center gap-4 lg:gap-8">
                    <button
                        type="button"
                        aria-label={w(isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu')}
                        aria-expanded={isMobileMenuOpen}
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        className="xl:hidden text-slate-900 hover:text-slate-900 transition-colors"
                    >
                        {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>
                    
                    <Link to={homePath} className="flex items-center shrink-0 notranslate" translate="no">
                        <img
                            src="/logo.webp"
                            alt="ItaloStudy Logo"
                            width="136"
                            height="32"
                            className="h-8 md:h-10 w-auto object-contain notranslate"
                            translate="no"
                        />
                    </Link>

                    {/* All Exams Dropdown (Desktop) */}
                    <div className="hidden xl:block relative" ref={dropdownRef}>
                        <button
                            onClick={() => setIsExamsDropdownOpen(!isExamsDropdownOpen)}
                            className={`flex items-center gap-2 border border-indigo-200/70 px-5 py-2.5 rounded-lg text-[#5a4bda] font-bold shadow-sm hover:shadow hover:bg-indigo-50/50 transition-all bg-white ${lang ? "text-[14px] xl:text-[15px] px-4" : "text-[15px]"}`}
                        >
                            <span>{t('nav.exams', 'Exams')}</span>
                            <ChevronDown className={cn("w-4 h-4 transition-transform", isExamsDropdownOpen && "rotate-180")} />
                        </button>
                        
                        {isExamsDropdownOpen && (
                            <div className="absolute top-full left-0 mt-3 w-[700px] bg-white border border-slate-200 shadow-2xl rounded-xl overflow-hidden z-50 flex h-[400px]">
                                {/* Left Side: Exam List */}
                                <div className="w-1/3 bg-slate-50 border-r border-slate-200 py-3 flex flex-col">
                                    {allExamsData.map((exam) => (
                                        <button
                                            key={exam.id}
                                            onMouseEnter={() => setActiveExamId(exam.id)}
                                            onClick={() => {
                                                window.location.href = exam.path;
                                                setIsExamsDropdownOpen(false);
                                            }}
                                            className={cn(
                                                "flex items-center justify-between px-4 py-3 text-left transition-colors",
                                                activeExamId === exam.id 
                                                    ? "bg-white border-l-4 border-indigo-600 shadow-[inset_0_1px_3px_rgba(0,0,0,0.05)]" 
                                                    : "border-l-4 border-transparent hover:bg-slate-100"
                                            )}
                                        >
                                            <div className="flex items-center gap-3">
                                                <div className={cn(
                                                    "w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors",
                                                    activeExamId === exam.id ? "bg-indigo-100 text-indigo-600" : "bg-slate-200 text-slate-500"
                                                )}>
                                                    {exam.icon}
                                                </div>
                                                <span className={cn(
                                                    "font-bold text-[14px]",
                                                    activeExamId === exam.id ? "text-indigo-900" : "text-slate-600"
                                                )}>
                                                    {exam.name}
                                                </span>
                                            </div>
                                            <ChevronRight className={cn(
                                                "w-4 h-4 transition-colors",
                                                activeExamId === exam.id ? "text-indigo-600" : "text-transparent"
                                            )} />
                                        </button>
                                    ))}
                                </div>
                                
                                {/* Right Side: Authority Pages Grid */}
                                <div className="w-2/3 bg-white p-6 overflow-y-auto">
                                    <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-100">
                                        <h3 className="font-black text-slate-900 flex items-center gap-2">
                                            {activeExam.icon}
                                            {activeExam.name} {w('Hub')}
                                        </h3>
                                        <Link 
                                            to={activeExam.path} 
                                            onClick={() => setIsExamsDropdownOpen(false)}
                                            className="text-xs font-bold text-indigo-600 hover:text-indigo-800 transition-colors"
                                        >
                                            {t('nav.view_main_guide', 'View Main Guide \u2192')}
                                        </Link>
                                    </div>
                                    <div className="grid grid-cols-2 gap-3">
                                        {activeExam.links.map((link, i) => (
                                            <Link 
                                                key={i} 
                                                to={link.path}
                                                onClick={() => setIsExamsDropdownOpen(false)}
                                                className="flex items-center gap-2.5 px-3 py-2.5 bg-white border border-slate-200 rounded-lg shadow-sm hover:border-indigo-400 hover:shadow-md transition-all group"
                                            >
                                                <div className="w-1.5 h-1.5 rounded-full bg-slate-300 group-hover:bg-indigo-500 transition-colors shrink-0" />
                                                <span className="text-[13px] font-semibold text-slate-900 group-hover:text-indigo-700 leading-tight">
                                                    {own ? link.label : t(`nav.links.${link.label}`, link.label)}
                                                </span>
                                            </Link>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Desktop Nav Links */}
                    <nav className={cn("hidden xl:flex items-center", lang ? "gap-3 2xl:gap-4" : "gap-3.5 2xl:gap-5")}>
                        {/* Mocks Dropdown */}
                        <div className="relative" ref={mocksDropdownRef}>
                            <button
                                onClick={() => setIsMocksDropdownOpen(!isMocksDropdownOpen)}
                                className="flex items-center gap-1 text-[14px] 2xl:text-[15px] font-semibold text-slate-900 hover:text-[#5a4bda] transition-colors whitespace-nowrap"
                            >
                                {w('Mocks')}
                                <ChevronDown className={cn("w-4 h-4 transition-transform", isMocksDropdownOpen && "rotate-180")} />
                            </button>
                            
                            {isMocksDropdownOpen && (
                                <div className="absolute top-full left-0 mt-3 w-48 bg-white border border-slate-200 shadow-xl rounded-xl overflow-hidden z-50 flex flex-col py-2">
                                    <Link 
                                        to="/imat-mock" 
                                        onClick={() => setIsMocksDropdownOpen(false)}
                                        className="px-4 py-2 hover:bg-slate-50 text-[14px] font-medium text-slate-900 hover:text-indigo-600 transition-colors"
                                    >
                                        {w('IMAT Mocks')}
                                    </Link>
                                    <Link 
                                        to="/cent-s-mock" 
                                        onClick={() => setIsMocksDropdownOpen(false)}
                                        className="px-4 py-2 hover:bg-slate-50 text-[14px] font-medium text-slate-900 hover:text-indigo-600 transition-colors"
                                    >
                                        {w('CEnT-S Mocks')}
                                    </Link>
                                    {!own && (
                                        <Link 
                                            to="/bocconi-mock-test" 
                                            onClick={() => setIsMocksDropdownOpen(false)}
                                            className="px-4 py-2 hover:bg-slate-50 text-[14px] font-medium text-slate-900 hover:text-indigo-600 transition-colors"
                                        >
                                            Bocconi Mocks
                                        </Link>
                                    )}
                                </div>
                            )}
                        </div>

                        <Link to="/resources" className="text-[14px] 2xl:text-[15px] font-semibold text-slate-900 hover:text-[#5a4bda] transition-colors flex items-center gap-1.5 whitespace-nowrap">
                            {t('nav.resources', 'Resources')}
                            <span className="px-1.5 py-0.5 bg-emerald-100 text-emerald-700 rounded text-[9px] font-black uppercase tracking-wider">{w('Free')}</span>
                        </Link>
                        <Link to="/pricing" className="text-[14px] 2xl:text-[15px] font-semibold text-slate-900 hover:text-[#5a4bda] transition-colors flex items-center gap-1.5 whitespace-nowrap">
                            {t('nav.pricing', 'Pricing')}
                        </Link>
                        <Link to="/courses" className="text-[14px] 2xl:text-[15px] font-semibold text-slate-900 hover:text-[#5a4bda] transition-colors whitespace-nowrap">
                            {w('Courses')}
                        </Link>
                        <Link to="/blog" className="text-[14px] 2xl:text-[15px] font-semibold text-slate-900 hover:text-[#5a4bda] transition-colors whitespace-nowrap">
                            {t('nav.blog', 'Blog')}
                        </Link>
                        <Link to="/about" className="text-[14px] 2xl:text-[15px] font-semibold text-slate-900 hover:text-[#5a4bda] transition-colors whitespace-nowrap">
                            {w('About')}
                        </Link>
                        <a href="https://store.italostudy.com" className="text-[14px] 2xl:text-[15px] font-semibold text-slate-900 hover:text-[#5a4bda] transition-colors whitespace-nowrap">
                            {t('nav.store', 'Store')}
                        </a>
                        <Link to="/contact" className="text-[14px] 2xl:text-[15px] font-semibold text-slate-900 hover:text-[#5a4bda] transition-colors whitespace-nowrap">
                            {t('nav.contact', 'Contact')}
                        </Link>
                    </nav>
                </div>

                {/* Right Side Actions */}
                <div className="flex items-center gap-1.5 sm:gap-2.5 xl:gap-4 shrink-0">
                    {/* Doubtster Animated Logo Link — Apple-Grade Minimal Capsule */}
                    <Link
                        to="/doubtster-ai-video-explanations"
                        title="Doubtster — AI Video Explanations"
                        className="group relative inline-flex items-center justify-center gap-1.5 h-8.5 sm:h-9 px-2 sm:pl-2 sm:pr-3 xl:px-2 2xl:pr-3 rounded-full bg-slate-900/[0.03] hover:bg-slate-900/[0.06] active:bg-slate-900/[0.09] border border-slate-900/10 hover:border-slate-900/20 transition-all duration-200 cursor-pointer overflow-hidden shrink-0 select-none whitespace-nowrap"
                    >
                        {/* Apple-style specular sheen glide on hover */}
                        <span
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out bg-gradient-to-r from-transparent via-white/60 to-transparent"
                        />

                        {/* Real Doubtster Icon with periodic Apple-grade sapphire light glint */}
                        <div className="relative shrink-0 flex items-center justify-center">
                            <div className="relative w-5 h-5 rounded-[5px] overflow-hidden shadow-[0_1px_2px_rgba(0,0,0,0.08)] ring-1 ring-black/5">
                                <img
                                    src="/doubtster-icon.svg"
                                    alt="Doubtster"
                                    className="w-full h-full object-contain transition-transform duration-300 ease-out group-hover:scale-105"
                                />
                                <motion.span
                                    aria-hidden="true"
                                    className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/50 to-transparent"
                                    animate={{ x: ['-100%', '200%'] }}
                                    transition={{
                                        repeat: Infinity,
                                        repeatDelay: 4.5,
                                        duration: 1.1,
                                        ease: "easeInOut"
                                    }}
                                />
                            </div>
                        </div>

                        {/* Brand Typography (Hidden on mobile screens < sm to prevent overlapping) */}
                        <span className="hidden sm:inline xl:hidden 2xl:inline text-[13px] font-semibold text-[#1d1d1f] tracking-tight group-hover:text-black transition-colors">
                            Doubtster
                        </span>

                        {/* Apple hairline micro-arrow */}
                        <ChevronRight className="hidden sm:block xl:hidden 2xl:block w-3.5 h-3.5 text-slate-400 group-hover:text-slate-800 group-hover:translate-x-0.5 transition-all duration-200 shrink-0" />
                    </Link>

                    {/* Language Switcher */}
                    <div className="block relative" ref={langDropdownRef}>
                        <button
                            onClick={() => setIsLangDropdownOpen(!isLangDropdownOpen)}
                            aria-label={w('Change language')}
                            aria-expanded={isLangDropdownOpen}
                            className="flex items-center gap-1 sm:gap-2 text-slate-600 hover:text-[#5a4bda] transition-colors py-1.5 px-1 sm:px-2"
                        >
                            {currentLang === 'EN' ? <FlagUK className="w-5 sm:w-6 lg:w-7 h-auto rounded-[2px] shadow-sm" /> : 
                             currentLang === 'IT' ? <FlagIT className="w-5 sm:w-6 lg:w-7 h-auto rounded-[2px] shadow-sm" /> : 
                             <FlagTR className="w-5 sm:w-6 lg:w-7 h-auto rounded-[2px] shadow-sm" />}
                            <ChevronDown className={cn("w-3.5 h-3.5 sm:w-4 sm:h-4 lg:w-5 lg:h-5 transition-transform opacity-70", isLangDropdownOpen && "rotate-180")} />
                        </button>
                        
                        {/* Always in the page, so search engines can follow the links */}
                            <div hidden={!isLangDropdownOpen} className="absolute top-full right-0 mt-2 w-40 lg:w-44 bg-white border border-slate-200 shadow-xl rounded-xl overflow-hidden z-50 py-2 notranslate" translate="no">
                                <a href={languageLinks.EN} onClick={(e) => handleLanguageChange(e, 'EN')} className={cn("w-full flex items-center gap-3 px-4 py-2.5 text-[15px] hover:bg-slate-50 transition-colors", currentLang === 'EN' ? "font-bold text-indigo-600 bg-indigo-50/30" : "font-medium text-slate-900")}>
                                    <FlagUK className="w-6 lg:w-7 h-auto rounded-[2px] shadow-sm shrink-0" />
                                    English
                                </a>
                                <a href={languageLinks.IT} onClick={(e) => handleLanguageChange(e, 'IT')} className={cn("w-full flex items-center gap-3 px-4 py-2.5 text-[15px] hover:bg-slate-50 transition-colors", currentLang === 'IT' ? "font-bold text-indigo-600 bg-indigo-50/30" : "font-medium text-slate-900")}>
                                    <FlagIT className="w-6 lg:w-7 h-auto rounded-[2px] shadow-sm shrink-0" />
                                    Italiano
                                </a>
                                <a href={languageLinks.TR} onClick={(e) => handleLanguageChange(e, 'TR')} className={cn("w-full flex items-center gap-3 px-4 py-2.5 text-[15px] hover:bg-slate-50 transition-colors", currentLang === 'TR' ? "font-bold text-indigo-600 bg-indigo-50/30" : "font-medium text-slate-900")}>
                                    <FlagTR className="w-6 lg:w-7 h-auto rounded-[2px] shadow-sm shrink-0" />
                                    Türkçe
                                </a>
                            </div>
                    </div>

                    {user ? (
                        <button
                            onClick={() => window.location.href = 'https://app.italostudy.com/'}
                            className="bg-gradient-to-r from-[#5a4bda] to-indigo-600 hover:from-[#4a3eb3] hover:to-indigo-700 text-white font-bold rounded-lg px-2.5 sm:px-4 xl:px-6 h-8.5 sm:h-9 md:h-[42px] flex items-center justify-center shadow-[0_4px_14px_0_rgba(90,75,218,0.39)] hover:shadow-[0_6px_20px_rgba(90,75,218,0.23)] hover:-translate-y-0.5 transition-all duration-200 text-[12px] sm:text-[13px] lg:text-[15px] whitespace-nowrap"
                        >
                            <LayoutDashboard className="w-3.5 h-3.5 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
                            <span className="sm:hidden">{t('nav.app', 'App')}</span>
                            <span className="hidden sm:inline">{t('nav.dashboard', 'Dashboard')}</span>
                        </button>
                    ) : (
                        <button
                            onClick={() => window.location.href = 'https://app.italostudy.com/auth'}
                            className="bg-gradient-to-r from-[#5a4bda] to-indigo-600 hover:from-[#4a3eb3] hover:to-indigo-700 text-white font-bold rounded-lg px-2.5 sm:px-4 xl:px-5 h-8.5 sm:h-9 md:h-[42px] flex items-center justify-center shadow-[0_4px_14px_0_rgba(90,75,218,0.39)] hover:shadow-[0_6px_20px_rgba(90,75,218,0.23)] hover:-translate-y-0.5 transition-all duration-200 text-[12px] sm:text-[13px] lg:text-[14px] whitespace-nowrap"
                        >
                            <span className="sm:hidden">{t('nav.login', 'Login')}</span>
                            <span className="hidden sm:inline">{t('nav.login_register', 'Login / Register')}</span>
                        </button>
                    )}
                </div>
            </div>

            {/* Mobile Navigation Full-Screen Overlay */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div 
                        initial={{ x: '-100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '-100%' }}
                        transition={{ type: "tween", duration: 0.3 }}
                        className="xl:hidden fixed inset-0 z-[100] bg-white flex flex-col"
                    >
                        {/* Mobile Menu Header */}
                        <div className="h-[72px] px-4 flex items-center justify-between border-b border-[#eaeaea] shrink-0">
                            {mobileMenuView === 'main' ? (
                                <Link to={homePath} onClick={() => setIsMobileMenuOpen(false)} className="shrink-0 notranslate" translate="no">
                                    <img src="/logo.webp" alt="ItaloStudy Logo" className="h-8 md:h-10 w-auto object-contain notranslate" translate="no" />
                                </Link>
                            ) : (
                                <button onClick={() => setMobileMenuView('main')} className="flex items-center gap-2 text-[#333333] font-bold text-[18px]">
                                    <ChevronLeft className="w-6 h-6" />
                                    {t('nav.exams', 'All Exams')}
                                </button>
                            )}
                            <button onClick={() => { setIsMobileMenuOpen(false); setTimeout(() => setMobileMenuView('main'), 300); }} className="text-[#333333]">
                                <X size={28} />
                            </button>
                        </div>

                        {/* Mobile Menu Body */}
                        <div className="flex-1 overflow-y-auto pb-[80px]">
                            {mobileMenuView === 'main' ? (
                                <div className="flex flex-col">
                                    <button onClick={() => setMobileMenuView('exams')} className="flex items-center justify-between p-4 border-b border-[#eaeaea] text-left hover:bg-slate-50 transition-colors">
                                        <span className="font-bold text-[#333333] text-[16px]">{t('nav.exams', 'All Exams')}</span>
                                        <ChevronRight className="w-5 h-5 text-[#333333]" />
                                    </button>

                                    {/* Doubtster AI Link — Apple Style */}
                                    <Link
                                        to="/doubtster-ai-video-explanations"
                                        onClick={() => setIsMobileMenuOpen(false)}
                                        className="flex items-center justify-between p-4 border-b border-[#eaeaea] hover:bg-slate-50 transition-colors group"
                                    >
                                        <div className="flex items-center gap-3">
                                            <div className="relative shrink-0 w-8 h-8 rounded-[7px] overflow-hidden shadow-xs ring-1 ring-black/5">
                                                <img
                                                    src="/doubtster-icon.svg"
                                                    alt="Doubtster"
                                                    className="w-full h-full object-contain"
                                                />
                                                <motion.span
                                                    aria-hidden="true"
                                                    className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/50 to-transparent"
                                                    animate={{ x: ['-100%', '200%'] }}
                                                    transition={{
                                                        repeat: Infinity,
                                                        repeatDelay: 5,
                                                        duration: 1.1,
                                                        ease: "easeInOut"
                                                    }}
                                                />
                                            </div>
                                            <div className="flex flex-col text-left">
                                                <span className="font-semibold text-[#1d1d1f] text-[15px]">Doubtster</span>
                                                <span className="text-[12px] text-slate-500 font-normal">{w('Video explanations for every exam doubt')}</span>
                                            </div>
                                        </div>
                                        <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-slate-700 transition-colors shrink-0" />
                                    </Link>
                                    
                                    {[
                                        { name: w('IMAT Mocks'), path: "/imat-mock" },
                                        { name: w('CEnT-S Mocks'), path: "/cent-s-mock" },
                                        ...(own ? [] : [{ name: 'Bocconi Mocks', path: "/bocconi-mock-test" }]),
                                        { name: t('nav.resources', 'Resources'), path: "/resources", badge: w('Free') },
                                        { name: t('nav.pricing', 'Pricing'), path: "/pricing" },
                                        { name: w('Courses'), path: "/courses" },
                                        { name: t('nav.blog', 'Blog'), path: "/blog" },
                                        { name: w('About Us'), path: "/about" },
                                        { name: t('nav.store', 'Store'), path: "https://store.italostudy.com", isExternal: true },
                                        { name: t('nav.contact', 'Contact'), path: "/contact" }
                                    ].map((item) => (
                                        item.isExternal ? (
                                            <a key={item.name} href={item.path} className="flex items-center justify-between p-4 border-b border-[#eaeaea] hover:bg-slate-50 transition-colors">
                                                <span className="font-bold text-[#333333] text-[16px]">{item.name}</span>
                                            </a>
                                        ) : (
                                            <Link key={item.name} to={item.path} onClick={() => setIsMobileMenuOpen(false)} className="flex items-center justify-between p-4 border-b border-[#eaeaea] hover:bg-slate-50 transition-colors">
                                                <div className="flex items-center gap-2">
                                                    <span className="font-bold text-[#333333] text-[16px]">{item.name}</span>
                                                    {item.badge && <span className="px-1.5 py-0.5 bg-emerald-100 text-emerald-700 rounded text-[10px] font-black uppercase tracking-wider">{item.badge}</span>}
                                                </div>
                                            </Link>
                                        )
                                    ))}
                                </div>
                            ) : (
                                <div className="flex flex-col">
                                    {allExamsData.map((exam) => (
                                        <div key={exam.id} className="border-b border-[#eaeaea]">
                                            <button 
                                                onClick={() => setExpandedMobileExam(expandedMobileExam === exam.id ? null : exam.id)}
                                                className="w-full flex items-center justify-between p-4 hover:bg-slate-50 transition-colors"
                                            >
                                                <div className="flex items-center gap-3">
                                                    <div className="w-10 h-10 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
                                                        {exam.icon}
                                                    </div>
                                                    <div className="font-bold text-[#333333] text-[16px]">{exam.name}</div>
                                                </div>
                                                <ChevronDown className={cn("w-5 h-5 text-[#777777] transition-transform", expandedMobileExam === exam.id && "rotate-180")} />
                                            </button>
                                            
                                            <AnimatePresence>
                                                {expandedMobileExam === exam.id && (
                                                    <motion.div 
                                                        initial={{ height: 0, opacity: 0 }}
                                                        animate={{ height: "auto", opacity: 1 }}
                                                        exit={{ height: 0, opacity: 0 }}
                                                        className="overflow-hidden bg-slate-50"
                                                    >
                                                        <div className="p-4 border-t border-[#eaeaea]">
                                                            <Link 
                                                                to={exam.path} 
                                                                onClick={() => setIsMobileMenuOpen(false)}
                                                                className="flex items-center justify-center gap-2 px-4 py-3 bg-indigo-600 text-white rounded-lg font-bold mb-3"
                                                            >
                                                                {own ? w('View Main Guide \u2192') : t('nav.view_main_exam_guide', 'View Main {{exam}} Guide \u2192', { exam: exam.name })}
                                                            </Link>
                                                            <div className="grid grid-cols-1 gap-1">
                                                                {exam.links.map((link, i) => (
                                                                    <Link 
                                                                        key={i} 
                                                                        to={link.path}
                                                                        onClick={() => setIsMobileMenuOpen(false)}
                                                                        className="flex items-center gap-3 px-4 py-3 text-[#555555] font-medium rounded-lg hover:bg-slate-100 transition-colors"
                                                                    >
                                                                        <div className="w-1.5 h-1.5 rounded-full bg-[#cbd5e1]" />
                                                                        {own ? link.label : t(`nav.links.${link.label}`, link.label)}
                                                                    </Link>
                                                                ))}
                                                            </div>
                                                        </div>
                                                    </motion.div>
                                                )}
                                            </AnimatePresence>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                        
                        {/* Mobile Language Switcher */}
                        <div className="px-4 mt-6 mb-24">
                            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">{w('Language')}</h4>
                            <div className="grid grid-cols-3 gap-2">
                                <a href={languageLinks.EN} onClick={(e) => handleLanguageChange(e, 'EN')} className={cn("py-2 rounded-lg text-center text-sm font-bold transition-colors border", currentLang === 'EN' ? "bg-indigo-50 border-indigo-200 text-indigo-700" : "bg-white border-slate-200 text-slate-600")}>EN</a>
                                <a href={languageLinks.IT} onClick={(e) => handleLanguageChange(e, 'IT')} className={cn("py-2 rounded-lg text-center text-sm font-bold transition-colors border", currentLang === 'IT' ? "bg-indigo-50 border-indigo-200 text-indigo-700" : "bg-white border-slate-200 text-slate-600")}>IT</a>
                                <a href={languageLinks.TR} onClick={(e) => handleLanguageChange(e, 'TR')} className={cn("py-2 rounded-lg text-center text-sm font-bold transition-colors border", currentLang === 'TR' ? "bg-indigo-50 border-indigo-200 text-indigo-700" : "bg-white border-slate-200 text-slate-600")}>TR</a>
                            </div>
                        </div>

                        {/* Mobile Menu Footer (Fixed at bottom) */}
                        <div className="p-4 bg-white border-t border-[#eaeaea] absolute bottom-0 left-0 right-0 z-10 shadow-[0_-4px_10px_rgba(0,0,0,0.02)] flex justify-center">
                            {user ? (
                                <button onClick={() => window.location.href = 'https://app.italostudy.com/'} className="px-10 bg-[#5a4bda] text-white font-bold rounded-[6px] h-11 flex items-center justify-center text-[15px]">
                                    {t('nav.dashboard', 'Go to Dashboard')}
                                </button>
                            ) : (
                                <button onClick={() => window.location.href = 'https://app.italostudy.com/auth'} className="px-10 bg-[#5a4bda] text-white font-bold rounded-[6px] h-11 flex items-center justify-center text-[15px]">
                                    {t('nav.login_register', 'Login / Register')}
                                </button>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
            
            {/* Secondary Navigation (Authority Pages) */}
            {subNavigation && (
                <div className="bg-white/95 backdrop-blur-md border-t border-slate-100 h-12">
                    <div className="container mx-auto px-4 lg:px-8 h-full flex items-center">
                        {subNavigation}
                    </div>
                </div>
            )}

            {/* Scroll Progress Bar (PW Style) */}
            <motion.div 
                className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#fca311] origin-left z-50"
                style={{ scaleX: scrollYProgress }}
            />
        </header>
    );
}
