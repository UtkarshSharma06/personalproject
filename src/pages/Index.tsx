import { lazy, Suspense, useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '@/lib/auth';
import SEO from '@/components/SEO';
import { getCountryCode } from '@/utils/countryDetection';
import { useLiveEdit } from '@/contexts/LiveEditContext';
import { usePageContent } from '@/hooks/usePageContent';
import PWHeroSlider from '@/components/home/PWHeroSlider';
import PWNavbar from '@/components/home/PWNavbar';
import HomeSections from '@/components/home/HomeSections';
import AppBar from '@/components/apple/AppBar';
import { homeSeo } from '@/data/home';

const AnnouncementBar = lazy(() => import('@/components/AnnouncementBar'));
const Footer = lazy(() => import('@/components/Footer'));
// Admin-only — only loaded for admins in edit mode
const LiveEditToolbar = lazy(() => import('@/components/cms/LiveEditToolbar'));

// Regional homepages
const IndexTurkey = lazy(() => import('./IndexTurkey'));
const IndexItaly = lazy(() => import('./IndexItaly'));

export default function Index() {
    const navigate = useNavigate();
    const { pathname } = window.location;
    const { t, i18n } = useTranslation();
    const { user, loading: authLoading, profile } = useAuth();
    const [searchParams] = useSearchParams();
    const countryOverride = searchParams.get('country')?.toUpperCase();
    const [countryCode, setCountryCode] = useState<string | null>(null);

    // 1. Language/Path sync
    useEffect(() => {
        if (pathname === '/it' && i18n.language !== 'it') {
            i18n.changeLanguage('it');
        } else if (pathname === '/tr' && i18n.language !== 'tr') {
            i18n.changeLanguage('tr');
        }
    }, [pathname, i18n]);

    useEffect(() => {
        const override = searchParams.get('country');
        if (override) {
            setCountryCode(override.toUpperCase());
            return;
        }

        getCountryCode()
            .then(code => {
                setCountryCode(code);
                // Auto-redirect if on root and in specific regions
                if (pathname === '/') {
                    // Check if user has explicitly chosen a language in this session to prevent infinite loop trap
                    const langPref = localStorage.getItem('italo_lang_preference');
                    if (langPref) return;

                    // NEVER redirect search engine crawlers away from the canonical root homepage!
                    const isCrawler = typeof navigator !== 'undefined' && /bot|googlebot|bingbot|crawler|spider|slurp/i.test(navigator.userAgent);
                    if (isCrawler) return;

                    if (code === 'TR') {
                        i18n.changeLanguage('tr');
                        navigate('/tr', { replace: true });
                    } else if (code === 'IT' || code === 'CH' || code === 'SM' || code === 'VA') {
                        i18n.changeLanguage('it');
                        navigate('/it', { replace: true });
                    }
                }
            })
            .catch(() => setCountryCode('XX'));
    }, [searchParams, pathname, navigate, i18n]);

    // Fast-path redirect: check localStorage session cache to avoid waiting for Supabase round-trip
    useEffect(() => {
        try {
            const cachedProfile = localStorage.getItem('italostudy_auth_profile_v1');
            if (cachedProfile) {
                const parsed = JSON.parse(cachedProfile);
                if (parsed && parsed.role !== 'admin' && parsed.role !== 'sub_admin') {
                    window.location.href = 'https://app.italostudy.com/';
                    return;
                }
            }
        } catch { /* silent fail */ }
    }, []);

    // Secondary auth redirect (once Supabase confirms the session)
    useEffect(() => {
        if (!authLoading && user && profile?.role !== 'admin' && profile?.role !== 'sub_admin') {
            window.location.href = 'https://app.italostudy.com/';
        }
    }, [user, authLoading, profile]);

    const { setPageSlug, isEditMode } = useLiveEdit();
    // Only fire DB call for admins in edit mode — saves a DB round-trip for every visitor
    const { getField } = usePageContent(isEditMode ? 'landing-global' : '');

    useEffect(() => { if (isEditMode) setPageSlug('landing-global'); }, [isEditMode]);

    // Do NOT block on authLoading — render immediately with user=null (public visitor state).
    // Auth state updates silently when Supabase resolves; public pages don't need auth to render.

    const activeCountry = countryOverride || countryCode;
    
    // If user has explicitly chosen a language, their choice overrides IP detection entirely
    const userLangPref = localStorage.getItem('italo_lang_preference');
    const effectiveCountry = userLangPref ? null : activeCountry;

    // Show localized versions based on PATH first, then COUNTRY
    // Country-based redirect ensures Turkish/Italian users get localized experience → better engagement
    if (pathname === '/tr' || effectiveCountry === 'TR') {
        return (
            <Suspense fallback={null}>
                <IndexTurkey />
            </Suspense>
        );
    }

    if (pathname === '/it' || (effectiveCountry === 'IT' || effectiveCountry === 'CH' || effectiveCountry === 'SM' || effectiveCountry === 'VA')) {
        return (
            <Suspense fallback={null}>
                <IndexItaly />
            </Suspense>
        );
    }

    const currentLocale = i18n.language === 'it' ? 'it_IT' : i18n.language === 'tr' ? 'tr_TR' : 'en_US';

    return (
        <div className="min-h-screen font-sans selection:bg-indigo-100 selection:text-indigo-900 overflow-x-hidden relative bg-white">
            <SEO
                title={getField('seo_title', homeSeo.title)}
                description={getField('seo_description', homeSeo.description)}
                keywords={getField('seo_keywords', t('landing.seo.keywords', 'italostudy, IMAT preparation, CEnT-S exam guide, European admissions, global study prep'))}
                locale={currentLocale}
                schema={null}
            />
            
            {/* Global Announcement System (Banners & Popups) */}
            <Suspense fallback={null}>
                <AnnouncementBar />
            </Suspense>

            <PWNavbar />

            <div className="bg-[#f6f4fa] w-full">
                <PWHeroSlider />
            </div>

            <HomeSections />

            <Suspense fallback={null}>
                <Footer />
            </Suspense>
            <div className="ap-bar-space" />
            <AppBar />

            {/* LiveEditToolbar — only loaded for admins in edit mode */}
            {isEditMode && (
                <Suspense fallback={null}>
                    <LiveEditToolbar />
                </Suspense>
            )}
        </div>
    );
}
