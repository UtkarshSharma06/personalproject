import { useState, useCallback, useEffect } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { LocalizedLink as Link } from '@/components/LocalizedLink';
import { useTranslation } from 'react-i18next';
import { supabase } from '@/integrations/supabase/client';

const bocconiSlide = {
    id: 8,
    title: "Bocconi test prep now live on ItaloStudy: practice questions, chapter notes and full mock tests",
    imageMobile: "/mobile-bocconi-live.webp",
    imageDesktop: "/desktop-bocconi-live.webp",
    link: "https://app.italostudy.com/auth?mode=signup&utm_source=website&utm_medium=slider&utm_campaign=bocconi-live"
};

/** True once Bocconi is set to "Is Live" in the admin panel (Exam Model) and its slide has loaded */
function useBocconiLive() {
    const [live, setLive] = useState(false);
    useEffect(() => {
        let active = true;
        (async () => {
            const { data } = await (supabase as any).from('exams').select('is_live').eq('slug', 'Bocconi-prep').maybeSingle();
            if (!active || !data?.is_live) return;
            const img = new Image();
            img.onload = () => { if (active) setLive(true); };
            img.src = window.matchMedia('(max-width: 767px)').matches ? bocconiSlide.imageMobile : bocconiSlide.imageDesktop;
        })().catch(() => { /* the other slides stay */ });
        return () => { active = false; };
    }, []);
    return live;
}

export default function PWHeroSlider() {
    const { t } = useTranslation();
    const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: 'center' });
    const [selectedIndex, setSelectedIndex] = useState(0);
    const bocconiLive = useBocconiLive();

    // The first slide here is also in index.html (preload) and api/static-seo-router.js (slideHtml)
    const banners = [
        ...(bocconiLive ? [bocconiSlide] : []),
        {
            id: 1,
            title: "ItaloStudy × Doubtster - Every Doubt Answered Right Where You Study",
            imageMobile: "/italostudy-doubtster-slider-mobile.webp",
            imageDesktop: "/italostudy-doubtster-slider-desktop.webp",
            link: "https://doubtster.com/"
        },
        {
            id: 2,
            title: "IMAT Cut-offs Analysis - Milan 74.9, Cagliari 65.1",
            imageMobile: "/mobile-1-cutoffs.webp",
            imageDesktop: "/desktop-1-cutoffs.webp",
            link: "https://italostudy.com/blog/imat-2027-cut-off-scores-expected-final-by-university"
        },
        {
            id: 3,
            title: "TIL-I Prep Now Live - Politecnico di Torino",
            imageMobile: "/mobile-2-til-i.webp",
            imageDesktop: "/desktop-2-til-i.webp",
            link: "/til-i-exam-guide-2027"
        },
        {
            id: 4,
            title: "CEnT-S 2027 Reasoning on Texts & Data Course",
            imageMobile: "/mobile-3-rtd-course.webp",
            imageDesktop: "/desktop-3-rtd-course.webp",
            link: "https://italostudy.com/courses/cent-s-2027-video-course"
        },
        {
            id: 5,
            title: "CEnT-S 2027 Preparation - All in One Place",
            imageMobile: "/mobile-4-cent-s-prep.webp",
            imageDesktop: "/desktop-4-cent-s-prep.webp",
            link: "https://app.italostudy.com/auth"
        },
        {
            id: 6,
            title: "Reasoning on Texts & Data Full Course - Save €5",
            imageMobile: "/mobile-5-rtd-price.webp",
            imageDesktop: "/desktop-5-rtd-price.webp",
            link: "https://italostudy.com/courses/cent-s-2027-video-course"
        },
        {
            id: 7,
            title: "Study in Italy - Costs & Scholarships from €156",
            imageMobile: "/mobile-6-costs.webp",
            imageDesktop: "/desktop-6-costs.webp",
            link: "https://italostudy.com/blog/italy-vs-eastern-europe-medicine-cost-comparison"
        }
    ];

    const scrollPrev = useCallback(() => {
        if (emblaApi) emblaApi.scrollPrev();
    }, [emblaApi]);

    const scrollNext = useCallback(() => {
        if (emblaApi) emblaApi.scrollNext();
    }, [emblaApi]);

    const onSelect = useCallback(() => {
        if (!emblaApi) return;
        setSelectedIndex(emblaApi.selectedScrollSnap());
    }, [emblaApi, setSelectedIndex]);

    useEffect(() => {
        if (!emblaApi) return;
        onSelect();
        emblaApi.on('select', onSelect);
        
        // Auto-scroll
        const intervalId = setInterval(() => {
            emblaApi.scrollNext();
        }, 5000);
        
        return () => {
            emblaApi.off('select', onSelect);
            clearInterval(intervalId);
        };
    }, [emblaApi, onSelect]);

    return (
        <div className="relative w-full mx-auto bg-[#f6f4fa] pt-[80px] md:pt-[80px] pb-0">
            {/* The carousel container */}
            <div className="overflow-hidden w-full relative group" ref={emblaRef}>
                <div className="flex touch-pan-y">
                    {banners.map((banner, index) => {
                        const isAnchor = banner.link.startsWith('#');
                        const isExternal = banner.link.startsWith('http') && !banner.link.includes('italostudy.com');
                        const routerPath = banner.link.replace(/^https?:\/\/(www\.)?italostudy\.com/, '');
                        const content = (
                            <div className="w-full bg-slate-100 flex items-center justify-center cursor-pointer select-none">
                                <picture className="w-full">
                                    <source
                                        media="(max-width: 767px)"
                                        srcSet={banner.imageMobile}
                                        width={banner.id === 1 ? 900 : 1080}
                                        height={banner.id === 1 ? 399 : 479}
                                    />
                                    <img 
                                        src={banner.imageDesktop} 
                                        width={banner.id === 1 ? 1920 : 2560}
                                        height={banner.id === 1 ? 362 : 483}
                                        className="w-full h-auto object-contain block transition-transform duration-300 group-hover:scale-[1.002]"
                                        fetchPriority={index === 0 ? "high" : "auto"}
                                        loading={index === 0 ? "eager" : "lazy"}
                                        decoding={index === 0 ? "sync" : "async"}
                                        alt={banner.title} 
                                    />
                                </picture>
                            </div>
                        );

                        return (
                            <div key={banner.id} className="flex-[0_0_100%] min-w-0 relative">
                                {isAnchor ? (
                                    <a 
                                        href={banner.link} 
                                        className="block w-full cursor-pointer"
                                        onClick={(e) => {
                                            e.preventDefault();
                                            const targetId = banner.link.substring(1);
                                            const el = document.getElementById(targetId);
                                            if (el) {
                                                el.scrollIntoView({ behavior: 'smooth' });
                                            }
                                        }}
                                    >
                                        {content}
                                    </a>
                                ) : isExternal ? (
                                    <a 
                                        href={banner.link} 
                                        className="block w-full cursor-pointer"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        {content}
                                    </a>
                                ) : (
                                    <Link to={routerPath} className="block w-full cursor-pointer">
                                        {content}
                                    </Link>
                                )}
                            </div>
                        );
                    })}
                </div>

                {/* Navigation Buttons (visible on hover or on desktop) */}
                <button 
                    onClick={scrollPrev}
                    aria-label="Previous slide"
                    className="absolute left-4 md:left-6 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/20 hover:bg-white/30 backdrop-blur-md border border-white/40 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all shadow-[0_4px_20px_rgba(0,0,0,0.1)] z-30"
                >
                    <ChevronLeft className="w-8 h-8 drop-shadow-sm" />
                </button>
                <button 
                    onClick={scrollNext}
                    aria-label="Next slide"
                    className="absolute right-4 md:right-6 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/20 hover:bg-white/30 backdrop-blur-md border border-white/40 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all shadow-[0_4px_20px_rgba(0,0,0,0.1)] z-30"
                >
                    <ChevronRight className="w-8 h-8 drop-shadow-sm" />
                </button>
            </div>

            {/* Dots underneath the slider */}
            <div className="flex justify-center items-center gap-2.5 mt-4 pb-2">
                {banners.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => emblaApi?.scrollTo(index)}
                        className={cn(
                            "w-2 h-2 rounded-full transition-all duration-300",
                            index === selectedIndex ? "bg-[#333333] scale-125" : "bg-slate-300 hover:bg-slate-400"
                        )}
                        aria-label={`Go to slide ${index + 1}`}
                    />
                ))}
            </div>
        </div>
    );
}
