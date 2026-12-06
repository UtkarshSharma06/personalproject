import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Loader2 } from 'lucide-react';
import { usePricing } from '@/context/PricingContext';
import { useCurrency } from '@/hooks/useCurrency';
import { supabase } from '@/integrations/supabase/client';
import { LocalizedLink as Link } from '@/components/LocalizedLink';
import CurrencySelector from '@/components/CurrencySelector';
import PWNavbar from '@/components/home/PWNavbar';
import Footer from '@/components/Footer';
import SEO from '@/components/SEO';
import './pricing.css';

const EXAMS = ['CEnT-S', 'IMAT', 'TOLC', 'TIL-I', 'Bocconi', 'IELTS', 'SAT'] as const;

const COURSE_GRADIENTS = [
  'linear-gradient(135deg,#0D9488,#14B8A6)',
  'linear-gradient(135deg,#059669,#34D399)',
  'linear-gradient(135deg,#2563EB,#60A5FA)',
  'linear-gradient(135deg,#7C3AED,#A78BFA)',
  'linear-gradient(135deg,#16A34A,#4ADE80)',
  'linear-gradient(135deg,#4338CA,#818CF8)',
];

function DoubtsterLogo({ uid }: { uid: string }) {
  const gId = `ip-dg-${uid}`;
  const cId = `ip-dc-${uid}`;
  return (
    <svg viewBox="0 0 512 512" width="100%" height="100%" aria-hidden="true">
      <defs>
        <linearGradient id={gId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8DBBFF" />
          <stop offset="1" stopColor="#2F7BFF" />
        </linearGradient>
        <clipPath id={cId}>
          <rect width="512" height="512" rx="120" />
        </clipPath>
      </defs>
      <rect width="512" height="512" rx="120" fill={`url(#${gId})`} />
      <g clipPath={`url(#${cId})`}>
        <ellipse cx="256" cy="-40" rx="380" ry="190" fill="#fff" opacity=".22" />
        <rect className="sh" x="-120" y="-100" width="110" height="720" fill="#fff" opacity=".28" />
      </g>
      <rect x="3" y="3" width="506" height="506" rx="117" fill="none" stroke="#1F63D8" strokeWidth="6" />
      <g transform="translate(256 256) scale(1.1) translate(-256 -272)">
        <path
          className="q"
          pathLength={100}
          d="M176 206C176 156 214 120 262 120C312 120 344 152 344 196C344 238 316 256 292 274C270 290 256 302 256 334"
          fill="none"
          stroke="#fff"
          strokeWidth="48"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          className="pl"
          d="M232 384L232 438L282 411Z"
          fill="#FFF1A6"
          stroke="#FFF1A6"
          strokeWidth="22"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}

function CheckMark() {
  return (
    <svg className="ip-chk" viewBox="0 0 20 20" aria-hidden="true">
      <path d="M4.5 10.5l3.5 3.5 7.5-8" />
    </svg>
  );
}

function TableCheck() {
  return (
    <svg className="ip-y" viewBox="0 0 20 20" aria-hidden="true">
      <path d="M4.5 10.5l3.5 3.5 7.5-8" />
    </svg>
  );
}

function TelegramIcon({ size = 20 }: { size?: number }) {
  return (
    <svg className="ip-tg" viewBox="0 0 240 240" style={{ width: size, height: size }} aria-hidden="true">
      <circle cx="120" cy="120" r="120" />
      <path d="M98 175c-3.9 0-3.2-1.5-4.6-5.2L82 132.2 176 80l3.2 2.8-2 3-74 67" />
      <path d="M98 175c3 0 4.3-1.4 6-3l16-15.6-20-12" />
      <path d="M100 144.4l48.4 35.7c5.5 3 9.5 1.5 10.9-5.1L179 82.2c2-8-3-11.6-8.3-9.3L57 121c-7.7 3-7.6 7.3-1.4 9.2l30.6 9.5 71-44.8c3.3-2 6.4-.9 3.9 1.3" />
    </svg>
  );
}

export default function Pricing() {
  const { config, isLoading: isConfigLoading } = usePricing();
  const { currency, formatPrice, getRegionalPrice } = useCurrency();

  const [selectedExam, setSelectedExam] = useState<string>(() => {
    try {
      const saved = localStorage.getItem('is_exam');
      if (saved && (EXAMS as readonly string[]).includes(saved)) return saved;
    } catch {
      // ignore
    }
    return 'CEnT-S';
  });

  const [bill, setBill] = useState<'monthly' | 'quarterly'>('monthly');
  const [flipping, setFlipping] = useState(false);
  const [showStickyBar, setShowStickyBar] = useState(false);
  const [courses, setCourses] = useState<any[]>([]);
  const [isCoursesLoading, setIsCoursesLoading] = useState(true);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const billRef = useRef<HTMLDivElement | null>(null);
  const knobRef = useRef<HTMLSpanElement | null>(null);
  const globalCardRef = useRef<HTMLElement | null>(null);
  const finalRef = useRef<HTMLDivElement | null>(null);

  // Fetch real active courses + exam names from Supabase
  useEffect(() => {
    let active = true;
    async function loadCourses() {
      setIsCoursesLoading(true);
      try {
        const [{ data: examsData }, { data: coursesData }] = await Promise.all([
          supabase.from('exams' as any).select('slug, name'),
          supabase.from('courses' as any).select('*').eq('is_active', true).order('created_at', { ascending: false }),
        ]);

        if (!active) return;
        const examMap = (examsData || []).reduce((acc: Record<string, string>, e: any) => {
          acc[e.slug] = e.name;
          return acc;
        }, {});

        const isUpcoming = (launchDate?: string | null) => {
          if (!launchDate) return false;
          if (launchDate.toLowerCase() === 'coming soon') return true;
          const parsed = Date.parse(launchDate);
          return !isNaN(parsed) && new Date(launchDate) > new Date();
        };

        const mapped = (coursesData || [])
          .map((c: any) => ({
            ...c,
            exam_model_name: c.exam_model_id ? examMap[c.exam_model_id] || c.exam_model_id : 'General',
          }))
          .sort((a: any, b: any) => {
            const aUp = isUpcoming(a.launch_date);
            const bUp = isUpcoming(b.launch_date);
            if (!aUp && bUp) return -1;
            if (aUp && !bUp) return 1;
            return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
          });

        setCourses(mapped);
      } catch (err) {
        console.error('Failed to load courses:', err);
      } finally {
        if (active) setIsCoursesLoading(false);
      }
    }
    loadCourses();
    return () => {
      active = false;
    };
  }, []);

  // Derive live Explorer and Global plans & cycles
  const visiblePlans = useMemo(
    () => (config?.plans || []).filter((p) => p.isVisible !== false),
    [config?.plans]
  );

  const explorerPlan = useMemo(
    () => visiblePlans.find((p) => p.id === 'explorer'),
    [visiblePlans]
  );

  const globalPlan = useMemo(
    () => visiblePlans.find((p) => p.id === 'global') || visiblePlans.find((p) => p.id !== 'explorer'),
    [visiblePlans]
  );

  const { monthlyCycle, quarterlyCycle } = useMemo(() => {
    const cycles = globalPlan?.cycles || [];
    const mCycle =
      cycles.find((c) => {
        const n = (c.name || '').toLowerCase();
        return (n.includes('month') && !n.includes('quarter')) || (c.durationValue === 1 && c.durationUnit === 'months');
      }) || {
        id: 'monthly',
        name: 'Monthly',
        price: globalPlan?.monthlyPrice ?? 19,
        durationValue: 1,
        durationUnit: 'months' as const,
        regionalPrices: globalPlan?.regionalPrices,
      };

    const qCycle =
      cycles.find((c) => {
        const n = (c.name || '').toLowerCase();
        return n.includes('quarter') || (c.durationValue === 3 && c.durationUnit === 'months');
      }) || {
        id: 'quarterly',
        name: 'Quarterly',
        price: globalPlan?.quarterlyPrice ?? 39,
        durationValue: 3,
        durationUnit: 'months' as const,
        regionalPrices: globalPlan?.regionalPrices,
      };

    return { monthlyCycle: mCycle, quarterlyCycle: qCycle };
  }, [globalPlan]);

  // Location-aware regional pricing
  const mReg = useMemo(
    () => getRegionalPrice(monthlyCycle.price, monthlyCycle.regionalPrices || globalPlan?.regionalPrices),
    [monthlyCycle, globalPlan?.regionalPrices, getRegionalPrice]
  );

  const qReg = useMemo(
    () => getRegionalPrice(quarterlyCycle.price, quarterlyCycle.regionalPrices || globalPlan?.regionalPrices),
    [quarterlyCycle, globalPlan?.regionalPrices, getRegionalPrice]
  );

  const savePct = useMemo(() => {
    const fullQuarter = mReg.amount * 3;
    if (fullQuarter <= 0 || qReg.amount >= fullQuarter) return 0;
    return Math.round((1 - qReg.amount / fullQuarter) * 100);
  }, [mReg.amount, qReg.amount]);

  const activeReg = bill === 'monthly' ? mReg : qReg;
  const monthlyEquivalent = bill === 'monthly' ? mReg.amount : qReg.amount / 3;

  // Position sliding pill knob
  useLayoutEffect(() => {
    const placeKnob = () => {
      const wrap = billRef.current;
      const knob = knobRef.current;
      if (!wrap || !knob) return;
      const activeBtn = wrap.querySelector('button.on') as HTMLButtonElement | null;
      if (!activeBtn) return;
      knob.style.width = `${activeBtn.offsetWidth}px`;
      knob.style.transform = `translateX(${activeBtn.offsetLeft - 4}px)`;
    };
    placeKnob();
    const raf = requestAnimationFrame(placeKnob);
    window.addEventListener('resize', placeKnob);
    document.fonts?.ready?.then(placeKnob).catch(() => {});
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', placeKnob);
    };
  }, [bill, savePct, isConfigLoading]);

  // Scroll reveal observer
  useEffect(() => {
    const els = Array.from(document.querySelectorAll('.ip-root .ip-rv'));
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('in'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [courses.length, isConfigLoading]);

  // Mobile sticky bar visibility
  useEffect(() => {
    const onScroll = () => {
      const g = globalCardRef.current;
      const f = finalRef.current;
      if (g && f) {
        const gr = g.getBoundingClientRect();
        const fr = f.getBoundingClientRect();
        setShowStickyBar(gr.bottom < 0 && fr.top > window.innerHeight);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleExamClick = (exam: string) => {
    setSelectedExam(exam);
    try {
      localStorage.setItem('is_exam', exam);
    } catch {
      // ignore
    }
  };

  const handleBillToggle = (next: 'monthly' | 'quarterly') => {
    if (next === bill) return;
    setFlipping(true);
    window.setTimeout(() => {
      setBill(next);
      setFlipping(false);
    }, 150);
  };

  const appCheckoutUrl = `https://app.italostudy.com/auth?redirect=pricing&plan=${globalPlan?.id || 'global'}&billing=${bill}`;
  const appSignupExplorerUrl = 'https://app.italostudy.com/auth?redirect=pricing&plan=explorer';

  const locationTag =
    currency.country && currency.country !== 'XX' && currency.country !== 'MANUAL'
      ? `${currency.country} · ${currency.code}`
      : currency.code;

  return (
    <div className="ip-root">
      <SEO
        title="Pricing & Membership Plans | ItaloStudy"
        description="ItaloStudy plans for CEnT-S, IMAT, TOLC and TIL-I. Start free with Explorer, go further with Global, or join a Target Batch."
        keywords="ItaloStudy pricing, membership, free IMAT prep, premium study tools, CEnT-S pro, Italy study abroad cost, IMAT course fee, TOLC preparation price, TIL-I course cost"
        schema={{
          '@context': 'https://schema.org',
          '@type': 'Product',
          name: 'ItaloStudy Premium Membership',
          description: 'Study platform access for IMAT, CEnT-S, TOLC, and TIL-I preparation.',
          category: 'Educational Software',
          offers: {
            '@type': 'AggregateOffer',
            priceCurrency: activeReg.currency,
            lowPrice: '0',
            highPrice: String(Math.round(qReg.amount || 39)),
            offerCount: '3',
            offers: [
              {
                '@type': 'Offer',
                name: 'Explorer',
                price: '0',
                priceCurrency: activeReg.currency,
                availability: 'https://schema.org/InStock',
              },
              {
                '@type': 'Offer',
                name: 'Global',
                price: String(Math.round(activeReg.amount || 19)),
                priceCurrency: activeReg.currency,
                availability: 'https://schema.org/InStock',
              },
            ],
          },
        }}
      />

      {/* Universal PW Navbar */}
      <PWNavbar />

      <main className="ip-main ip-wrap">
        {/* Hero */}
        <header className="ip-hero">
          <div className="ip-eyebrow ip-rv in">Pricing</div>
          <h1 className="ip-rv in">
            Your seat in Italy
            <br />
            <span>starts here.</span>
          </h1>
          <p className="ip-lede ip-rv in">
            Daily practice, real exam-style mocks and progress you can see. Start free and upgrade when your exam gets
            closer.
          </p>

          <div className="ip-controls ip-rv in">
            <div className="ip-exam" role="group" aria-label="Exam">
              <span>Preparing for</span>
              {EXAMS.map((ex) => (
                <button
                  key={ex}
                  type="button"
                  className={selectedExam === ex ? 'on' : ''}
                  onClick={() => handleExamClick(ex)}
                >
                  {ex}
                </button>
              ))}
            </div>

            <div className="ip-oneplan ip-rv in">
              <span className="ip-op-icon">&#10003;</span> One plan covers <b>every</b> exam. IMAT, CEnT-S, TIL-I,
              Bocconi, IELTS, SAT and TOLC.
            </div>

            <div className="ip-bill" role="tablist" aria-label="Billing period" ref={billRef}>
              <span className="ip-knob" ref={knobRef} />
              <button
                type="button"
                role="tab"
                aria-selected={bill === 'monthly'}
                className={bill === 'monthly' ? 'on' : ''}
                onClick={() => handleBillToggle('monthly')}
              >
                Monthly
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={bill === 'quarterly'}
                className={bill === 'quarterly' ? 'on' : ''}
                onClick={() => handleBillToggle('quarterly')}
              >
                Quarterly
                {savePct > 0 && <span className="ip-save">Save {savePct}%</span>}
              </button>
            </div>
          </div>
        </header>

        {/* 3-Column Subgrid Plan Cards */}
        <div className="ip-plans ip-rv in" id="plans">
          {/* Explorer */}
          <article className="ip-card">
            <div className="ip-hd">
              <h3>{explorerPlan?.name || 'Explorer'}</h3>
              <p>{explorerPlan?.description || 'Try ItaloStudy and build a daily habit.'}</p>
            </div>
            <div className="ip-price">
              <b>Free</b>
            </div>
            <div className="ip-sub">Free forever</div>
            <a className="ip-cta ghost" href={appSignupExplorerUrl}>
              Start for free
            </a>
            <div className="ip-ai off">
              <div className="ip-dlw">
                <DoubtsterLogo uid="exp" />
              </div>
              <div>
                <div className="ip-t1">Doubtster AI</div>
                <div className="ip-t2">
                  Coming soon. <a href="#global">Included with Global</a>
                </div>
              </div>
            </div>
            <div className="ip-fl">
              <h4>What&apos;s included</h4>
              <ul className="ip-list">
                <li>
                  <CheckMark />
                  <span>
                    <b>5</b> daily questions
                  </span>
                </li>
                <li>
                  <CheckMark />
                  <span>
                    A <b>trial</b> learning module
                  </span>
                </li>
                <li>
                  <CheckMark />
                  <span>
                    <b>1</b> mock simulation
                  </span>
                </li>
                <li>
                  <CheckMark />
                  <span>Basic exam analytics</span>
                </li>
                <li>
                  <CheckMark />
                  <span>Phone, tablet and laptop</span>
                </li>
              </ul>
            </div>
            <div className="ip-foot">Upgrade anytime in one click.</div>
          </article>

          {/* Global */}
          <article className="ip-card feat" id="global" ref={globalCardRef}>
            <span className="ip-tag">{globalPlan?.badge || 'Most chosen'}</span>
            <div className="ip-hd">
              <h3>{globalPlan?.name || 'Global'}</h3>
              <p>
                Full <span>{selectedExam}</span> preparation, plus admission support.
              </p>
            </div>
            <div className="ip-price">
              <b>
                <span className={`ip-num${flipping ? ' flip' : ''}`}>
                  {config?.mode === 'beta' ? 'Free' : formatPrice(activeReg.amount, activeReg.currency)}
                </span>
              </b>
              {config?.mode === 'beta' && activeReg.amount > 0 && (
                <span className="ip-was">{formatPrice(activeReg.amount, activeReg.currency)}</span>
              )}
              {config?.mode !== 'beta' && bill === 'quarterly' && mReg.amount * 3 > qReg.amount && (
                <span className="ip-was">{formatPrice(mReg.amount * 3, mReg.currency)}</span>
              )}
              {config?.mode !== 'beta' && (
                <span className="ip-per">{bill === 'monthly' ? '/ month' : '/ 3 months'}</span>
              )}
            </div>
            <div className="ip-sub">
              {config?.mode === 'beta'
                ? 'Early access beta pricing enabled'
                : bill === 'monthly'
                  ? `Billed monthly (${locationTag})`
                  : `${formatPrice(monthlyEquivalent, activeReg.currency)} a month, billed every 3 months`}
            </div>
            <a className="ip-cta solid" href={appCheckoutUrl}>
              Get Global{' '}
              <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 10h12M11 5l5 5-5 5" />
              </svg>
            </a>
            <div className="ip-ai on">
              <div className="ip-dlw anim">
                <DoubtsterLogo uid="glb" />
              </div>
              <div>
                <div className="ip-t1">
                  Doubtster AI <em>SOON</em>
                </div>
                <div className="ip-t2">
                  <b>Included at launch.</b> Unlimited chat and 10 video explanations.
                </div>
              </div>
            </div>
            <div className="ip-fl">
              <h4>Everything in Explorer, plus</h4>
              <ul className="ip-list">
                <li>
                  <CheckMark />
                  <span>
                    <b>Every</b> daily question and <b>all</b> modules
                  </span>
                </li>
                <li>
                  <CheckMark />
                  <span>
                    Full <b>mock simulations</b>
                  </span>
                </li>
                <li>
                  <CheckMark />
                  <span>Detailed explanations for every answer</span>
                </li>
                <li>
                  <CheckMark />
                  <span>Full exam analytics</span>
                </li>
                <li>
                  <CheckMark />
                  <span>
                    <b>24/7 CEnT-S seat tracker</b> on{' '}
                    <span className="ip-tgw">
                      <span className="ip-tg-pulse">
                        <TelegramIcon size={20} />
                      </span>
                      Telegram
                    </span>{' '}
                    and web
                  </span>
                </li>
                <li>
                  <CheckMark />
                  <span>University selection support</span>
                </li>
              </ul>
            </div>
            <div className="ip-foot">Cancel anytime. Secure checkout.</div>
          </article>

          {/* Target Batches */}
          <article className="ip-card">
            <div className="ip-hd">
              <h3>Target Batches</h3>
              <p>Teacher-led courses with a fixed plan.</p>
            </div>
            <div className="ip-price">
              <b>Per course</b>
            </div>
            <div className="ip-sub">Valid until your exam date</div>
            <a className="ip-cta ghost" href="#batches">
              Browse courses
            </a>
            <div className="ip-ai off">
              <div className="ip-dlw">
                <DoubtsterLogo uid="bat" />
              </div>
              <div>
                <div className="ip-t1">Doubtster AI</div>
                <div className="ip-t2">
                  Not included. <a href="#global">Get it with Global</a>
                </div>
              </div>
            </div>
            <div className="ip-fl">
              <h4>What&apos;s included</h4>
              <ul className="ip-list">
                <li>
                  <CheckMark />
                  <span>
                    <b>Live and recorded</b> lectures
                  </span>
                </li>
                <li>
                  <CheckMark />
                  <span>A structured batch that runs until your exam</span>
                </li>
                <li>
                  <CheckMark />
                  <span>Targeted exam strategies and notes</span>
                </li>
              </ul>
            </div>
            <div className="ip-foot">Pair with Global for daily practice and AI help.</div>
          </article>
        </div>

        {/* Trust strip */}
        <div className="ip-trust ip-rv">
          <span>
            <svg viewBox="0 0 24 24">
              <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
              <path d="M3 3v5h5" />
            </svg>
            Cancel anytime
          </span>
          <span>
            <svg viewBox="0 0 24 24">
              <path d="M7 17l-4-4 4-4" />
              <path d="M17 7l4 4-4 4" />
              <path d="M3 13h18" />
            </svg>
            Switch plans whenever you want
          </span>
          <span>
            <svg viewBox="0 0 24 24">
              <rect x="4" y="11" width="16" height="10" rx="2" />
              <path d="M8 11V7a4 4 0 0 1 8 0v4" />
            </svg>
            Secure checkout
          </span>
          <span>
            <svg viewBox="0 0 24 24">
              <rect x="5" y="2" width="14" height="20" rx="3" />
              <path d="M11 18h2" />
            </svg>
            Works on every device
          </span>
        </div>

        {/* Real Courses Showcase with Real Images & Location Pricing */}
        <section id="batches" className="ip-section">
          <div className="ip-batches-head ip-rv">
            <div>
              <div className="ip-kick">Target Batches</div>
              <h2>
                Individual courses. <span>Built around your exam.</span>
              </h2>
              <p className="ip-p">
                Live classes, recorded modules and targeted notes — priced automatically for your region.
              </p>
            </div>
            <div className="ip-batches-right">
              <CurrencySelector />
              <span className="ip-loc-chip">Prices in {locationTag}</span>
              <Link to="/courses" className="ip-all-link">
                All courses &rarr;
              </Link>
            </div>
          </div>

          {isCoursesLoading ? (
            <div className="py-16 flex items-center justify-center gap-3 text-slate-500">
              <Loader2 className="w-6 h-6 animate-spin text-[#7664FF]" />
              <span className="text-sm font-medium">Loading live courses…</span>
            </div>
          ) : courses.length === 0 ? (
            <div className="mt-8 p-10 rounded-3xl bg-[#F5F5F7] text-center text-sm text-[#86868B]">
              New Target Batches are opening soon. Check the{' '}
              <Link to="/courses" style={{ color: 'var(--ip-violet)', fontWeight: 600 }}>
                full catalog
              </Link>
              .
            </div>
          ) : (
            <div className="ip-cgrid">
              {courses.map((c, idx) => {
                const isComingSoon = Boolean(
                  c.launch_date &&
                    (c.launch_date.toLowerCase() === 'coming soon' ||
                      (!isNaN(Date.parse(c.launch_date)) && new Date(c.launch_date) > new Date()))
                );
                const imgSrc = !failedImages[c.id] ? c.banner_url || c.thumbnail_url : '';

                const origLocal = getRegionalPrice(c.price_eur || 0, c.regional_prices);
                const discountKey = `${currency.code}_discount`;
                const hasRegionalDiscount = Boolean(
                  c.regional_prices &&
                    typeof c.regional_prices[discountKey] === 'number' &&
                    c.regional_prices[discountKey] > 0
                );
                const hasDiscount =
                  (typeof c.discount_price_eur === 'number' &&
                    c.discount_price_eur > 0 &&
                    c.discount_price_eur < (c.price_eur || Infinity)) ||
                  hasRegionalDiscount;

                const finalLocal = hasDiscount
                  ? getRegionalPrice(
                      c.discount_price_eur || c.price_eur || 0,
                      hasRegionalDiscount ? { [currency.code]: c.regional_prices[discountKey] } : undefined
                    )
                  : origLocal;

                const showStrike = hasDiscount && !c.is_free && origLocal.amount > finalLocal.amount;
                const pctOff =
                  showStrike && origLocal.amount > 0
                    ? Math.round(((origLocal.amount - finalLocal.amount) / origLocal.amount) * 100)
                    : 0;

                return (
                  <article key={c.id} className="ip-ccard">
                    <div className="ip-cimg-wrap">
                      {imgSrc ? (
                        <img
                          src={imgSrc}
                          alt={c.title}
                          className="ip-cimg"
                          loading="lazy"
                          onError={() => setFailedImages((prev) => ({ ...prev, [c.id]: true }))}
                        />
                      ) : (
                        <div
                          className="ip-cimg-fallback"
                          style={{ background: COURSE_GRADIENTS[idx % COURSE_GRADIENTS.length] }}
                        >
                          {c.title}
                        </div>
                      )}
                      {isComingSoon ? (
                        <span className="ip-cbadge open">REGISTRATION OPEN</span>
                      ) : pctOff > 0 ? (
                        <span className="ip-cbadge sale">SAVE {pctOff}%</span>
                      ) : c.lecture_type ? (
                        <span className="ip-cbadge live">{c.lecture_type.toUpperCase()}</span>
                      ) : null}
                    </div>

                    <div className="ip-cbody">
                      <div className="ip-cexam">{c.exam_model_name}</div>
                      <h3 className="ip-ctitle">{c.title}</h3>
                      {c.description && <p className="ip-cdesc">{c.description}</p>}

                      <div className="ip-cfoot">
                        <div className="ip-cprice">
                          {c.is_free || finalLocal.amount === 0 ? (
                            <b>Free</b>
                          ) : (
                            <>
                              <b>{formatPrice(finalLocal.amount, finalLocal.currency)}</b>
                              {showStrike && (
                                <span className="was">{formatPrice(origLocal.amount, origLocal.currency)}</span>
                              )}
                            </>
                          )}
                        </div>
                        <Link to={`/courses/${c.slug || c.id}`} className="ip-ccta">
                          Explore &rarr;
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* Doubtster spotlight */}
        <section id="doubtster" className="ip-section">
          <div className="ip-spot ip-rv">
            <div>
              <div className="ip-kick">
                <div className="ip-dlw anim" style={{ width: 30, height: 30 }}>
                  <DoubtsterLogo uid="spot" />
                </div>
                Coming soon in Global
              </div>
              <h2>
                Stuck at 2 a.m.? <span>Doubtster has the answer.</span>
              </h2>
              <p className="ip-p">
                Doubtster is an AI tutor built for ItaloStudy Global. Ask about any question from your prep, get a
                clear explanation, then watch it as a short video.
              </p>
              <div className="ip-steps">
                <div>
                  <i>1</i>
                  <p>
                    <b>Ask your doubt</b>
                    <span>Type it or paste the question you got wrong.</span>
                  </p>
                </div>
                <div>
                  <i>2</i>
                  <p>
                    <b>Get it explained</b>
                    <span>Step by step, in plain words. Chat is unlimited.</span>
                  </p>
                </div>
                <div>
                  <i>3</i>
                  <p>
                    <b>Watch it as a video</b>
                    <span>One credit makes one short video. Global includes 10.</span>
                  </p>
                </div>
              </div>
              <p className="ip-note">
                Included with <b>Global</b> at launch. Nothing extra to pay.
              </p>
            </div>

            <div className="ip-demo" aria-hidden="true">
              <div className="ip-dhead">
                <div className="ip-dlw anim">
                  <DoubtsterLogo uid="demo" />
                </div>
                Doubtster
              </div>
              <div className="ip-bub me">Why is DNA always copied in the 5&prime; to 3&prime; direction?</div>
              <div className="ip-typing">
                <i />
                <i />
                <i />
              </div>
              <div className="ip-bub ai2">
                DNA polymerase can only add new nucleotides to the 3&prime; end of a growing strand. Here it is as a 40
                second video.
              </div>
              <div className="ip-vid">
                <img src="/doubtster-dna-preview.jpg" alt="" />
                <span className="ip-lbl">DNA replication · 0:40</span>
                <div className="ip-bar">
                  <i />
                </div>
              </div>
              <div className="ip-after">
                <span>
                  <svg viewBox="0 0 24 24">
                    <path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" />
                    <path d="M14 3v6h6M8 13h8M8 17h5" />
                  </svg>
                  Notes
                </span>
                <span>
                  <svg viewBox="0 0 24 24">
                    <rect x="3" y="6" width="14" height="14" rx="2" />
                    <path d="M7 2h12a2 2 0 0 1 2 2v12" />
                  </svg>
                  Flashcards
                </span>
                <span>
                  <svg viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.7M12 17h.01" />
                  </svg>
                  Quiz me
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Compare Table */}
        <section id="compare" className="ip-section">
          <div className="ip-rv" style={{ textAlign: 'center' }}>
            <div className="ip-kick">Compare plans</div>
            <h2>Everything, side by side.</h2>
          </div>
          <div className="ip-cmp ip-rv">
            <table>
              <thead>
                <tr>
                  <th />
                  <th>
                    Explorer<small>Free</small>
                  </th>
                  <th className="f">
                    Global<small>{formatPrice(monthlyEquivalent, activeReg.currency)} / month</small>
                  </th>
                  <th>
                    Batches<small>Per course</small>
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className="g">
                  <td colSpan={4}>Practice</td>
                </tr>
                <tr>
                  <td>Daily questions</td>
                  <td>5 / day</td>
                  <td className="f">All</td>
                  <td>
                    <span className="ip-n">—</span>
                  </td>
                </tr>
                <tr>
                  <td>Learning modules</td>
                  <td>Trial</td>
                  <td className="f">All</td>
                  <td>
                    <span className="ip-n">—</span>
                  </td>
                </tr>
                <tr>
                  <td>Practice exams</td>
                  <td>
                    <TableCheck />
                  </td>
                  <td className="f">
                    <TableCheck />
                  </td>
                  <td>
                    <span className="ip-n">—</span>
                  </td>
                </tr>
                <tr>
                  <td>Mock simulations</td>
                  <td>1 free</td>
                  <td className="f">
                    <TableCheck />
                  </td>
                  <td>
                    <span className="ip-n">—</span>
                  </td>
                </tr>
                <tr>
                  <td>Detailed explanations</td>
                  <td>
                    <span className="ip-n">—</span>
                  </td>
                  <td className="f">
                    <TableCheck />
                  </td>
                  <td>
                    <span className="ip-n">—</span>
                  </td>
                </tr>
                <tr>
                  <td>Exam analytics</td>
                  <td>Basic</td>
                  <td className="f">Full</td>
                  <td>
                    <span className="ip-n">—</span>
                  </td>
                </tr>
                <tr className="g">
                  <td colSpan={4}>Doubtster AI (Launching soon)</td>
                </tr>
                <tr>
                  <td>AI tutor chat</td>
                  <td>
                    <span className="ip-n">—</span>
                  </td>
                  <td className="f">Unlimited</td>
                  <td>
                    <span className="ip-n">—</span>
                  </td>
                </tr>
                <tr>
                  <td>Explanation videos</td>
                  <td>
                    <span className="ip-n">—</span>
                  </td>
                  <td className="f">10 credits</td>
                  <td>
                    <span className="ip-n">—</span>
                  </td>
                </tr>
                <tr className="g">
                  <td colSpan={4}>Admission</td>
                </tr>
                <tr>
                  <td>
                    24/7 CEnT-S seat tracker{' '}
                    <span className="ip-tgw">
                      <TelegramIcon size={16} />
                    </span>
                  </td>
                  <td>
                    <span className="ip-n">—</span>
                  </td>
                  <td className="f">
                    <TableCheck />
                  </td>
                  <td>
                    <span className="ip-n">—</span>
                  </td>
                </tr>
                <tr>
                  <td>University selection support</td>
                  <td>
                    <span className="ip-n">—</span>
                  </td>
                  <td className="f">
                    <TableCheck />
                  </td>
                  <td>
                    <span className="ip-n">—</span>
                  </td>
                </tr>
                <tr className="g">
                  <td colSpan={4}>Teaching</td>
                </tr>
                <tr>
                  <td>Live and recorded lectures</td>
                  <td>
                    <span className="ip-n">—</span>
                  </td>
                  <td className="f">
                    <span className="ip-n">—</span>
                  </td>
                  <td>
                    <TableCheck />
                  </td>
                </tr>
                <tr>
                  <td>Batch valid until exam date</td>
                  <td>
                    <span className="ip-n">—</span>
                  </td>
                  <td className="f">
                    <span className="ip-n">—</span>
                  </td>
                  <td>
                    <TableCheck />
                  </td>
                </tr>
                <tr>
                  <td>Exam strategies and notes</td>
                  <td>
                    <span className="ip-n">—</span>
                  </td>
                  <td className="f">
                    <span className="ip-n">—</span>
                  </td>
                  <td>
                    <TableCheck />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="ip-section">
          <div className="ip-faq">
            <div className="ip-rv">
              <div className="ip-kick">FAQ</div>
              <h2>
                Questions? <span>Answers.</span>
              </h2>
              <p className="ip-p">
                Still unsure which plan fits? Start with Explorer. You can upgrade in one click whenever you are ready.
              </p>
            </div>
            <div className="ip-rv">
              <details open>
                <summary>
                  Is Explorer really free?
                  <i />
                </summary>
                <p>
                  Yes. Explorer gives you daily questions, a trial module, a mock simulation and basic analytics at no
                  cost, for as long as you like.
                </p>
              </details>
              <details>
                <summary>
                  What is Doubtster, and how do credits work?
                  <i />
                </summary>
                <p>
                  Doubtster is our upcoming AI tutor inside ItaloStudy Global. Asking questions and getting written
                  answers will be unlimited. Credits are only used to make explanation videos: one credit makes one
                  video, and Global includes 10 at launch.
                </p>
              </details>
              <details>
                <summary>
                  What happens when my 10 credits run out?
                  <i />
                </summary>
                <p>
                  You can keep chatting with Doubtster for free. If you want more videos, you can get more credits on
                  Doubtster.
                </p>
              </details>
              <details>
                <summary>
                  What is the difference between Global and Target Batches?
                  <i />
                </summary>
                <p>
                  Global is your daily practice platform: questions, modules, mocks, analytics, admission support and
                  Doubtster. Target Batches are teacher-led courses with live and recorded lectures, valid until your
                  exam date. Many students use both.
                </p>
              </details>
              <details>
                <summary>
                  Do I need a separate plan for each exam?
                  <i />
                </summary>
                <p>
                  No. One Global plan gives you access to every exam on ItaloStudy: IMAT, CEnT-S, TIL-I, Bocconi, IELTS,
                  SAT and TOLC. No extra charges, no add-ons.
                </p>
              </details>
              <details>
                <summary>
                  Monthly or quarterly?
                  <i />
                </summary>
                <p>
                  Same plan, same features. Quarterly is billed every three months and costs less per month, which suits
                  students who are a few months from their exam.
                </p>
              </details>
              <details>
                <summary>
                  Which exams do you cover?
                  <i />
                </summary>
                <p>CEnT-S, IMAT, TOLC, TIL-I, Bocconi, IELTS and SAT. One Global plan covers all of them.</p>
              </details>
            </div>
          </div>
        </section>

        {/* Final Dark CTA */}
        <div className="ip-final ip-rv" ref={finalRef}>
          <h2>
            Your exam date is fixed.
            <br />
            <span>Your score isn&apos;t.</span>
          </h2>
          <p className="ip-p">
            Get Global and practise with everything ItaloStudy has, including mocks, explanations and seat alerts.
          </p>
          <div className="ip-row">
            <a className="ip-cta solid" href={appCheckoutUrl}>
              Get Global
            </a>
            <a className="ip-cta ghost" href={appSignupExplorerUrl}>
              Start for free
            </a>
          </div>
        </div>

      </main>

      {/* Universal Footer */}
      <Footer />

      {/* Mobile Sticky Bottom Bar */}
      <div className={`ip-sbar${showStickyBar ? ' show' : ''}`}>
        <div>
          <small>Global, with full access</small>
          <b>{formatPrice(monthlyEquivalent, activeReg.currency)} / month</b>
        </div>
        <a href={appCheckoutUrl}>Get Global</a>
      </div>
    </div>
  );
}
