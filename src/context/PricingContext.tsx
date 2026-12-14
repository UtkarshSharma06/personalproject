import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { supabase } from '@/integrations/supabase/client';

export interface Plan {
    id: string;
    name: string;
    description: string;
    monthlyPrice: number;
    quarterlyPrice: number;
    icon: string;
    color: string;
    isPopular: boolean;
    badge: string;
    isVisible: boolean;
    paddleId?: string; // Plan-level Paddle ID
    regionalPrices?: Record<string, number>; // New: Fixed regional prices (e.g. { "INR": 499, "TRY": 199 })
    includedCourseIds?: string[];
    includedProductIds?: string[];
    autoIncludeAllCourses?: boolean;
    cycles?: {
        id: string;
        name: string;
        price: number;
        durationValue: number;
        durationUnit: 'days' | 'months' | 'years';
        isOneTime?: boolean;
        paddleId?: string; // Cycle-specific Paddle ID (Price ID)
        razorpayId?: string; // Auto-Pay Plan ID for Razorpay
        paypalId?: string; // Auto-Pay Plan ID for PayPal
        dodoId?: string; // Auto-Pay Plan ID for Dodo Payments
        regionalPrices?: Record<string, number>; // New: Fixed regional prices for this specific cycle
    }[];
}

export interface Feature {
    name: string;
    [key: string]: any;
}

export interface PricingConfig {
    plans: Plan[];
    comparison: Feature[];
    mode: 'beta' | 'live';
}

interface PricingContextType {
    config: PricingConfig | null;
    couponMessage: string | null;
    isLoading: boolean;
    refreshPricing: () => Promise<void>;
}

const PricingContext = createContext<PricingContextType | undefined>(undefined);

const PRICING_CACHE_KEY = 'is_pricing_plans_cache_v1';

const DEFAULT_CONFIG: PricingConfig = {
    plans: [
        {
            id: 'explorer',
            name: 'Explorer',
            description: 'Start free with daily practice questions, a trial learning module & 1 full mock simulation.',
            monthlyPrice: 0,
            quarterlyPrice: 0,
            icon: 'compass',
            color: '#64748b',
            isPopular: false,
            badge: '',
            isVisible: true,
        },
        {
            id: 'global',
            name: 'Global',
            description: 'Everything you need to crack the exam — unlimited practice, full mocks & admission support.',
            monthlyPrice: 19,
            quarterlyPrice: 39,
            icon: 'globe',
            color: '#7664FF',
            isPopular: true,
            badge: 'POPULAR',
            isVisible: true,
            regionalPrices: { INR: 899, USD: 21, PKR: 2499, BDT: 1099 },
            cycles: [
                {
                    id: 'monthly',
                    name: 'Monthly',
                    price: 19,
                    durationValue: 1,
                    durationUnit: 'months',
                    regionalPrices: { INR: 899, USD: 21, PKR: 2499, BDT: 1099 },
                },
                {
                    id: 'quarterly',
                    name: 'Quarterly',
                    price: 39,
                    durationValue: 3,
                    durationUnit: 'months',
                    regionalPrices: { INR: 1999, USD: 43, PKR: 5499, BDT: 2499 },
                },
            ],
        },
        {
            id: 'global_plus',
            name: 'Global Plus',
            description: 'Everything in Global + all video courses, upcoming courses, Store books & mock packs for 1 year.',
            monthlyPrice: 109,
            quarterlyPrice: 109,
            icon: 'crown',
            color: '#f59e0b',
            isPopular: false,
            badge: 'ALL-ACCESS PASS',
            isVisible: true,
            autoIncludeAllCourses: true,
            regionalPrices: { INR: 4999, USD: 119, PKR: 11999, BDT: 5299 },
            cycles: [
                {
                    id: '1_year_pass',
                    name: '1 Year Pass',
                    price: 109,
                    durationValue: 1,
                    durationUnit: 'years',
                    isOneTime: true,
                    regionalPrices: { INR: 4999, USD: 119, PKR: 11999, BDT: 5299 },
                },
            ],
        },
    ],
    comparison: [],
    mode: 'live',
};

function readPricingCache(): PricingConfig {
    try {
        const raw = localStorage.getItem(PRICING_CACHE_KEY);
        if (raw) {
            const parsed = JSON.parse(raw);
            if (parsed && Array.isArray(parsed.plans) && parsed.plans.length > 0) {
                return parsed as PricingConfig;
            }
        }
    } catch {
        // ignore
    }
    return DEFAULT_CONFIG;
}

export const PricingProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [config, setConfig] = useState<PricingConfig>(() => readPricingCache());
    const [couponMessage, setCouponMessage] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    const fetchPricing = async () => {
        try {
            // Fetch pricing plans silently in background without blocking initial paint
            const { data: plansData } = await supabase
                .from('system_settings')
                .select('value')
                .eq('key', 'pricing_plans')
                .maybeSingle();

            if (plansData && plansData.value) {
                const liveCfg = plansData.value as unknown as PricingConfig;
                setConfig(liveCfg);
                try {
                    localStorage.setItem(PRICING_CACHE_KEY, JSON.stringify(liveCfg));
                } catch {
                    // ignore
                }
            }

            // Fetch coupon message
            const { data: messageData } = await supabase
                .from('system_settings')
                .select('value')
                .eq('key', 'pricing_coupon_message')
                .maybeSingle();

            if (messageData && messageData.value !== undefined) {
                const val = messageData.value;
                if (typeof val === 'string') {
                    setCouponMessage(val);
                } else if (val && typeof val === 'object' && (val as any).message) {
                    setCouponMessage(String((val as any).message));
                } else if (val && typeof val === 'object' && (val as any).text) {
                    setCouponMessage(String((val as any).text));
                } else if (val !== null) {
                    setCouponMessage(String(val));
                } else {
                    setCouponMessage(null);
                }
            } else {
                setCouponMessage(null);
            }
        } catch (err) {
            // Preserve cached or default config if live refresh fails
            setConfig((prev) => prev || DEFAULT_CONFIG);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchPricing();

        // Listen for changes
        const channel = supabase
            .channel('pricing_updates')
            .on('postgres_changes',
                { event: '*', schema: 'public', table: 'system_settings' },
                (payload) => {
                    const { key } = payload.new as any;
                    if (key === 'pricing_plans' || key === 'pricing_coupon_message') {
                        fetchPricing();
                    }
                }
            )
            .subscribe();

        return () => { supabase.removeChannel(channel); };
    }, []);

    return (
        <PricingContext.Provider value={{
            config,
            couponMessage,
            isLoading,
            refreshPricing: fetchPricing
        }}>
            {children}
        </PricingContext.Provider>
    );
};

export const usePricing = () => {
    const context = useContext(PricingContext);
    if (context === undefined) {
        throw new Error('usePricing must be used within a PricingProvider');
    }
    return context;
};
