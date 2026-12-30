import { LocalizedLink as Link } from '@/components/LocalizedLink';
import './apple.css';

const GooglePlay = () => (
    <svg viewBox="0 0 28 31" aria-hidden="true">
        <path d="M1 1.2v28.6c0 .3.1.5.3.7L15.8 15.5 1.3.5c-.2.2-.3.4-.3.7z" fill="#00d0ff" />
        <path d="M20.7 10.5 4 .8C3 .2 2 .1 1.3.5l14.5 15z" fill="#00f076" />
        <path d="M20.7 20.5 15.8 15.5 1.3 30.5c.7.4 1.7.3 2.7-.3z" fill="#ff3a44" />
        <path d="m20.7 10.5-4.9 5 4.9 5 5.6-3.2c1.6-.9 1.6-2.6 0-3.6z" fill="#ffd500" />
    </svg>
);

const Apple = () => (
    <svg viewBox="0 0 24 24" fill="#fff" aria-hidden="true" className="ap-badge-apple">
        <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701" />
    </svg>
);

const stores = [
    { name: 'Google Play', small: 'Coming soon on', Icon: GooglePlay },
    { name: 'App Store', small: 'Coming soon on the', Icon: Apple }
];

/** Google Play and App Store badges. Both say "Coming soon" until the app is published. */
export default function StoreBadges({ size, linked = true, lang }: { size?: 'sm'; linked?: boolean; lang?: 'it' | 'tr' }) {
    return (
        <div className={size ? 'ap-badges ap-badges-sm' : 'ap-badges'}>
            {stores.map(({ name, small, Icon }) => {
                const inner = (
                    <>
                        <Icon />
                        <span>
                            <small>{lang ? { it: 'Presto su', tr: 'Yakında' }[lang] : small}</small> {name}
                        </span>
                    </>
                );
                return linked ? (
                    <Link key={name} to="/app" className="ap-badge">{inner}</Link>
                ) : (
                    <span key={name} className="ap-badge">{inner}</span>
                );
            })}
        </div>
    );
}
