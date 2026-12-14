import { useState, useEffect, useCallback } from 'react';

export interface CurrencyInfo {
    code: string;
    symbol: string;
    country: string;
}

const DEFAULT_CURRENCY: CurrencyInfo = {
    code: 'EUR',
    symbol: '€',
    country: 'IT'
};

const COUNTRY_TO_CURRENCY: Record<string, string> = {
    IN: 'INR',
    PK: 'PKR',
    BD: 'BDT'
};

const SYMBOL_MAP: Record<string, string> = {
    EUR: '€',
    INR: '₹',
    USD: '$',
    GBP: '£',
    PKR: '₨',
    BDT: '৳'
};

export const SUPPORTED_CURRENCIES = [
    { code: 'EUR', symbol: '€', name: 'Euro' },
    { code: 'INR', symbol: '₹', name: 'Indian Rupee' },
    { code: 'PKR', symbol: '₨', name: 'Pakistani Rupee' },
    { code: 'BDT', symbol: '৳', name: 'Bangladeshi Taka' }
];

const GEO_CACHE_KEY = 'userCurrency_geo_v1';
const GEO_CACHE_TTL_MS = 6 * 60 * 60 * 1000;

function getTimezoneCurrency(): CurrencyInfo {
    try {
        const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
        if (tz === 'Asia/Kolkata' || tz === 'Asia/Calcutta') {
            return { code: 'INR', symbol: '₹', country: 'IN' };
        }
        if (tz === 'Asia/Karachi') {
            return { code: 'PKR', symbol: '₨', country: 'PK' };
        }
        if (tz === 'Asia/Dhaka' || tz === 'Asia/Dacca') {
            return { code: 'BDT', symbol: '৳', country: 'BD' };
        }
    } catch {
        // ignore Intl errors
    }
    return DEFAULT_CURRENCY;
}

function readGeoCache(): CurrencyInfo | null {
    try {
        if (typeof window === 'undefined') return null;
        const raw = sessionStorage.getItem(GEO_CACHE_KEY) || localStorage.getItem(GEO_CACHE_KEY);
        if (!raw) return null;
        const parsed = JSON.parse(raw);
        if (
            parsed?.data?.code &&
            parsed?.timestamp &&
            Date.now() - parsed.timestamp < GEO_CACHE_TTL_MS &&
            ['INR', 'PKR', 'BDT', 'EUR'].includes(parsed.data.code)
        ) {
            return parsed.data;
        }
    } catch {
        // ignore cache parse errors
    }
    return null;
}

export function useCurrency() {
    const [currency, setCurrency] = useState<CurrencyInfo>(() => readGeoCache() || getTimezoneCurrency());
    const [isLoading, setIsLoading] = useState(() => !readGeoCache());
    const [rates, setRates] = useState<Record<string, number>>({});

    // Kept for backwards compatibility; site pricing strictly follows visitor geo-location
    const setManualCurrency = useCallback((_code: string) => {
        // No-op: manual currency overrides disabled in favor of automatic geo-pricing
    }, []);

    useEffect(() => {
        const detectCurrency = async () => {
            try {
                // Clear any legacy manual currency overrides so geo-detection always applies
                try {
                    localStorage.removeItem('userCurrency_v3');
                    sessionStorage.removeItem('userCurrency_v3');
                } catch {
                    // ignore
                }

                // 1. Use fresh IP-verified geo cache if present
                const cachedGeo = readGeoCache();
                if (cachedGeo) {
                    setCurrency(cachedGeo);
                    setIsLoading(false);
                    return;
                }

                // 2. IP geolocation API waterfall with fast timeouts
                const fetchWithTimeout = async (url: string): Promise<any> => {
                    const controller = new AbortController();
                    const timer = setTimeout(() => controller.abort(), 2500);
                    try {
                        const res = await fetch(url, { signal: controller.signal });
                        if (!res.ok) throw new Error(`HTTP ${res.status}`);
                        return await res.json();
                    } finally {
                        clearTimeout(timer);
                    }
                };

                const apis: Array<{ url: string; getCode: (d: any) => string | undefined }> = [
                    { url: 'https://api.country.is/', getCode: (d) => d?.country },
                    { url: 'https://ipwho.is/', getCode: (d) => (d?.success === false ? undefined : d?.country_code) },
                    { url: 'https://ipapi.co/json/', getCode: (d) => d?.country_code },
                    { url: 'https://get.geojs.io/v1/ip/country.json', getCode: (d) => d?.country },
                ];

                let countryCode: string | undefined;
                for (const api of apis) {
                    try {
                        const data = await fetchWithTimeout(api.url);
                        const code = api.getCode(data);
                        if (code && typeof code === 'string' && code.trim().length === 2) {
                            countryCode = code.trim().toUpperCase();
                            break;
                        }
                    } catch {
                        continue;
                    }
                }

                if (countryCode) {
                    const currencyCode = COUNTRY_TO_CURRENCY[countryCode] || 'EUR';
                    const currencyInfo: CurrencyInfo = {
                        code: currencyCode,
                        symbol: SYMBOL_MAP[currencyCode] || currencyCode,
                        country: countryCode
                    };
                    const cachePayload = JSON.stringify({
                        data: currencyInfo,
                        timestamp: Date.now()
                    });
                    localStorage.setItem(GEO_CACHE_KEY, cachePayload);
                    sessionStorage.setItem(GEO_CACHE_KEY, cachePayload);
                    setCurrency(currencyInfo);
                } else {
                    const tzGuess = getTimezoneCurrency();
                    if (tzGuess.code !== 'EUR') {
                        setCurrency(tzGuess);
                    } else {
                        const language = navigator.language || '';
                        const region = language.split('-')[1]?.toUpperCase();
                        const currencyCode = (region && COUNTRY_TO_CURRENCY[region]) || 'EUR';
                        setCurrency({
                            code: currencyCode,
                            symbol: SYMBOL_MAP[currencyCode] || currencyCode,
                            country: region || 'EU'
                        });
                    }
                }
            } catch (error) {
                console.error('Currency detection totally failed:', error);
                setCurrency(getTimezoneCurrency());
            } finally {
                setIsLoading(false);
            }
        };

        detectCurrency();
    }, []);

    useEffect(() => {
        const fetchRates = async () => {
            const cachedRates = localStorage.getItem('exchangeRates');
            if (cachedRates) {
                try {
                    const parsed = JSON.parse(cachedRates);
                    const age = Date.now() - parsed.timestamp;
                    if (age < 1 * 60 * 60 * 1000) {
                        setRates(parsed.data);
                        return;
                    }
                } catch {
                    console.warn('Failed to parse cached rates');
                }
            }

            try {
                const response = await fetch('https://api.exchangerate-api.com/v4/latest/EUR');
                const data = await response.json();

                if (data && data.rates) {
                    setRates(data.rates);
                    localStorage.setItem('exchangeRates', JSON.stringify({
                        data: data.rates,
                        timestamp: Date.now()
                    }));
                }
            } catch (err) {
                console.error('Failed to fetch live rates, using fallback', err);
            }
        };

        fetchRates();
    }, []);

    const convertPrice = useCallback((priceInEUR: number): number => {
        const fallbackRates: Record<string, number> = {
            EUR: 1,
            USD: 1.08,
            GBP: 0.86,
            INR: 106.6,
            PKR: 302.0,
            BDT: 117.0,
            NGN: 1750,
            TRY: 33.5
        };

        const rate = rates[currency.code] || fallbackRates[currency.code];
        if (!rate && currency.code !== 'EUR') return priceInEUR;
        return priceInEUR * (rate || 1);
    }, [currency.code, rates]);

    const getPaymentDetails = useCallback((amountInEUR: number) => {
        const fallbackRates: Record<string, number> = {
            EUR: 1,
            USD: 1.08,
            GBP: 0.86,
            INR: 106.6,
            PKR: 302.0,
            BDT: 117.0,
            NGN: 1750,
            TRY: 33.5
        };
        const rate = rates[currency.code] || fallbackRates[currency.code];
        if (!rate && currency.code !== 'EUR') {
            return { amount: amountInEUR, currency: 'EUR' };
        }
        return { amount: amountInEUR * (rate || 1), currency: currency.code };
    }, [currency.code, rates]);

    const formatPrice = useCallback((amount: number, fromCurrency = 'EUR', forceCurrency?: string): string => {
        if (amount === 0) return 'Free';

        try {
            const details = fromCurrency === 'EUR' ? getPaymentDetails(amount) : { amount, currency: fromCurrency };

            if (forceCurrency && forceCurrency !== details.currency) {
                const rate = rates[forceCurrency] || 1;
                details.amount = (amount / (rates[fromCurrency] || 1)) * rate;
                details.currency = forceCurrency;
            }

            const zeroDecimals = ['INR', 'IDR', 'TRY', 'PKR', 'BDT'].includes(details.currency) || Number.isInteger(details.amount);
            return new Intl.NumberFormat(details.currency === 'INR' ? 'en-IN' : undefined, {
                style: 'currency',
                currency: details.currency,
                minimumFractionDigits: zeroDecimals ? 0 : 2,
                maximumFractionDigits: zeroDecimals ? 0 : 2
            }).format(details.amount);
        } catch {
            return `${amount} ${fromCurrency}`;
        }
    }, [getPaymentDetails, rates]);

    const getRegionalPrice = useCallback((basePriceEUR: number, regionalPrices?: Record<string, number>): { amount: number, currency: string, isFixed: boolean } => {
        if (regionalPrices && regionalPrices[currency.code] !== undefined) {
            return {
                amount: regionalPrices[currency.code],
                currency: currency.code,
                isFixed: true
            };
        }

        const details = getPaymentDetails(basePriceEUR);
        return {
            ...details,
            isFixed: false
        };
    }, [currency.code, getPaymentDetails]);

    return {
        currency,
        isLoading,
        formatPrice,
        convertPrice,
        getPaymentDetails,
        getRegionalPrice,
        setManualCurrency,
        rates
    };
}
