import { turkishGuides } from '@/data/nav-tr';

/** A row of links to the Turkish pages. `first` puts one page at the front. */
export default function TurkishLinks({ first, className = '' }: { first?: string; className?: string }) {
    const links = [...turkishGuides].sort((a, b) => Number(b.href === first) - Number(a.href === first));
    return (
        <p lang="tr" className={`text-sm font-medium text-slate-500 leading-relaxed ${className}`}>
            Türkçe:{' '}
            {links.map(({ href, label }, i) => (
                <span key={href}>
                    {i > 0 && ' · '}
                    <a href={href} hrefLang="tr" className="text-indigo-600 underline underline-offset-2 hover:text-indigo-800">{label}</a>
                </span>
            ))}
        </p>
    );
}
