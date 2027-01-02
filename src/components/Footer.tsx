import { LocalizedLink as Link } from '@/components/LocalizedLink';
import { motion } from 'framer-motion';
import { Instagram, MessageCircle, Linkedin } from 'lucide-react';
import { imatLinks, centsLinks, bocconiLinks, studyItalyLinks } from '@/lib/nav-links';
import { useLocation } from 'react-router-dom';
import StoreBadges from '@/components/apple/StoreBadges';
import { languageOf, nav, versions, word } from '@/data/nav';

export default function Footer() {
    const { pathname } = useLocation();
    const lang = languageOf(pathname) as 'it' | 'tr' | undefined;
    const w = (text: string): string => word(lang, text);
    const own = lang ? nav[lang].links : { imat: imatLinks, cents: centsLinks, italy: studyItalyLinks };
    const at = versions(pathname.replace(/(.)\/$/, '$1'));
    const otherLanguages = [['en', 'English', at.en], ['it', 'Italiano', at.it], ['tr', 'Türkçe', at.tr]].filter(([l]) => l !== (lang || 'en'));

    const footerColumns = [
        {
            title: w('Company'),
            links: [
                { label: w('About Us'), path: '/about' },
                { label: w('Blog & News'), path: '/blog' },
                { label: w('ItaloStudy Store'), path: 'https://store.italostudy.com' },
                { label: w('Pricing Plans'), path: '/pricing' },
                { label: w('Contact Us'), path: '/contact' },
                { label: w('Status'), path: '/status' }
            ]
        },
        {
            title: w('CENT-S 2027'),
            links: own.cents.slice(0, 6)
        },
        {
            title: 'IMAT 2027',
            links: own.imat.slice(0, 6)
        },
        // The Italian and Turkish sites have no Bocconi pages yet
        ...(lang ? [] : [{ title: 'Bocconi 2027', links: bocconiLinks.slice(0, 6) }]),
        {
            title: w('Study in Italy'),
            links: own.italy.slice(0, lang ? 6 : 8)
        }
    ];

    return (
        <footer className="py-12 bg-[#fcfcfc] border-t border-[#eaeaea] relative z-10 overflow-hidden text-left">
            <div className="container mx-auto px-6">
                <div className={`grid grid-cols-2 md:grid-cols-3 ${lang ? 'lg:grid-cols-5' : 'lg:grid-cols-6'} gap-10 mb-12`}>
                    {/* Brand Column */}
                    <div className="col-span-2 md:col-span-3 lg:col-span-1 flex flex-col items-start gap-5 shrink-0">
                        <Link to={lang ? `/${lang}` : '/'} className="notranslate block shrink-0" translate="no">
                            <img
                                src="/logo.webp"
                                alt="Italostudy Logo"
                                className="h-8 w-auto object-contain notranslate"
                                translate="no"
                                width="140"
                                height="35"
                                loading="lazy"
                            />
                        </Link>
                        <p className="text-[13px] text-[#555555] max-w-xs leading-relaxed">
                            {w('Empowering students for Italian entrance exams with expert-led preparation and strategic guidance for success.')}
                        </p>
                        <div className="flex gap-3">
                            <motion.a
                                whileHover={{ scale: 1.05, y: -2 }}
                                whileTap={{ scale: 0.95 }}
                                href="https://www.instagram.com/italostudycom"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={w('Follow ItaloStudy on Instagram')}
                                className="w-10 h-10 rounded-[4px] bg-white flex items-center justify-center text-[#555555] hover:text-[#5a4bda] transition-all border border-[#eaeaea] shadow-sm hover:border-[#5a4bda]/30"
                            >
                                <Instagram className="w-5 h-5" />
                            </motion.a>
                            <motion.a
                                whileHover={{ scale: 1.05, y: -2 }}
                                whileTap={{ scale: 0.95 }}
                                href="https://chat.whatsapp.com/JZxQCS4A4ZO8k7bOEMYtTz"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={w('Join the ItaloStudy WhatsApp Community')}
                                className="w-10 h-10 rounded-[4px] bg-white flex items-center justify-center text-[#555555] hover:text-[#25D366] transition-all border border-[#eaeaea] shadow-sm hover:border-[#25D366]/30"
                            >
                                <MessageCircle className="w-5 h-5" />
                            </motion.a>
                            <motion.a
                                whileHover={{ scale: 1.05, y: -2 }}
                                whileTap={{ scale: 0.95 }}
                                href="https://www.linkedin.com/company/italostudy"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={w('Follow ItaloStudy on LinkedIn')}
                                className="w-10 h-10 rounded-[4px] bg-white flex items-center justify-center text-[#555555] hover:text-[#0077b5] transition-all border border-[#eaeaea] shadow-sm hover:border-[#0077b5]/30"
                            >
                                <Linkedin className="w-5 h-5" />
                            </motion.a>
                        </div>
                        <StoreBadges size="sm" lang={lang} />
                    </div>

                    {/* Navigation Columns */}
                    {footerColumns.map((column) => (
                        <div key={column.title} className="flex flex-col gap-4">
                            <h4 className="text-[14px] font-bold text-[#333333] mb-2">
                                {column.title}
                            </h4>
                            <ul className="flex flex-col gap-2.5">
                                {column.links.map((link, idx) => (
                                    <li key={idx}>
                                        {link.path ? (
                                            (() => {
                                                const staticPaths = [
                                                    '/it/imat', '/it/simulazione-imat', '/it/medicina-in-inglese', '/it/cent-s', '/it/simulazione-cent-s',
                                                    '/tr/imat', '/tr/italyada-tip-okumak', '/tr/cents-sinavi-sorulari', '/tr/cents-deneme-sinavi', '/tr/cents-sinav-tarihleri',
                                                    '/resources', '/cent-s-exam-preparation-book-pdf', '/status', '/roadmap', '/updates', 
                                                    '/method', '/imat', '/cent-s', '/bocconi', '/exams', '/blog', 
                                                    '/cent-s-mock', '/imat-mock', '/it', '/tr'
                                                ];
                                                const isStatic = staticPaths.includes(link.path.split('?')[0]);
                                                const isExternal = link.path.startsWith('http');

                                                return (isExternal || isStatic) ? (
                                                    <a
                                                        href={link.path}
                                                        target={isExternal ? "_blank" : undefined}
                                                        rel={isExternal ? "noopener noreferrer" : undefined}
                                                        className="text-[13px] text-[#555555] hover:text-[#5a4bda] transition-colors"
                                                    >
                                                        {link.label}
                                                    </a>
                                                ) : (
                                                    <Link
                                                        to={link.path}
                                                        className="text-[13px] text-[#555555] hover:text-[#5a4bda] transition-colors"
                                                    >
                                                        {link.label}
                                                    </Link>
                                                );
                                            })()
                                        ) : (
                                            <button
                                                onClick={link.action}
                                                className="text-[13px] text-[#555555] hover:text-[#5a4bda] transition-colors text-left"
                                            >
                                                {link.label}
                                            </button>
                                        )}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                <div className="pt-8 border-t border-[#eaeaea] flex flex-col lg:flex-row justify-between items-center gap-8">
                    <div className="flex flex-col items-center lg:items-start gap-1">
                        <p className="text-[13px] text-[#6b6b6b] font-medium">
                            © {new Date().getFullYear()}{w(' ITALOSTUDY PRIVATE LIMITED. ALL RIGHTS RESERVED.')}
                        </p>
                        <p className="text-[11px] text-[#707070]">
                            {w('ItaloStudy is owned and operated by ITALOSTUDY PRIVATE LIMITED.')}
                        </p>
                        <div className="flex flex-wrap justify-center lg:justify-start gap-6 mt-2">
                            <Link to="/privacy" className="text-[13px] text-[#6b6b6b] hover:text-[#5a4bda] transition-colors">{w('Privacy')}</Link>
                            <Link to="/terms" className="text-[13px] text-[#6b6b6b] hover:text-[#5a4bda] transition-colors">{w('Terms')}</Link>
                            <Link to="/refund" className="text-[13px] text-[#6b6b6b] hover:text-[#5a4bda] transition-colors">{w('Refunds')}</Link>
                            {otherLanguages.map(([l, name, path]) => (
                                <a key={l} href={path} className="text-[13px] text-[#6b6b6b] hover:text-[#5a4bda] transition-colors">{name}</a>
                            ))}
                        </div>
                    </div>

                    {/* Payment Methods */}
                    <div className="flex flex-wrap justify-center items-center gap-4 md:gap-6">
                        {['visa', 'mastercard', 'amex', 'paypal', 'applepay', 'googlepay', 'ideal', 'pix', 'upi', 'cashapp'].map(logo => (
                            <img 
                                key={logo}
                                src={`/payments/${logo}.webp`} 
                                loading="lazy"
                                alt={logo} 
                                className="h-4 md:h-5 w-auto object-contain transition-transform hover:scale-110 opacity-90"
                            />
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
}
