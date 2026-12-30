import { lazy, Suspense, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '@/lib/auth';
import SEO from '@/components/SEO';
import { useLiveEdit } from '@/contexts/LiveEditContext';
import { usePageContent } from '@/hooks/usePageContent';
import PWHeroSlider from '@/components/home/PWHeroSlider';
import PWNavbar from '@/components/home/PWNavbar';
import HomeSections from '@/components/home/HomeSections';
import AppBar from '@/components/apple/AppBar';
import { homeTr } from '@/data/home-tr';

const AnnouncementBar = lazy(() => import('@/components/AnnouncementBar'));
const Footer = lazy(() => import('@/components/Footer'));
// Admin-only
const LiveEditToolbar = lazy(() => import('@/components/cms/LiveEditToolbar'));

/** /tr: the homepage (Index.tsx) in Turkish. The text is in src/data/home-tr.js. */
export default function IndexTurkey() {
    const { i18n } = useTranslation();
    const { user, loading: authLoading, profile } = useAuth();
    const { setPageSlug, isEditMode } = useLiveEdit();
    const { getField } = usePageContent(isEditMode ? 'landing-tr' : '');

    useEffect(() => {
        i18n.changeLanguage('tr');
        if (isEditMode) setPageSlug('landing-tr');
    }, [i18n, isEditMode]);

    useEffect(() => {
        if (!authLoading && user && profile?.role !== 'admin' && profile?.role !== 'sub_admin') {
            window.location.href = 'https://app.italostudy.com/';
        }
    }, [user, authLoading, profile]);

    return (
        <div lang="tr" className="min-h-screen font-sans selection:bg-indigo-100 selection:text-indigo-900 overflow-x-hidden relative bg-white">
            <SEO
                title={getField('tr_seo_title', homeTr.seo.title)}
                description={getField('tr_seo_description', homeTr.seo.description)}
                keywords="cents sınavı, cent-s sınavı, cents sınavı soruları pdf, cents deneme sınavı, imat sınavı, imat puan hesaplama, italya'da tıp okumak"
                locale="tr_TR"
                canonicalUrl="https://italostudy.com/tr"
                schema={null}
            />

            <Suspense fallback={null}>
                <AnnouncementBar />
            </Suspense>

            <PWNavbar />

            <div className="bg-[#f6f4fa] w-full">
                <PWHeroSlider />
            </div>

            <HomeSections text={homeTr as any} lang="tr" />

            <Suspense fallback={null}>
                <Footer />
            </Suspense>
            <div className="ap-bar-space" />
            <AppBar lang="tr" />

            {isEditMode && (
                <Suspense fallback={null}>
                    <LiveEditToolbar />
                </Suspense>
            )}
        </div>
    );
}
