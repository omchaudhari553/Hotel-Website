import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Check,
  CheckCircle2,
  ArrowRight,
  Download,
  ShieldCheck,
  MonitorSmartphone,
  Headphones,
  Building2,
  Layers,
  Crown,
  QrCode,
  FileCheck2,
} from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import PageContainer from '../components/layout/PageContainer';
import Button from '../components/common/Button';
import { useSiteContent } from '../context/SiteContentContext';

const planIcons = {
  trial: ShieldCheck,
  single_hotel: Building2,
  branch_plan: Layers,
  unlimited_branch: Crown,
};

export default function Pricing() {
  const { plans } = useSiteContent();
  const [billingCycle, setBillingCycle] = useState('MONTHLY');
  const [recommendedId, setRecommendedId] = useState('branch_plan');

  useDocumentTitle(
    'Pricing & Plans',
    'Explore Aajaika 7-Day Free Trial, Single Hotel, Branch Plan, and Unlimited Branch Plan subscriptions.'
  );

  const paidPlans = plans.filter((p) => p.id !== 'trial');
  const displayedPlans = billingCycle === 'MONTHLY' ? plans : paidPlans;

  return (
    <div className="relative overflow-hidden bg-[#FFFBF5] py-14 sm:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[440px] bg-[radial-gradient(ellipse_75%_55%_at_50%_0%,rgba(245,158,11,0.16),transparent_70%)]"
      />
      <motion.div
        aria-hidden="true"
        animate={{ y: [0, -14, 0], opacity: [0.3, 0.55, 0.3] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -left-20 top-12 h-64 w-64 rounded-full bg-gradient-to-br from-[#F59E0B]/25 to-[#EA580C]/10 blur-3xl"
      />
      <motion.div
        aria-hidden="true"
        animate={{ y: [0, 14, 0], opacity: [0.25, 0.5, 0.25] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -right-20 top-24 h-64 w-64 rounded-full bg-gradient-to-br from-[#7C2D12]/15 to-[#F59E0B]/20 blur-3xl"
      />
      <PageContainer className="relative !max-w-[1380px]">
        {/* Executive Header */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mx-auto max-w-3xl text-center space-y-3"
        >
          <div className="inline-flex items-center justify-center gap-2.5">
            <span aria-hidden="true" className="h-[2px] w-6 rounded-full bg-[#B45309]" />
            <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] text-[#B45309]">
              Aajaika Commercial Pricing
            </span>
            <span aria-hidden="true" className="h-[2px] w-6 rounded-full bg-[#B45309]" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#1C1917] font-display">
            Select the right plan for your{' '}
            <span className="bg-gradient-to-r from-[#7C2D12] via-[#B45309] to-[#EA580C] bg-clip-text text-transparent">
              hotel network
            </span>
          </h1>
          <p className="text-sm sm:text-base text-[#57534E]">
            Start with a 7-Day Free Trial or choose Monthly or Annual billing below.
          </p>
        </motion.div>

        {/* Clean Centered Billing Cycle Toggle */}
        <div className="mt-8 flex justify-center">
          <div className="inline-flex items-center rounded-full border border-[#E7E5E4] bg-[#FFFFFF] p-1.5 shadow-md">
            <button
              type="button"
              onClick={() => setBillingCycle('MONTHLY')}
              className={`rounded-full px-7 py-2.5 text-sm font-semibold transition-all cursor-pointer ${
                billingCycle === 'MONTHLY'
                  ? 'bg-gradient-to-r from-[#431407] to-[#7C2D12] text-white shadow-sm'
                  : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setBillingCycle('ANNUAL')}
              className={`rounded-full px-7 py-2.5 text-sm font-semibold transition-all cursor-pointer ${
                billingCycle === 'ANNUAL'
                  ? 'bg-gradient-to-r from-[#431407] to-[#7C2D12] text-white shadow-sm'
                  : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              Annual
            </button>
          </div>
        </div>

        {/* Clean Equal-Height Executive Plan Cards with Gradients & Motion */}
        <div
          className={`mt-8 mx-auto grid grid-cols-1 gap-4 sm:gap-5 items-stretch ${
            billingCycle === 'MONTHLY'
              ? 'max-w-[1380px] md:grid-cols-2 lg:grid-cols-4'
              : 'max-w-6xl lg:grid-cols-3'
          }`}
        >
          {displayedPlans.map((plan, idx) => {
            const isMatched = recommendedId === plan.id;
            const rawPrice =
              billingCycle === 'MONTHLY' ? plan.monthlyPrice : plan.yearlyPrice;
            const period =
              billingCycle === 'MONTHLY' ? plan.monthlyPeriod : plan.yearlyPeriod;
            const Icon = planIcons[plan.id] || Building2;

            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.35, delay: idx * 0.08 }}
                onClick={() => setRecommendedId(plan.id)}
                className={`group relative overflow-hidden rounded-2xl flex flex-col justify-between transition-shadow duration-200 cursor-pointer ${
                  isMatched
                    ? 'border-2 border-[#B45309] bg-gradient-to-b from-[#FFFFFF] via-[#FFF9F2] to-[#FFF2E2] ring-4 ring-[#F59E0B]/15 shadow-[0_24px_54px_-16px_rgba(124,45,18,0.24)]'
                    : 'border border-[#E7E5E4] bg-gradient-to-b from-[#FFFFFF] to-[#FFFBF5] shadow-[0_8px_24px_-12px_rgba(28,25,23,0.07)] hover:border-[#FDBA74] hover:shadow-[0_18px_40px_-14px_rgba(124,45,18,0.14)]'
                }`}
              >
                {/* Top Gradient Accent Bar */}
                <div
                  className={`h-1.5 w-full transition-all duration-300 ${
                    isMatched
                      ? 'bg-gradient-to-r from-[#7C2D12] via-[#F59E0B] to-[#EA580C]'
                      : 'bg-gradient-to-r from-[#F5EFE6] via-[#FDBA74]/60 to-[#F5EFE6] group-hover:from-[#9A3412] group-hover:via-[#F59E0B] group-hover:to-[#D97706]'
                  }`}
                />

                <div className="p-5 sm:p-5.5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-1.5 min-h-[36px]">
                      <div className="flex items-center gap-2 min-w-0">
                        <div
                          className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-transform duration-200 group-hover:scale-105 ${
                            isMatched
                              ? 'bg-gradient-to-br from-[#431407] to-[#9A3412] text-[#FCD34D] shadow-xs'
                              : 'bg-gradient-to-br from-[#FFF7ED] to-[#FFEDD5] border border-[#FED7AA] text-[#9A3412]'
                          }`}
                        >
                          <Icon className="h-4 w-4" />
                        </div>
                        <h2 className="text-[15px] sm:text-base font-bold text-[#1C1917] font-display leading-tight whitespace-nowrap">
                          {plan.name}
                        </h2>
                      </div>

                      {isMatched && (
                        <span className="shrink-0 whitespace-nowrap rounded-full bg-gradient-to-r from-[#7C2D12] to-[#D97706] px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white shadow-xs">
                          Best Match
                        </span>
                      )}
                    </div>

                    <p className="mt-3 min-h-[60px] text-[13px] text-[#57534E] leading-relaxed">
                      {plan.tagline}
                    </p>

                    {/* Balanced Animated Price */}
                    <div className="mt-4 pb-4 border-b border-[#E7E5E4]">
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={`${plan.id}-${billingCycle}`}
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          transition={{ duration: 0.2 }}
                          className="flex items-baseline gap-1.5"
                        >
                          <span className="text-2xl sm:text-[28px] font-extrabold tracking-tight text-[#1C1917] font-display tabular-nums">
                            {rawPrice}
                          </span>
                          <span className="text-xs font-medium text-[#78716C] whitespace-nowrap">
                            {period}
                          </span>
                        </motion.div>
                      </AnimatePresence>
                      <p className="mt-1.5 min-h-[32px] text-[11px] font-medium text-[#9A3412] leading-snug">
                        {plan.details.scope} · {plan.details.limits}
                      </p>
                    </div>

                    {/* Checklist */}
                    <ul className="mt-4 space-y-2">
                      {plan.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-[13px] text-[#44403C] leading-snug">
                          <Check className="h-3.5 w-3.5 shrink-0 text-[#059669] mt-0.5 stroke-[2.5]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#F5EFE6]">
                    <Button
                      to={`/contact?enquiry=pricing&plan=${plan.id}&cycle=${billingCycle.toLowerCase()}`}
                      variant={isMatched ? 'primary' : 'secondary'}
                      size="md"
                      className={`w-full whitespace-nowrap text-[13px] px-3 ${
                        isMatched
                          ? 'bg-gradient-to-r from-[#7C2D12] via-[#B45309] to-[#D97706] shadow-[0_10px_24px_-6px_rgba(180,83,9,0.4)]'
                          : ''
                      }`}
                    >
                      {plan.ctaLabel}
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </Button>
                    <p className="mt-2.5 text-center text-[11px] text-[#78716C]">
                      {plan.details.tax} · Desktop &amp; Web included
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* 3-Column Commercial Assurances */}
        <div className="mt-8 mx-auto max-w-6xl grid grid-cols-1 gap-4 md:grid-cols-3">
          {[
            {
              icon: ShieldCheck,
              title: '18% GST Compliant Billing',
              desc: 'Transparent tax invoices and clear renewal terms with no hidden fees.',
            },
            {
              icon: MonitorSmartphone,
              title: 'Windows Desktop + Web',
              desc: 'Counter POS and owner dashboard access included across paid tiers.',
            },
            {
              icon: Headphones,
              title: 'Guided Onboarding',
              desc: 'Menu setup, thermal printer configuration, and responsive support.',
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-xl border border-[#E7E5E4] bg-[#FFFFFF] p-5 flex items-start gap-3.5"
              >
                <div className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FFF7ED] border border-[#FED7AA] text-[#9A3412]">
                  <Icon className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#1C1917]">{item.title}</h3>
                  <p className="mt-0.5 text-xs text-[#57534E] leading-relaxed">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Rich Bottom CTA Banner matching Home & Features CTA */}
        <div className="mt-14 mx-auto max-w-6xl relative overflow-hidden rounded-[24px] bg-gradient-to-br from-[#2B0C04] via-[#431407] to-[#632009] p-8 sm:p-12 text-white shadow-2xl">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 top-1/2 -translate-y-1/2 h-[360px] w-[360px] rounded-full bg-[#F59E0B]/20 blur-3xl"
          />

          <div className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Left Copy & CTAs */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-[14px] bg-gradient-to-br from-[#EA580C] to-[#F59E0B] text-white shadow-lg shadow-[#F59E0B]/25">
                <Layers className="h-6 w-6" />
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-extrabold tracking-tight text-white font-display leading-[1.15]">
                Ready to simplify your hotel &amp; restaurant?
              </h2>

              <p className="max-w-xl text-sm sm:text-base text-white/80 leading-relaxed">
                Manage KOT, GST billing, QR ordering, inventory, and daily reports from one smart
                platform.
              </p>

              {/* 2x2 Checkmark Highlights */}
              <div className="grid grid-cols-2 gap-x-3 sm:gap-x-6 gap-y-2 max-w-md pt-1">
                {[
                  '28 Days Free Trial',
                  'No Credit Card Required',
                  'GST Ready',
                  'Free Setup Support',
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2 text-xs sm:text-sm font-medium text-white/90">
                    <span className="inline-flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-[#10B981] text-white">
                      <CheckCircle2 className="h-3 w-3" />
                    </span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-1 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3 pt-2">
                <Link
                  to="/contact?enquiry=demo"
                  className="inline-flex items-center justify-center gap-2 rounded-[12px] bg-gradient-to-r from-[#EA580C] to-[#F59E0B] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-[#F59E0B]/25 transition-all hover:brightness-110"
                >
                  Request a Demo
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/download"
                  className="inline-flex items-center justify-center gap-2 rounded-[12px] bg-white px-5 py-3 text-sm font-semibold text-[#431407] shadow-sm transition-colors hover:bg-[#FFF7ED]"
                >
                  <Download className="h-4 w-4" />
                  Download Desktop
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-[12px] border border-white/25 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/15"
                >
                  Contact Sales
                </Link>
              </div>
            </div>

            {/* Right Tilted Tablet Mockup with Real Aajaika Dashboard & Floating Badges */}
            <div className="lg:col-span-5 relative flex items-center justify-center py-6">
              <div className="relative w-full max-w-[420px] lg:rotate-2 transition-transform duration-500 hover:rotate-0">
                <div className="overflow-hidden rounded-[20px] border-[5px] border-[#5C2412] bg-[#FFFFFF] shadow-2xl flex">
                  <div className="w-20 sm:w-24 shrink-0 bg-[#2A0B03] p-2 sm:p-3 flex flex-col justify-between text-white">
                    <div className="space-y-2.5">
                      <div className="flex items-center gap-1.5 border-b border-white/10 pb-2">
                        <img
                          src="/images/aajaika-logo.png"
                          alt="Aajaika Logo"
                          className="h-5 w-5 shrink-0 object-contain"
                        />
                        <span className="text-[11px] font-bold tracking-tight">Aajaika</span>
                      </div>
                      <div className="space-y-1 text-[9px]">
                        <div className="rounded bg-gradient-to-r from-[#7C2D12] to-[#B45309] px-2 py-1 font-semibold text-white">
                          Overview
                        </div>
                        <div className="px-2 py-0.5 text-white/70">KOT</div>
                        <div className="px-2 py-0.5 text-white/70">Billing</div>
                        <div className="px-2 py-0.5 text-white/70">Tables</div>
                        <div className="px-2 py-0.5 text-white/70">Menu</div>
                      </div>
                    </div>
                    <div className="rounded bg-[#B45309]/40 border border-[#F59E0B]/30 px-1.5 py-1 text-center text-[8px] font-semibold text-[#FDE68A]">
                      Pro Active
                    </div>
                  </div>

                  <div className="flex-1 bg-[#FFFBF5] p-3.5 space-y-3">
                    <div className="flex items-center justify-between border-b border-[#E7E5E4] pb-2">
                      <span className="text-[11px] font-bold text-[#1C1917]">Hotel Dashboard</span>
                      <span className="rounded-full bg-[#FFF7ED] border border-[#FED7AA] px-2 py-0.5 text-[9px] font-semibold text-[#B45309]">
                        Main Branch
                      </span>
                    </div>

                    <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
                      <div className="rounded-lg border border-[#E7E5E4] bg-white p-2">
                        <p className="text-[8px] font-medium text-[#78716C]">Today&apos;s Sales</p>
                        <p className="text-[11px] font-extrabold text-[#B45309]">₹48,250</p>
                      </div>
                      <div className="rounded-lg border border-[#E7E5E4] bg-white p-2">
                        <p className="text-[8px] font-medium text-[#78716C]">Available</p>
                        <p className="text-[11px] font-extrabold text-[#10B981]">5 / 21</p>
                      </div>
                      <div className="rounded-lg border border-[#E7E5E4] bg-white p-2">
                        <p className="text-[8px] font-medium text-[#78716C]">Occupied</p>
                        <p className="text-[11px] font-extrabold text-[#EF4444]">16 / 21</p>
                      </div>
                    </div>

                    <div className="rounded-lg border border-[#E7E5E4] bg-white p-2.5 space-y-1.5">
                      <div className="flex items-center justify-between text-[9px] font-bold text-[#78716C] border-b border-[#E7E5E4] pb-1">
                        <span>BILL REQUESTS</span>
                        <span className="text-[#B45309]">Live</span>
                      </div>
                      {[
                        { id: 'Table 02', amt: '₹189', badge: 'Unpaid', cls: 'bg-[#FEF2F2] text-[#EF4444]' },
                        { id: 'Table 04', amt: '₹420', badge: 'Settled', cls: 'bg-[#ECFDF5] text-[#059669]' },
                        { id: 'Table 09', amt: '₹1,450', badge: 'QR Order', cls: 'bg-[#FFF7ED] text-[#B45309]' },
                      ].map((row) => (
                        <div key={row.id} className="flex items-center justify-between text-[10px]">
                          <span className="font-semibold text-[#1C1917]">{row.id}</span>
                          <div className="flex items-center gap-1.5">
                            <span className={`rounded px-1.5 py-0.5 text-[8px] font-semibold ${row.cls}`}>
                              {row.badge}
                            </span>
                            <span className="font-bold text-[#1C1917]">{row.amt}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="absolute right-2 sm:-right-3 -top-3 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-[#431407]/95 px-3 py-1.5 text-[11px] font-semibold text-white shadow-lg backdrop-blur-sm">
                  <QrCode className="h-3.5 w-3.5 text-[#F59E0B]" />
                  <span>QR Table Order</span>
                </div>

                <div className="hidden sm:flex absolute -right-5 top-1/2 -translate-y-1/2 items-center gap-2.5 rounded-[12px] border border-[#E7E5E4] bg-[#FFFFFF] px-3 py-2 text-[#1C1917] shadow-xl">
                  <div>
                    <p className="text-xs font-extrabold text-[#059669]">+18%</p>
                    <p className="text-[10px] font-medium text-[#78716C]">Today&apos;s Sales</p>
                  </div>
                  <svg viewBox="0 0 40 20" className="h-5 w-10">
                    <path
                      d="M2 16 L14 11 L24 13 L38 3"
                      fill="none"
                      stroke="#10B981"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>

                <div className="absolute left-2 sm:-left-4 -bottom-3 inline-flex items-center gap-2 rounded-[10px] border border-[#A7F3D0] bg-[#ECFDF5] px-3 py-1.5 text-xs font-bold text-[#059669] shadow-xl">
                  <FileCheck2 className="h-4 w-4 text-[#10B981]" />
                  <span>GST Invoice Ready</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </PageContainer>
    </div>
  );
}
