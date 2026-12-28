import React from 'react';
import { LocalizedLink as Link } from '@/components/LocalizedLink';
import { Card } from '@/components/ui/card';
import { Grid, ChevronRight, Star, Globe } from 'lucide-react';

interface KnowledgeHubSidebarProps {
    examType: 'imat' | 'cents' | 'study-italy' | 'tolc';
}

import { imatLinks, centsLinks, studyItalyLinks, tolcLinks } from '@/lib/nav-links';


const KnowledgeHubSidebar: React.FC<KnowledgeHubSidebarProps> = ({ examType }) => {
    let links = imatLinks;
    let title = "IMAT Knowledge Hub";
    const checked = "Checked against CISIA, the Italian ministry of university (MUR) and Universitaly in December 2026.";

    if (examType === 'cents') {
        links = centsLinks;
        title = "CEnT-S Knowledge Hub";
    } else if (examType === 'study-italy') {
        links = studyItalyLinks;
        title = "Study Italy Hub";
    } else if (examType === 'tolc') {
        links = tolcLinks;
        title = "TOLC Knowledge Hub";
    }

    const isStaticPath = (path: string) => {
        return ['/method', '/exams', '/imat', '/cent-s', '/contact', '/tolc'].includes(path) || 
               path.startsWith('/cent-s-') || 
               path.startsWith('/cents-') || 
               path.startsWith('/best-books-for-cent-s-') ||
               path.startsWith('/imat-') ||
               path.startsWith('/tolc-') ||
               path.startsWith('/til-i-') ||
               path.startsWith('/study-in-italy') ||
               path.startsWith('/study-medicine-') ||
               path.startsWith('/universitaly-');
    };

    const getCrossClusterLinks = () => {
        if (examType === 'imat') {
            return [
                { path: '/universitaly-pre-enrollment-guide', label: 'Universitaly Pre-Enrollment Guide' },
                { path: '/study-in-italy/tuition-fees-2027', label: 'Tuition Fees & DSU Scholarships' },
                { path: '/imat-vs-neet', label: 'IMAT vs NEET Comparison Guide' },
                { path: '/study-in-italy/universities-2027', label: 'Universities in Italy' },
                { path: '/cent-s', label: 'CEnT-S Exam Guide' },
            ];
        }
        if (examType === 'cents') {
            return [
                { path: '/universitaly-pre-enrollment-guide', label: 'Universitaly Pre-Enrollment Guide' },
                { path: '/study-in-italy/tuition-fees-2027', label: 'Tuition Fees & DSU Scholarships' },
                { path: '/cent-s-exam-fees', label: 'CEnT-S Exam Fee (€55)' },
                { path: '/study-in-italy-guide-2027', label: 'Study in Italy Guide' },
                { path: '/imat-vs-cents-2027', label: 'IMAT vs CEnT-S Comparison' },
            ];
        }
        if (examType === 'tolc') {
            return [
                { path: '/universitaly-pre-enrollment-guide', label: 'Universitaly Pre-Enrollment Guide' },
                { path: '/study-in-italy/without-ielts', label: 'Study in Italy Without IELTS' },
                { path: '/til-i-exam-guide-2027', label: 'Politecnico di Torino 2027' },
                { path: '/tolc-med-vs-imat', label: 'What Replaced TOLC-MED' },
                { path: '/cent-s', label: 'CEnT-S Exam Guide' },
            ];
        }
        return [
            { path: '/imat', label: 'IMAT Medicine Entrance Guide' },
            { path: '/cent-s', label: 'CEnT-S Entrance Guide' },
            { path: '/tolc-exam-ultimate-guide-2027', label: 'TOLC Engineering & Economics' },
            { path: '/universitaly-pre-enrollment-guide', label: 'Universitaly Pre-Enrollment 2027' },
            { path: '/study-in-italy/tuition-fees-2027', label: 'Tuition Fees & DSU Scholarships' },
        ];
    };

    const renderLink = (path: string, label: React.ReactNode, className: string, key?: any) => {
        const isStatic = isStaticPath(path);
        if (isStatic) {
            return (
                <a key={key} href={path} className={className}>
                    {label}
                </a>
            );
        }
        return (
            <Link key={key} to={path} className={className}>
                {label}
            </Link>
        );
    };

    return (
        <div className="space-y-6">
            {/* Main Knowledge Hub Links */}
            <Card className="p-6 border border-slate-200/80 bg-white shadow-sm rounded-3xl">
                <h4 className="text-sm font-black mb-4 flex items-center gap-2 uppercase tracking-widest text-slate-900">
                    <Grid className="text-indigo-600" size={16} />
                    {title}
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {links.map((link, i) => (
                        renderLink(
                            link.path,
                            <span className="truncate">{link.label}</span>,
                            "flex items-center px-2 py-1.5 rounded-lg hover:bg-indigo-50 group font-bold text-slate-500 hover:text-indigo-600 transition-all text-[8px] uppercase tracking-tighter border border-transparent hover:border-indigo-100",
                            i
                        )
                    ))}
                </div>
            </Card>

            {/* Cross-Cluster Authority Links */}
            <Card className="p-6 border border-slate-200/80 shadow-sm bg-white rounded-3xl">
                <h4 className="text-sm font-bold text-slate-900 mb-3 flex items-center gap-2 uppercase tracking-wider">
                    <Globe className="text-indigo-600" size={16} />
                    Admissions & Visa Guides
                </h4>
                <div className="space-y-1">
                    {getCrossClusterLinks().map((link, i) => (
                        renderLink(
                            link.path,
                            <span className="flex items-center justify-between w-full py-1.5 px-2 rounded-xl hover:bg-indigo-50/50 text-slate-600 hover:text-indigo-600 text-xs font-medium transition-colors group">
                                <span className="truncate">{link.label}</span>
                                <ChevronRight size={13} className="text-slate-400 group-hover:text-indigo-600 group-hover:translate-x-0.5 transition-all shrink-0 ml-1" />
                            </span>,
                            "block",
                            i
                        )
                    ))}
                </div>
            </Card>

            {/* Free Mock Test Card */}
            <Card className="p-6 border-indigo-600 border-2 bg-indigo-50/50 rounded-3xl relative overflow-hidden group">
                <div className="relative z-10">
                    <h4 className="text-base font-black text-indigo-900 mb-2">Ready to see your real score?</h4>
                    <p className="text-[11px] text-indigo-700/80 font-medium leading-relaxed mb-4">
                        {examType === 'tolc' ? 'Where to practise for the TOLC for free, with the real timers.' : 'Free full-length 2027 mock exam. Find your weak spots before test day.'}
                    </p>
                    {renderLink(
                        examType === 'cents' ? '/cent-s-mock' : examType === 'tolc' ? '/tolc-mock-test-free-2027' : '/imat-mock',
                        <>
                            <span>{examType === 'tolc' ? 'Free TOLC Practice' : 'Take Free Mock Test'}</span>
                            <ChevronRight size={14} />
                        </>,
                        "flex items-center justify-between w-full bg-indigo-600 text-white p-3 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-slate-900 transition-colors"
                    )}
                </div>
            </Card>

            {/* Expert Picks / Books */}
            <Card className="p-6 border-slate-100 shadow-sm bg-white rounded-3xl">
                <h4 className="text-sm font-black text-slate-900 mb-2">Books</h4>
                <p className="text-[11px] text-slate-500 font-medium leading-relaxed mb-4">
                    What to buy for 2027, and what you can get for free.
                </p>
                {renderLink(
                    examType === 'cents' ? '/best-books-for-cent-s-2027' : examType === 'tolc' ? '/tolc-best-books-2027' : '/imat-preparation-books',
                    <>
                        <span className="border-b-2 border-indigo-600 pb-0.5">View Recommended Books</span>
                    </>,
                    "inline-flex font-bold text-indigo-600 hover:text-slate-900 transition-colors text-[10px] uppercase tracking-widest"
                )}
            </Card>

            {/* Authority Badge */}
            <div className="p-6 rounded-3xl bg-indigo-50 border border-indigo-100 text-center">
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center mx-auto mb-3 shadow-sm border border-indigo-100">
                    <Star className="text-indigo-600" fill="currentColor" size={20} />
                </div>
                <div className="font-black text-indigo-900 text-xs mb-1 uppercase tracking-widest">Official sources</div>
                <p className="text-indigo-700/70 text-[10px] font-medium leading-relaxed">
                    {checked}
                </p>
            </div>
        </div>
    );
};

export default KnowledgeHubSidebar;
