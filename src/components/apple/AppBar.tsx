import { useEffect, useState } from 'react';
import { LocalizedLink as Link } from '@/components/LocalizedLink';
import StoreBadges from './StoreBadges';

const KEY = 'italostudy_app_bar_closed';

/** App bar fixed to the bottom of the screen. Stays closed for the visit once dismissed. */
export default function AppBar({ turkish }: { turkish?: boolean }) {
    const [open, setOpen] = useState(false);

    useEffect(() => {
        try {
            setOpen(sessionStorage.getItem(KEY) !== '1');
        } catch {
            setOpen(true);
        }
    }, []);

    if (!open) return null;

    const close = () => {
        setOpen(false);
        try {
            sessionStorage.setItem(KEY, '1');
        } catch { /* storage blocked: close for this page view only */ }
    };

    return (
        <aside className="ap-bar" aria-label={turkish ? 'ItaloStudy uygulaması' : 'ItaloStudy app'}>
            <Link to="/app" className="ap-bar-app" aria-label={turkish ? 'ItaloStudy uygulaması, Android ve iPhone' : 'The ItaloStudy app, Android and iPhone'}>
                <img src="/home/italostudy-app-icon.webp" alt="" width="46" height="46" />
                <span><b>{turkish ? 'ItaloStudy uygulaması' : 'The ItaloStudy app'}</b>{turkish ? 'Android ve iPhone' : 'Android and iPhone'}</span>
            </Link>
            <StoreBadges size="sm" turkish={turkish} />
            <button type="button" onClick={close} aria-label={turkish ? 'Kapat' : 'Close'}>
                <svg width="12" height="12" viewBox="0 0 12 12" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="m1 1 10 10M11 1 1 11" /></svg>
            </button>
        </aside>
    );
}
