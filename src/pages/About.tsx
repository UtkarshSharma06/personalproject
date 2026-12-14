import { useRef, useState } from 'react';
import SEO from '@/components/SEO';
import {
    motion,
    AnimatePresence,
    useScroll,
    useTransform,
} from 'framer-motion';
import { ArrowUpRight, Plus, X } from 'lucide-react';
import PWNavbar from '@/components/home/PWNavbar';
import Footer from '@/components/Footer';

const LinkedInIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
);

interface Leader {
    id: string;
    name: string;
    role: string;
    initials: string;
    image?: string;
    fallbackImage?: string;
    linkedin?: string;
    summary: string;
    bio: string[];
}

const LEADERS: Leader[] = [
    {
        id: 'utkarsh',
        name: 'Utkarsh Sharma',
        role: 'Founder & CEO',
        initials: 'US',
        image: '/utkarshfounder.webp',
        linkedin: 'https://www.linkedin.com/in/utkarshzsharma/',
        summary: 'Leads vision, global admissions mentorship, and curriculum standards across European and international exams.',
        bio: [
            "Utkarsh Sharma founded ItaloStudy to give international students a clear, honest path into Europe's universities and global degree programs—replacing scattered advice and translated material with rigorous preparation.",
            'Under his leadership, ItaloStudy has grown across 85+ countries as an academic home for IMAT, CEnT-S, TOLC, TIL-I, Bocconi, IELTS, and SAT candidates.',
        ],
    },
    {
        id: 'lavesh',
        name: 'Lavesh Sharma',
        role: 'Director',
        initials: 'LS',
        image: '/lavesh.webp',
        summary: 'Driven by mathematics and finance; oversees governance, pricing fairness, and strategic growth.',
        bio: [
            'Lavesh Sharma serves as Director at ItaloStudy, bringing an analytical discipline shaped by his deep love for mathematics and finance.',
            'He oversees organizational strategy, transparent governance, and regional pricing stewardship across ITALOSTUDY PRIVATE LIMITED—ensuring high-caliber resources stay accessible to students around the world.',
        ],
    },
    {
        id: 'arpit',
        name: 'Arpit Gulpadiya',
        role: 'Founding Member',
        initials: 'AG',
        image: '/arpit.webp',
        fallbackImage: '/arpit.jpg',
        linkedin: 'https://www.linkedin.com/in/arpit-gulpadiya/',
        summary: 'Architected the web, mobile, and digital publishing platform; Economics & European business alum.',
        bio: [
            'Having studied at emlyon business school in Europe alongside a gold-medal Economics background from Manipal University, Arpit shaped ItaloStudy’s cross-platform learning infrastructure.',
            'He built the testing portal, multi-currency commerce systems, and proctoring integrity tools supporting global study-abroad cohorts.',
        ],
    },
    {
        id: 'spandan',
        name: 'Spandan',
        role: 'Founding Member',
        initials: 'S',
        image: '/spandan.webp',
        linkedin: 'https://www.linkedin.com/in/spandan-5b383936b?utm_source=share_via&utm_content=profile&utm_medium=member_ios',
        summary: 'Designs biosciences and reasoning pedagogy focused on clarity over rote memorization.',
        bio: [
            'Spandan is an educator and founding member passionate about conceptual fluency in biosciences and logical reasoning.',
            'Backed by district and state STEM honors and IIT bootcamp selection, he helps students approach international entrance exams through clear first-principles thinking.',
        ],
    },
];

function ScrollIlluminatedPhrase({
    children,
    progress,
    range,
}: {
    children: React.ReactNode;
    progress: any;
    range: [number, number];
}) {
    const opacity = useTransform(progress, range, [0.22, 1]);
    return (
        <motion.span style={{ opacity }} className="inline transition-none">
            {children}
        </motion.span>
    );
}

export default function About() {
    const [selectedLeader, setSelectedLeader] = useState<Leader | null>(null);
    const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

    // 1. Full-bleed hero parallax
    const heroRef = useRef<HTMLElement>(null);
    const { scrollYProgress: heroScroll } = useScroll({
        target: heroRef,
        offset: ['start start', 'end start'],
    });
    const heroImgScale = useTransform(heroScroll, [0, 1], [1.02, 1.14]);
    const heroImgY = useTransform(heroScroll, [0, 1], ['0%', '16%']);
    const heroTitleY = useTransform(heroScroll, [0, 1], [0, 70]);
    const heroOpacity = useTransform(heroScroll, [0, 0.75], [1, 0.15]);

    // 2. Scroll-scrubbed editorial manifesto
    const manifestoRef = useRef<HTMLElement>(null);
    const { scrollYProgress: manifestoScroll } = useScroll({
        target: manifestoRef,
        offset: ['start 0.8', 'center 0.35'],
    });

    // 3. Scene photo 3D depth on scroll
    const storyRef = useRef<HTMLElement>(null);
    const { scrollYProgress: storyScroll } = useScroll({
        target: storyRef,
        offset: ['start end', 'center center'],
    });
    const sceneScale = useTransform(storyScroll, [0, 1], [0.92, 1]);
    const sceneRotateX = useTransform(storyScroll, [0, 1], [10, 0]);

    // 4. Staggered editorial column parallax in Leadership gallery
    const teamRef = useRef<HTMLElement>(null);
    const { scrollYProgress: teamScroll } = useScroll({
        target: teamRef,
        offset: ['start end', 'end start'],
    });
    const offsetColY = useTransform(teamScroll, [0, 1], [34, -26]);

    const handleImageError = (id: string, fallback?: string, target?: HTMLImageElement) => {
        if (target && fallback && !target.src.endsWith(fallback)) {
            target.src = fallback;
        } else {
            setFailedImages((prev) => ({ ...prev, [id]: true }));
        }
    };

    return (
        <div className="min-h-screen bg-white text-[#111111] flex flex-col font-sans antialiased overflow-x-clip">
            <SEO
                title="About ItaloStudy | Europe & International Studies"
                description="ItaloStudy, operated by ITALOSTUDY PRIVATE LIMITED, prepares international students in 85+ countries for European and global university entrance exams."
            />

            <PWNavbar />

            <main className="flex-1 pt-[72px]">
                {/* 1. Full-Bleed Architectural Hero */}
                <section ref={heroRef} className="relative h-[82vh] min-h-[540px] max-h-[820px] w-full overflow-hidden bg-[#111111] flex items-end">
                    <motion.img
                        src="/cityview.webp"
                        alt="European university city skyline"
                        style={{ scale: heroImgScale, y: heroImgY }}
                        className="absolute inset-0 w-full h-full object-cover opacity-80 will-change-transform"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/20" />

                    <motion.div
                        style={{ y: heroTitleY, opacity: heroOpacity }}
                        className="relative z-10 w-full max-w-[1180px] mx-auto px-6 sm:px-10 pb-14 sm:pb-20 text-white"
                    >
                        <h1 className="text-[40px] sm:text-[62px] lg:text-[74px] font-semibold tracking-[-0.035em] leading-[1.03] max-w-4xl">
                            Built for students heading to Europe and abroad.
                        </h1>
                        <p className="mt-5 text-[17px] sm:text-[21px] text-white/80 max-w-2xl leading-[1.45] font-normal">
                            We publish clear English study books, realistic digital simulations, and admissions guidance so ambitious students anywhere can earn seats at top international universities.
                        </p>
                    </motion.div>
                </section>

                {/* 2. Scroll-Illuminated Manifesto + Bare Editorial Metrics */}
                <section ref={manifestoRef} className="bg-white py-24 sm:py-32 lg:py-40">
                    <div className="max-w-[1040px] mx-auto px-6 sm:px-10">
                        <p className="text-[28px] sm:text-[40px] lg:text-[48px] font-semibold tracking-[-0.03em] leading-[1.18] text-[#111111]">
                            <ScrollIlluminatedPhrase progress={manifestoScroll} range={[0.0, 0.3]}>
                                Preparing for European and international universities used to mean scattered PDFs{' '}
                            </ScrollIlluminatedPhrase>
                            <ScrollIlluminatedPhrase progress={manifestoScroll} range={[0.25, 0.58]}>
                                and guessing how admissions tests actually work.{' '}
                            </ScrollIlluminatedPhrase>
                            <ScrollIlluminatedPhrase progress={manifestoScroll} range={[0.52, 0.9]}>
                                We built ItaloStudy to make global study preparation clear, structured, and accessible from anywhere.
                            </ScrollIlluminatedPhrase>
                        </p>

                        <div className="mt-20 pt-12 border-t border-[#E5E5E5] grid grid-cols-2 md:grid-cols-4 gap-8">
                            <div>
                                <div className="text-[32px] sm:text-[42px] font-semibold tracking-[-0.03em] text-[#111111] leading-none">
                                    12,000+
                                </div>
                                <div className="mt-2 text-[14px] text-[#666666]">Students prepared</div>
                            </div>
                            <div>
                                <div className="text-[32px] sm:text-[42px] font-semibold tracking-[-0.03em] text-[#111111] leading-none">
                                    85+
                                </div>
                                <div className="mt-2 text-[14px] text-[#666666]">Countries</div>
                            </div>
                            <a
                                href="https://store.italostudy.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group block"
                            >
                                <div className="text-[28px] sm:text-[36px] font-semibold tracking-[-0.03em] text-[#111111] leading-none group-hover:underline underline-offset-4">
                                    ItaloStudy Store
                                </div>
                                <div className="mt-2 text-[14px] text-[#666666] inline-flex items-center gap-1 group-hover:text-[#111111] transition-colors">
                                    <span>Books, guides &amp; mock packs</span>
                                    <ArrowUpRight className="w-3.5 h-3.5" />
                                </div>
                            </a>
                            <div>
                                <div className="text-[32px] sm:text-[42px] font-semibold tracking-[-0.03em] text-[#111111] leading-none">
                                    7+ Exams
                                </div>
                                <div className="mt-2 text-[14px] text-[#666666]">IMAT, CEnT-S, SAT, IELTS &amp; TOLC</div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* 3. Perspective-Scaled Photographic Story Split */}
                <section ref={storyRef} className="bg-[#F6F5F2] py-20 sm:py-28 lg:py-32">
                    <div className="max-w-[1180px] mx-auto px-6 sm:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
                        <div className="lg:col-span-7" style={{ perspective: 1200 }}>
                            <motion.div
                                style={{ scale: sceneScale, rotateX: sceneRotateX, transformStyle: 'preserve-3d' }}
                                className="rounded-2xl overflow-hidden bg-white shadow-[0_24px_60px_-28px_rgba(0,0,0,0.22)] will-change-transform"
                            >
                                <img
                                    src="/scene.webp"
                                    alt="Students preparing on ItaloStudy for European and international degrees"
                                    className="w-full h-auto object-cover"
                                />
                            </motion.div>
                        </div>

                        <div className="lg:col-span-5">
                            <h2 className="text-[32px] sm:text-[40px] font-semibold tracking-[-0.03em] leading-[1.1] text-[#111111]">
                                One calm place to study, practice, and apply abroad.
                            </h2>
                            <p className="mt-5 text-[16px] sm:text-[17px] text-[#555555] leading-[1.65]">
                                Operated by ITALOSTUDY PRIVATE LIMITED, ItaloStudy brings published textbooks via the ItaloStudy Store, full-length timed mock exams, live seat tracking, and admissions mentorship together for Europe and global degree pathways.
                            </p>
                            <p className="mt-4 text-[16px] sm:text-[17px] text-[#555555] leading-[1.65]">
                                Whether a student is targeting medicine, engineering, economics, or foundation programs abroad, every resource is authored in clear English and calibrated to real test standards.
                            </p>

                            <div className="mt-8 flex flex-wrap gap-6 text-[15px] font-medium">
                                <a href="/pricing" className="text-[#111111] underline underline-offset-4 hover:opacity-70 transition-opacity inline-flex items-center gap-1">
                                    <span>View membership plans</span>
                                    <ArrowUpRight className="w-4 h-4" />
                                </a>
                                <a href="/contact" className="text-[#666666] hover:text-[#111111] transition-colors inline-flex items-center gap-1">
                                    <span>Contact team</span>
                                    <ArrowUpRight className="w-4 h-4" />
                                </a>
                            </div>
                        </div>
                    </div>
                </section>

                {/* 4. Staggered Architectural Leadership Gallery */}
                <section ref={teamRef} className="bg-white py-24 sm:py-32">
                    <div className="max-w-[1180px] mx-auto px-6 sm:px-10">
                        <div className="max-w-2xl mb-16">
                            <h2 className="text-[36px] sm:text-[48px] font-semibold tracking-[-0.035em] leading-[1.06] text-[#111111]">
                                Our Founders &amp; Directors
                            </h2>
                            <p className="mt-4 text-[17px] text-[#666666] leading-relaxed">
                                The team building and guiding ItaloStudy.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12 items-start">
                            {LEADERS.map((person, index) => {
                                const isEvenOffset = index % 2 === 1;
                                const showImg = Boolean(person.image) && !failedImages[person.id];

                                return (
                                    <motion.article
                                        key={person.id}
                                        style={isEvenOffset ? { y: offsetColY } : undefined}
                                        className="group flex flex-col will-change-transform"
                                    >
                                        <div
                                            onClick={() => setSelectedLeader(person)}
                                            className="relative aspect-[4/5] w-full rounded-2xl overflow-hidden bg-[#1C1B18] mb-5 cursor-pointer"
                                        >
                                            {showImg ? (
                                                <img
                                                    src={person.image}
                                                    alt={person.name}
                                                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                                                    onError={(e) =>
                                                        handleImageError(person.id, person.fallbackImage, e.currentTarget)
                                                    }
                                                />
                                            ) : (
                                                <div className="w-full h-full flex flex-col items-center justify-center bg-[#181715] text-[#F5F2EB] p-6 text-center">
                                                    <span className="text-[48px] font-semibold tracking-[-0.04em]">
                                                        {person.initials}
                                                    </span>
                                                    <span className="mt-2 text-[12px] text-[#A8A29E] tracking-wide">
                                                        {person.role}
                                                    </span>
                                                </div>
                                            )}

                                            <button
                                                type="button"
                                                aria-label={`Read bio for ${person.name}`}
                                                className="absolute bottom-3 right-3 w-9 h-9 rounded-full bg-white/95 text-[#111111] flex items-center justify-center shadow-sm opacity-90 group-hover:scale-105 transition-transform"
                                            >
                                                <Plus className="w-4 h-4" />
                                            </button>
                                        </div>

                                        <div className="flex items-start justify-between gap-2">
                                            <div>
                                                <h3 className="text-[19px] font-semibold text-[#111111] tracking-tight leading-snug">
                                                    {person.name}
                                                </h3>
                                                <p className="text-[14px] text-[#666666] mt-0.5">{person.role}</p>
                                            </div>

                                            {person.linkedin && (
                                                <a
                                                    href={person.linkedin}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    aria-label={`${person.name} LinkedIn`}
                                                    className="text-[#888888] hover:text-[#0A66C2] transition-colors pt-1"
                                                >
                                                    <LinkedInIcon />
                                                </a>
                                            )}
                                        </div>

                                        <p className="mt-3 text-[14px] text-[#555555] leading-relaxed">
                                            {person.summary}
                                        </p>
                                    </motion.article>
                                );
                            })}
                        </div>
                    </div>
                </section>

                {/* 5. Clean Global Footprint */}
                <section className="bg-[#F6F5F2] py-20 sm:py-28 border-t border-[#E8E5DE]">
                    <div className="max-w-[1180px] mx-auto px-6 sm:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                        <div className="lg:col-span-5">
                            <h2 className="text-[32px] sm:text-[40px] font-semibold tracking-[-0.03em] leading-[1.1] text-[#111111]">
                                Students from 85+ countries, heading worldwide.
                            </h2>
                            <p className="mt-4 text-[16px] text-[#555555] leading-[1.65]">
                                From South Asia and the Middle East to Europe and the Americas, ItaloStudy connects aspiring medical, engineering, business, and science students to leading European and international universities.
                            </p>
                            <p className="mt-6 text-[13px] font-semibold text-[#111111] tracking-wide">
                                ITALOSTUDY PRIVATE LIMITED
                            </p>
                        </div>

                        <div className="lg:col-span-7 flex justify-center">
                            <img
                                src="/worldmap2.webp"
                                alt="ItaloStudy global student map"
                                className="w-full max-w-[600px] h-auto object-contain"
                            />
                        </div>
                    </div>
                </section>
            </main>

            {/* Clean Apple-style Modal Bio Sheet when clicking '+' or portrait */}
            <AnimatePresence>
                {selectedLeader && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedLeader(null)}
                        className="fixed inset-0 z-50 bg-black/45 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
                    >
                        <motion.div
                            initial={{ opacity: 0, y: 20, scale: 0.97 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 12, scale: 0.97 }}
                            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                            onClick={(e) => e.stopPropagation()}
                            className="bg-white text-[#111111] w-full max-w-xl rounded-3xl p-7 sm:p-10 shadow-2xl relative"
                        >
                            <button
                                type="button"
                                onClick={() => setSelectedLeader(null)}
                                aria-label="Close bio"
                                className="absolute top-5 right-5 w-9 h-9 rounded-full bg-[#F5F5F7] hover:bg-[#E5E5EA] flex items-center justify-center transition-colors cursor-pointer"
                            >
                                <X className="w-4 h-4" />
                            </button>

                            <div className="flex items-center gap-4 mb-6 pr-10">
                                <div className="w-16 h-16 rounded-full overflow-hidden bg-[#181715] shrink-0 flex items-center justify-center">
                                    {Boolean(selectedLeader.image) && !failedImages[selectedLeader.id] ? (
                                        <img
                                            src={selectedLeader.image}
                                            alt={selectedLeader.name}
                                            className="w-full h-full object-cover"
                                        />
                                    ) : (
                                        <span className="text-[18px] font-semibold text-white">
                                            {selectedLeader.initials}
                                        </span>
                                    )}
                                </div>
                                <div>
                                    <h3 className="text-[22px] font-semibold tracking-tight">{selectedLeader.name}</h3>
                                    <p className="text-[14px] text-[#666666]">{selectedLeader.role}</p>
                                </div>
                            </div>

                            <div className="space-y-4 text-[15px] text-[#444444] leading-[1.7]">
                                {selectedLeader.bio.map((p, i) => (
                                    <p key={i}>{p}</p>
                                ))}
                            </div>

                            {selectedLeader.linkedin && (
                                <div className="mt-7 pt-5 border-t border-[#EEEEEE]">
                                    <a
                                        href={selectedLeader.linkedin}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 text-[14px] font-medium text-[#0A66C2] hover:underline"
                                    >
                                        <LinkedInIcon />
                                        <span>Connect on LinkedIn</span>
                                    </a>
                                </div>
                            )}
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            <Footer />
        </div>
    );
}
