import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/** The site no longer runs through Google Translate. This clears the cookie it left with earlier visitors. */
export default function AutoTranslator() {
  const { pathname } = useLocation();

  useEffect(() => {
    if (!document.cookie.includes('googtrans')) return;
    const { hostname } = window.location;
    ['', `; domain=${hostname}`, `; domain=.${hostname}`, '; domain=italostudy.com', '; domain=.italostudy.com'].forEach((domain) => {
      document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/${domain}`;
    });
  }, [pathname]);

  return null;
}
