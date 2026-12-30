import { lazy, Suspense, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '@/lib/auth';
import SEO from '@/components/SEO';
import { useLiveEdit } from '@/contexts/LiveEditContext';
import PWHeroSlider from '@/components/home/PWHeroSlider';
import PWNavbar from '@/components/home/PWNavbar';
import HomeSections from '@/components/home/HomeSections';
import AppBar from '@/components/apple/AppBar';
import { homeIt } from '@/data/home-it';

const AnnouncementBar = lazy(() => import('@/components/AnnouncementBar'));
const Footer = lazy(() => import('@/components/Footer'));
// Admin-only
const LiveEditToolbar = lazy(() => import('@/components/cms/LiveEditToolbar'));

/** /it: the homepage (Index.tsx) in Italian. The text is in src/data/home-it.js. */
export default function IndexItaly() {
    const { i18n } = useTranslation();
    const { user, loading: authLoading, profile } = useAuth();
    const { setPageSlug, isEditMode } = useLiveEdit();

    useEffect(() => {
        i18n.changeLanguage('it');
        if (isEditMode) setPageSlug('landing-it');
    }, [i18n, isEditMode]);

    useEffect(() => {
        if (!authLoading && user && profile?.role !== 'admin' && profile?.role !== 'sub_admin') {
            window.location.href = 'https://app.italostudy.com/';
        }
    }, [user, authLoading, profile]);

    return (
        <div lang="it" className="min-h-screen font-sans selection:bg-indigo-100 selection:text-indigo-900 overflow-x-hidden relative bg-white">
            <SEO
                title={homeIt.seo.title}
                description={homeIt.seo.description}
                keywords="simulazione imat, prove imat, cent-s test, simulazione cent-s, punteggio minimo imat, tolc 2027, test ingresso medicina in inglese"
                locale="it_IT"
                canonicalUrl="https://italostudy.com/it"
                schema={null}
            />

            <Suspense fallback={null}>
                <AnnouncementBar />
            </Suspense>

            <PWNavbar />

            <div className="bg-[#f6f4fa] w-full">
                <PWHeroSlider />
            </div>

            <HomeSections text={homeIt as any} lang="it" />

            <Suspense fallback={null}>
                <Footer />
            </Suspense>
            <div className="ap-bar-space" />
            <AppBar lang="it" />

            {isEditMode && (
                <Suspense fallback={null}>
                    <LiveEditToolbar />
                </Suspense>
            )}
        </div>
    );
}
