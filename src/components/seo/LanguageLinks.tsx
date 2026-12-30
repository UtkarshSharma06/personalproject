import { nav } from '@/data/nav';

const names = { it: 'In italiano', tr: 'Türkçe' };

/** Rows of links to the Italian and Turkish pages. `it` and `tr` say which page comes first. */
export default function LanguageLinks({ it, tr, className = '' }: { it?: string; tr?: string; className?: string }) {
    const rows = ([['it', it], ['tr', tr]] as const).filter(([, first]) => first);
    return (
        <div className={`space-y-1 text-sm font-medium text-slate-500 leading-relaxed ${className}`}>
            {rows.map(([lang, first]) => (
                <p key={lang} lang={lang}>
                    {names[lang]}:{' '}
                    {[...nav[lang].guides].sort((a, b) => Number(b.href === first) - Number(a.href === first)).map(({ href, label }, i) => (
                        <span key={href}>
                            {i > 0 && ' · '}
                            <a href={href} hrefLang={lang} className="text-indigo-600 underline underline-offset-2 hover:text-indigo-800">{label}</a>
                        </span>
                    ))}
                </p>
            ))}
        </div>
    );
}
