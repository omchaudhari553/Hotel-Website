import { Link } from 'react-router-dom';
import { CalendarCheck, ExternalLink, CheckCircle2, Download, Layers, ArrowRight, QrCode, FileCheck2 } from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import PageContainer from '../components/layout/PageContainer';
import SectionHeading from '../components/common/SectionHeading';
import DemoPlayer from '../components/product/DemoPlayer';
import ScreenshotGallery from '../components/product/ScreenshotGallery';
import Button from '../components/common/Button';
import { desktopRelease, webAppInfo } from '../data/releases';

const demoHighlights = [
  'Interactive Live Controls',
  'Real GST & KOT Flow',
  'No Sign-In Needed to Try',
  'Windows & Web Preview',
];

export default function Demo() {
  useDocumentTitle(
    'Product Demo',
    'Try Aajaika live: explore Hotel Overview, KOT & GST Billing, Menu & Stock, Dining Hall Tables, and Payment Reports.'
  );

  return (
    <div className="pb-20">
      {/* Polished Hero Header with Uploaded Background Image */}
      <section
        className="relative overflow-hidden border-b border-[#E7E5E4] bg-cover bg-center bg-no-repeat pt-12 pb-12 sm:pt-16 sm:pb-14"
        style={{ backgroundImage: "url('/images/demo-hero-bg.jpg')" }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 left-1/2 -translate-x-1/2 h-[300px] w-[640px] rounded-full bg-gradient-to-r from-[#7C2D12]/8 via-[#F59E0B]/15 to-[#7C2D12]/8 blur-3xl"
        />
        <PageContainer className="relative text-center">
          <div className="mx-auto max-w-3xl space-y-5">
            <div className="inline-flex items-center justify-center gap-2.5">
              <span aria-hidden="true" className="h-[2px] w-6 rounded-full bg-[#B45309]" />
              <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] text-[#B45309]">
                Interactive Product Walkthrough · v{desktopRelease.version}
              </span>
              <span aria-hidden="true" className="h-[2px] w-6 rounded-full bg-[#B45309]" />
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight font-display leading-[1.12] bg-gradient-to-r from-[#431407] via-[#7C2D12] to-[#D97706] bg-clip-text text-transparent">
              See how Aajaika works in daily operations
            </h1>

            <p className="mx-auto max-w-xl text-sm sm:text-[15px] text-[#78716C] leading-relaxed">
              Test live KOTs, GST billing calculations, table statuses, and payment summaries right
              here—or request a guided session with our team.
            </p>

            <div className="hidden sm:flex flex-wrap items-center justify-center gap-2.5 pt-1">
              {demoHighlights.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#E7E5E4] bg-[#FFFFFF] px-3.5 py-1.5 text-xs font-semibold text-[#1C1917] shadow-2xs"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#10B981]" />
                  {item}
                </span>
              ))}
            </div>

            <div className="mx-auto grid max-w-xs grid-cols-1 items-center justify-center gap-3 pt-2 sm:flex sm:max-w-none sm:flex-wrap">
              <Button to="/contact?enquiry=demo" variant="primary" size="lg" className="w-full sm:w-auto">
                <CalendarCheck className="h-5 w-5" />
                Request a Live Demo
              </Button>
              <Button
                href={webAppInfo.url}
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
                size="lg"
                className="w-full sm:w-auto"
              >
                Open Web App
                <ExternalLink className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </PageContainer>
      </section>

      {/* Interactive Live Demo Player */}
      <section className="pt-12 sm:pt-14">
        <PageContainer>
          <DemoPlayer />
        </PageContainer>
      </section>

      {/* Module Workspace Preview */}
      <section className="mt-20">
        <PageContainer>
          <SectionHeading
            eyebrow="Screen Gallery"
            title="Detailed module previews"
            description="Switch through each module in the Feature List to inspect daily operations and billing screens."
          />
          <div className="mt-10">
            <ScreenshotGallery />
          </div>

          {/* Rich Bottom CTA Banner matching Home & Features */}
          <div className="mt-16 relative overflow-hidden rounded-[24px] bg-gradient-to-br from-[#2B0C04] via-[#431407] to-[#632009] p-8 sm:p-12 text-white shadow-2xl">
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
