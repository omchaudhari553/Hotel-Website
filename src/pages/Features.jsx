import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Download,
  ArrowRight,
  CheckCircle2,
  Layers,
  QrCode,
  FileCheck2,
} from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import PageContainer from '../components/layout/PageContainer';
import FeatureShowcase from '../components/feature/FeatureShowcase';
import { useSiteContent } from '../context/SiteContentContext';

const quickHighlights = [
  '8 Integrated Hotel & Restro Modules',
  'GST Billing & 80mm Thermal Print',
  'Live KOT, Tables & QR Ordering',
  'Windows Desktop + Web Access',
];

export default function Features() {
  const { features } = useSiteContent();

  useDocumentTitle(
    'Features',
    'Explore Aajaika features: Hotel Overview, KOT, Billing & GST Invoices, Tables & QR Ordering, Menu Items, Payments & UPI QR, Purchase & Stock, and Staff & Reports.'
  );

  const [activeSlide, setActiveSlide] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return undefined;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % features.length);
    }, 2600);
    return () => clearInterval(timer);
  }, [paused]);

  const total = features.length;

  const getOrbitStyle = (index) => {
    const offset = (index - activeSlide + total) % total;

    if (offset === 0) {
      return { x: 0, y: 12, scale: 1, opacity: 1, zIndex: 30, rotate: 0 };
    }
    if (offset === 1) {
      return { x: 145, y: -12, scale: 0.78, opacity: 0.88, zIndex: 20, rotate: 4 };
    }
    if (offset === total - 1) {
      return { x: -145, y: -12, scale: 0.78, opacity: 0.88, zIndex: 20, rotate: -4 };
    }
    if (offset === 2) {
      return { x: 95, y: -46, scale: 0.6, opacity: 0.45, zIndex: 10, rotate: 6 };
    }
    if (offset === total - 2) {
      return { x: -95, y: -46, scale: 0.6, opacity: 0.45, zIndex: 10, rotate: -6 };
    }
    return { x: 0, y: -56, scale: 0.5, opacity: 0, zIndex: 0, rotate: 0 };
  };

  return (
    <div className="pb-20">
      {/* Hero Header with Uploaded Background Image + Left-Aligned Content + Orbiting Feature Slides */}
      <section
        className="relative overflow-hidden border-b border-[#E7E5E4] bg-cover bg-center bg-no-repeat py-10 sm:py-12 lg:py-14"
        style={{ backgroundImage: "url('/images/features-hero-bg.svg')" }}
      >
        {/* Subtle readability wash on mobile/left white-space */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#FFFBF5]/95 via-[#FFFBF5]/75 to-transparent lg:from-[#FFFBF5]/90 lg:via-[#FFFBF5]/45 lg:to-transparent"
        />

        <PageContainer className="relative">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Left Column: Centered on mobile, left-aligned on desktop */}
            <div className="lg:col-span-6 space-y-4 text-center lg:text-left">
              <div className="inline-flex items-center justify-center lg:justify-start gap-2.5">
                <span aria-hidden="true" className="h-[2px] w-6 rounded-full bg-[#B45309]" />
                <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] text-[#B45309]">
                  Product Capabilities · 8 Core Modules
                </span>
                <span aria-hidden="true" className="lg:hidden h-[2px] w-6 rounded-full bg-[#B45309]" />
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#1C1917] font-display leading-[1.12] text-balance">
                Built for practical{' '}
                <span className="bg-gradient-to-r from-[#7C2D12] to-[#D97706] bg-clip-text text-transparent">
                  hospitality workflows
                </span>
              </h1>

              <p className="mx-auto lg:mx-0 max-w-lg text-sm sm:text-[15px] text-[#57534E] leading-relaxed">
                Every module in Aajaika is designed to keep billing counters fast, kitchen orders
                synchronised, inventory accurate, and daily GST reporting effortless.
              </p>

              {/* Quick Highlight Strip */}
              <div className="hidden sm:flex flex-wrap items-center gap-2 pt-1">
                {quickHighlights.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#E7E5E4] bg-[#FFFFFF]/95 px-3 py-1.5 text-xs font-semibold text-[#1C1917] shadow-2xs"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#10B981]" />
                    {item}
                  </span>
                ))}
              </div>
            </div>

            {/* Right Column: Orbiting / Rotating Feature Image Slides */}
            <div
              className="lg:col-span-6 flex flex-col items-center"
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
            >
              <div className="relative flex h-[260px] sm:h-[330px] w-full max-w-[520px] items-center justify-center overflow-hidden sm:overflow-visible">
                {features.map((feature, index) => {
                  const orbit = getOrbitStyle(index);
                  const isActive = index === activeSlide;

                  return (
                    <motion.button
                      key={feature.id}
                      type="button"
                      onClick={() => setActiveSlide(index)}
                      animate={{
                        x: orbit.x,
                        y: orbit.y,
                        scale: orbit.scale,
                        opacity: orbit.opacity,
                        rotate: orbit.rotate,
                      }}
                      transition={{
                        type: 'spring',
                        stiffness: 180,
                        damping: 22,
                      }}
                      style={{ zIndex: orbit.zIndex }}
                      aria-label={`Preview ${feature.title}`}
                      className={`absolute w-[240px] sm:w-[300px] overflow-hidden rounded-[16px] border-2 bg-[#FFFFFF] text-left shadow-2xl cursor-pointer ${isActive
                        ? 'border-[#F59E0B] shadow-[#7C2D12]/25'
                        : 'border-white/80 shadow-[#7C2D12]/10'
                        }`}
                    >
                      <div className="aspect-[16/10] w-full overflow-hidden bg-[#FFFBF5]">
                        <img
                          src={feature.image}
                          alt={feature.title}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div className="flex items-center justify-between gap-2 border-t border-[#E7E5E4] bg-[#FFFFFF]/95 px-3 py-2">
                        <span className="truncate text-xs font-bold text-[#1C1917]">
                          {feature.title}
                        </span>
                        <span className="shrink-0 rounded-full bg-[#FFF7ED] px-2 py-0.5 text-[10px] font-bold text-[#B45309]">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                      </div>
                    </motion.button>
                  );
                })}
              </div>

              {/* Orbit Indicator Dots */}
              <div className="mt-3 flex items-center gap-1.5 rounded-full border border-[#E7E5E4] bg-[#FFFFFF]/90 px-3 py-1.5 shadow-xs">
                {features.map((f, i) => (
                  <button
                    key={f.id}
                    type="button"
                    aria-label={`Select ${f.title}`}
                    onClick={() => setActiveSlide(i)}
                    className={`h-2 rounded-full transition-all cursor-pointer ${activeSlide === i
                      ? 'w-6 bg-gradient-to-r from-[#7C2D12] to-[#F59E0B]'
                      : 'w-2 bg-[#D6D3D1] hover:bg-[#B45309]/50'
                      }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </PageContainer>
      </section>

      {/* Main Feature Showcase */}
      <section className="pt-2 sm:pt-4">
        <PageContainer>
          <FeatureShowcase />

          {/* Rich Bottom CTA Banner matching Home CTA */}
          <div className="mt-12 relative overflow-hidden rounded-[24px] bg-gradient-to-br from-[#2B0C04] via-[#431407] to-[#632009] p-8 sm:p-12 text-white shadow-2xl">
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
      </section>
    </div>
  );
}
