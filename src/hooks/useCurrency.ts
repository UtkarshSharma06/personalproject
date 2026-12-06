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

export function useCurrency() {
    const [currency, setCurrency] = useState<CurrencyInfo>(DEFAULT_CURRENCY);
    const [isLoading, setIsLoading] = useState(true);
    const [rates, setRates] = useState<Record<string, number>>({});

    // Manual Override
    const setManualCurrency = useCallback((code: string) => {
        const found = SUPPORTED_CURRENCIES.find(c => c.code === code);
        const newCurrency: CurrencyInfo = {
            code,
            symbol: found?.symbol || SYMBOL_MAP[code] || '',
            country: 'MANUAL'
        };
        setCurrency(newCurrency);
        const payload = JSON.stringify({
            data: newCurrency,
            timestamp: Date.now(),
            isManual: true
        });
        localStorage.setItem('userCurrency_v3', payload);
        sessionStorage.setItem('userCurrency_v3', payload);
    }, []);

    useEffect(() => {
        const detectCurrency = async () => {
            try {
                // 1. Check sessionStorage cache first
                const sessionCached = sessionStorage.getItem('userCurrency_v3');
                if (sessionCached) {
                    try {
                        const parsed = JSON.parse(sessionCached);
                        if (parsed?.data) {
                            setCurrency(parsed.data);
                            setIsLoading(false);
                            return;
                        }
                    } catch {
                        // ignore malformed session cache
                    }
                }

                // 2. Check localStorage cache (24h TTL)
                const cached = localStorage.getItem('userCurrency_v3');
                if (cached) {
                    try {
                        const parsedCache = JSON.parse(cached);
                        const cacheAge = Date.now() - parsedCache.timestamp;
                        if (parsedCache.data && cacheAge < 24 * 60 * 60 * 1000) {
                            setCurrency(parsedCache.data);
                            sessionStorage.setItem('userCurrency_v3', JSON.stringify(parsedCache));
                            setIsLoading(false);
                            return;
                        }
                    } catch {
                        console.warn('Failed to parse cached currency');
                    }
                }

                // 3. IP geolocation API waterfall with individual 4s timeouts
                const fetchWithTimeout = async (url: string): Promise<any> => {
                    const controller = new AbortController();
                    const timer = setTimeout(() => controller.abort(), 4000);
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
                    { url: 'https://ipapi.co/json/', getCode: (d) => d?.country_code },
                    { url: 'https://ipwhois.app/json/', getCode: (d) => d?.country_code },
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
                        timestamp: Date.now(),
                        isManual: false
                    });
                    localStorage.setItem('userCurrency_v3', cachePayload);
                    sessionStorage.setItem('userCurrency_v3', cachePayload);
                    setCurrency(currencyInfo);
                } else {
                    const language = navigator.language || '';
                    const region = language.split('-')[1];
                    const currencyCode = (region && COUNTRY_TO_CURRENCY[region.toUpperCase()]) || 'EUR';
                    setCurrency({
                        code: currencyCode,
                        symbol: SYMBOL_MAP[currencyCode] || currencyCode,
                        country: region || 'XX'
                    });
                }
            } catch (error) {
                console.error('Currency detection totally failed:', error);
                setCurrency(DEFAULT_CURRENCY);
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
