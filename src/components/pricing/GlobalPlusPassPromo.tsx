import { ArrowRight } from 'lucide-react';
import { LocalizedLink as Link } from '@/components/LocalizedLink';
import { useAuth } from '@/lib/auth';
import { usePricing } from '@/context/PricingContext';
import { useCurrency } from '@/hooks/useCurrency';
import { cn } from '@/lib/utils';

interface GlobalPlusPassPromoProps {
  variant?: 'inline' | 'banner';
  subtitle?: string;
  className?: string;
}

/**
 * Signature obsidian + gold Global Plus promo card for public SEO pages.
 * Reads live pricing & regional currency from PricingContext + useCurrency,
 * and automatically hides for signed-in Global Plus holders.
 */
export default function GlobalPlusPassPromo({
  variant = 'inline',
  subtitle,
  className,
}: GlobalPlusPassPromoProps) {
  const { user, profile, loading: authLoading } = useAuth() as any;
  const { config } = usePricing();
  const { formatPrice, getRegionalPrice } = useCurrency();

  const plusPlans = (config?.plans || []).filter(
    (p) =>
      p.isVisible !== false &&
      (p.id === 'global_plus' ||
        p.id.toLowerCase().includes('plus') ||
        (p.name || '').toLowerCase().includes('plus') ||
        p.autoIncludeAllCourses ||
        (p.includedProductIds?.length ?? 0) > 0)
  );
  const plusPlan = plusPlans[0];

  if (user && (authLoading || !profile)) return null;

  if (user && profile) {
    const selPlan = String(profile.selected_plan || '').toLowerCase().trim();
    const subTier = String(profile.subscription_tier || '').toLowerCase().trim();
    const isExpired = Boolean(
      profile.subscription_expiry_date && new Date(profile.subscription_expiry_date) < new Date()
    );
    const plusIds = new Set(['global_plus', ...plusPlans.map((p) => String(p.id || '').toLowerCase())]);
    const ownsPlus =
      !isExpired &&
      (plusIds.has(selPlan) || selPlan.includes('plus') || subTier.includes('plus'));
    if (ownsPlus) return null;
  }

  const plusCycle =
    plusPlan?.cycles?.find((c) => c.isOneTime) || plusPlan?.cycles?.[0];
  const baseEur = plusCycle?.price ?? plusPlan?.monthlyPrice ?? 109;
  const regMap = plusCycle?.regionalPrices || plusPlan?.regionalPrices || {
    INR: 4999,
    PKR: 11999,
    BDT: 5299,
    USD: 119,
  };
  const regional = getRegionalPrice(baseEur, regMap);
  const priceLabel = formatPrice(regional.amount, regional.currency);
  const planName = plusPlan?.name || 'Global Plus';

  if (variant === 'banner') {
    return (
      <div
        className={cn(
          'rounded-2xl bg-[linear-gradient(155deg,#0E1726_0%,#161C36_60%,#1E1848_100%)] text-white border-[1.5px] border-[#F59E0B]/85 shadow-[0_14px_34px_-16px_rgba(245,158,11,0.45)] px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4',
          className
        )}
      >
        <div className="min-w-0 text-left">
          <div className="text-[11px] font-bold tracking-wide text-[#FCD34D] uppercase">
            {planName} · 1-Year All-Access Pass
          </div>
          <p className="text-base sm:text-[17px] font-semibold text-white tracking-tight mt-0.5 leading-snug">
            {subtitle ||
              'All video courses, Store books, and full exam mocks in one one-time pass.'}
          </p>
        </div>

        <Link
          to="/pricing#global-plus"
          className="shrink-0 inline-flex items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-[#FCD34D] to-[#F59E0B] hover:brightness-105 text-[#111827] px-5 py-2.5 text-xs font-bold tracking-tight transition-all shadow-[0_6px_18px_-6px_rgba(245,158,11,0.55)] whitespace-nowrap"
        >
          <span>Explore Pass · {priceLabel}</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    );
  }

  return (
    <Link
      to="/pricing#global-plus"
      className={cn(
        'block w-full rounded-xl bg-[linear-gradient(155deg,#0E1726_0%,#161C36_60%,#1E1848_100%)] hover:brightness-110 border-[1.5px] border-[#F59E0B]/85 shadow-[0_12px_28px_-14px_rgba(245,158,11,0.45)] px-4 py-3.5 transition-all group text-left',
        className
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <div className="text-[12.5px] font-bold text-white tracking-tight">
            Included in {planName} ·{' '}
            <span className="text-[#FCD34D]">{priceLabel}</span>{' '}
            <span className="font-medium text-slate-300">/ 1 yr</span>
          </div>
          <p className="text-[11.5px] text-slate-300 mt-0.5 leading-snug">
            {subtitle || 'Get all courses, Store books & 1 year Pro mocks.'}
          </p>
        </div>
        <span className="shrink-0 inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-[#FCD34D] to-[#F59E0B] text-[#111827] px-3 py-1.5 text-[11px] font-bold tracking-tight group-hover:translate-x-0.5 transition-transform whitespace-nowrap">
          View Pass <ArrowRight className="w-3 h-3" />
        </span>
      </div>
    </Link>
  );
}
