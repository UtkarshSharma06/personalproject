import type { ReactNode } from 'react';
import { LocalizedLink as Link } from '@/components/LocalizedLink';

/** Pages served as plain HTML files, outside the React app: they need a full page load. */
const staticPages = new Set([
    '/imat', '/cent-s', '/imat-syllabus-2027', '/imat-past-papers', '/imat-vs-neet', '/universitaly-pre-enrollment-guide', '/cent-s-exam-fees',
    '/imat-preparation-books', '/imat-question-bank', '/imat-scoring-system', '/tolc-med-vs-imat',
    '/imat-from-india', '/study-medicine-italy-from-pakistan', '/cent-s-for-turkish-students',
    '/study-medicine-italy-from-bangladesh', '/imat-score-calculator', '/imat-cutoff-estimator',
    '/imat-free-practice-test', '/cent-s-free-practice-test', '/resources', '/cent-s-mock', '/imat-mock',
    '/cent-s-exam-preparation-book-pdf-free-download', '/doubtster-ai-video-explanations',
    '/bocconi', '/bocconi-mock-test', '/bocconi-test-sample-questions-pdf', '/bocconi-test-math-syllabus', '/bocconi-sat-score', '/bocconi-acceptance-rate',
    '/learn-italian', '/ita-l2-test', '/italian-worksheets-pdf',
    '/it/imat', '/it/simulazione-imat', '/it/medicina-in-inglese', '/it/cent-s', '/it/simulazione-cent-s',
    '/tr/imat', '/tr/italyada-tip-okumak', '/tr/cents-sinavi-sorulari',
    '/tr/cents-deneme-sinavi', '/tr/cents-sinav-tarihleri'
]);

export function A({ to, className, children }: { to: string; className?: string; children: ReactNode }) {
    if (to.startsWith('http')) {
        return <a href={to} className={className} target="_blank" rel="noopener noreferrer">{children}</a>;
    }
    if (staticPages.has(to.split('#')[0]) || to.startsWith('/pdf/')) return <a href={to} className={className}>{children}</a>;
    return <Link to={to} className={className}>{children}</Link>;
}

export function More({ to, children }: { to: string; children: ReactNode }) {
    return (
        <A to={to} className="ap-more">
            {children}
            <svg width="9" height="14" viewBox="0 0 9 14" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="m1.5 1.5 5.5 5.5-5.5 5.5" /></svg>
        </A>
    );
}

export function Img({ src, alt, w, h, className, eager }: { src: string; alt: string; w: number; h: number; className?: string; eager?: boolean }) {
    return <img src={src.startsWith('http') ? src : `/home/${src}.webp`} alt={alt} width={w} height={h} className={className} loading={eager ? 'eager' : 'lazy'} decoding="async" />;
}

export function Phone({ src, alt, className = '', split, eager }: { src: string; alt: string; className?: string; split?: string; eager?: boolean }) {
    return (
        <div className={`ap-phone ${className}`}>
            <div>
                <Img src={src} alt={alt} w={780} h={1690} eager={eager} />
                {split && <Img src={split} alt="" w={780} h={1690} className="ap-split" />}
            </div>
        </div>
    );
}

const star = 'M17.227 16.67l2.19 6.742-7.413-5.388 5.223-1.354zM24 9.31h-9.165L12.005.589l-2.84 8.723L0 9.3l7.422 5.397-2.84 8.714 7.422-5.388 4.583-3.326L24 9.311z';
export function Stars({ label = '4.5 out of 5 stars' }: { label?: string }) {
    return (
        <span className="ap-stars" role="img" aria-label={label}>
            {[0, 1, 2, 3, 4].map((i) => (
                <i key={i}><svg viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path d={star} /></svg></i>
            ))}
        </span>
    );
}
