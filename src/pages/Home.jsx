import { useState } from 'react';
import {
  ArrowRight,
  Download,
  ExternalLink,
  Monitor,
  Globe,
  CheckCircle2,
  Layers,
  QrCode,
  FileCheck2,
  Utensils,
  Printer,
  ReceiptIndianRupee,
  CreditCard,
  LifeBuoy,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import PageContainer from '../components/layout/PageContainer';
import Button from '../components/common/Button';
import SectionHeading from '../components/common/SectionHeading';
import FeatureCard from '../components/feature/FeatureCard';
import ScreenshotGallery from '../components/product/ScreenshotGallery';
import FAQItem from '../components/common/FAQItem';
import { useSiteContent } from '../context/SiteContentContext';
import { webAppInfo } from '../data/releases';

const trustItems = [
  'Windows Desktop & Web Access',
  'Built for Hotels, Restaurants & Cafés',
  'Thermal & Standard Invoice Printing',
  'Guided Onboarding & Technical Support',
];

const howItWorksSteps = [
  {
    step: '01',
    tag: 'Floor & QR',
    title: 'Select Table or QR Order',
    desc: 'Pick an available dining table, start a takeaway bill, or accept direct contactless guest orders via table QR.',
    moduleName: 'Tables & QR Ordering',
    Icon: Utensils,
  },
  {
    step: '02',
    tag: 'Kitchen Sync',
    title: 'Send KOT to Kitchen',
    desc: 'Add menu items with variants and dispatch an instant Kitchen Order Ticket to prep counters.',
    moduleName: 'KOT Module',
    Icon: Printer,
  },
  {
    step: '03',
    tag: 'GST Billing',
    title: 'Generate Bill & Print',
    desc: 'Convert served KOTs into an itemised GST invoice and print 80mm thermal or A4 receipts.',
    moduleName: 'Billing / Invoices',
    Icon: ReceiptIndianRupee,
  },
  {
    step: '04',
    tag: 'Settlement',
    title: 'Collect & Track Reports',
    desc: 'Settle via Cash, Card, or UPI QR and monitor live sales, stock, and GST reports.',
    moduleName: 'Payments & Reports',
    Icon: CreditCard,
  },
];

export default function Home({ previewHomeData = null, previewFeatures = null } = {}) {
  const { features: siteFeatures, faqs, getPage } = useSiteContent();
  const homePage = getPage('home');
  const homeData = previewHomeData || homePage?.data || {};
  const features =
    Array.isArray(previewFeatures) && previewFeatures.length > 0
      ? previewFeatures.map((f) => ({
        ...f,
        id: f.slug || f.id,
        image: f.imageUrl || f.image,
      }))
      : siteFeatures;
  const [activeWorkflowStep, setActiveWorkflowStep] = useState(0);
  const currentStep = howItWorksSteps[activeWorkflowStep] || howItWorksSteps[0];

  useDocumentTitle(
    previewHomeData ? undefined : null,
    previewHomeData
      ? undefined
      : 'Manage your hotel and restaurant operations with Aajaika. Smart billing, inventory, sales, customer records, and reporting on Windows desktop and web.'
  );

  return (
    <div className="space-y-24 pb-24">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#FFFFFF] via-[#FFFBF5] to-[#FFFBF5] border-b border-[#E7E5E4] pt-14 sm:pt-20 pb-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-36 right-0 h-[380px] w-[600px] rounded-full bg-gradient-to-tr from-[#7C2D12]/8 via-[#F59E0B]/12 to-transparent blur-3xl"
        />
        <PageContainer>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Hero Copy */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2.5">
                <span aria-hidden="true" className="h-[2px] w-6 rounded-full bg-[#B45309]" />
                <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] text-[#B45309]">
                  {homeData.eyebrow || 'Hotel & Restaurant Management Software'}
                </span>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#1C1917] font-display leading-[1.1]">
                {homeData.heroTitle || 'One Platform.'}{' '}
                <span className="bg-gradient-to-r from-[#7C2D12] to-[#D97706] bg-clip-text text-transparent">
                  {homeData.heroTitleAccent || 'Complete Business Control.'}
                </span>
              </h1>
              <p className="text-base sm:text-lg text-[#57534E] leading-relaxed max-w-xl">
                {homeData.heroSubtitle ||
                  'Manage your hotel and restaurant operations with Aajaika. Bring your day-to-day business workflows together with tools designed to simplify management and help you stay in control.'}
              </p>

              <div className="grid grid-cols-1 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3 pt-2">
                <Button to="/download" variant="primary" size="lg">
                  <Download className="h-5 w-5" />
                  {homeData.primaryCta || 'Download Aajaika'}
                </Button>
                <Button to="/features" variant="secondary" size="lg">
                  {homeData.secondaryCta || 'Explore Features'}
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Button to="/contact?enquiry=demo" variant="ghost" size="lg">
                  {homeData.demoCta || 'Request a Demo'}
                </Button>
              </div>

              <div className="pt-2 flex items-center gap-4 text-xs sm:text-sm text-[#78716C]">
                <a
                  href={webAppInfo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#7C2D12] hover:text-[#B45309] hover:underline font-semibold"
                >
                  Open Web App
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
                <span className="text-[#D6D3D1]">•</span>
                <span>{homeData.platformNote || 'Windows 10/11 Desktop & Modern Browsers'}</span>
              </div>
            </div>

            {/* Hero Dashboard Preview matching uploaded Aajaika Hotel Screenshot */}
            <div className="lg:col-span-6">
              <div className="rounded-[18px] border border-[#E7E5E4] bg-[#FFFFFF] overflow-hidden shadow-xl flex">
                {/* Mini Terracotta Sidebar */}
                <div className="hidden sm:flex w-40 shrink-0 flex-col justify-between bg-[#431407] p-3 text-white">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 border-b border-white/10 pb-2.5">
                      <img
                        src="/images/aajaika-logo.png"
                        alt="Aajaika Logo"
                        className="h-7 w-7 shrink-0 object-contain"
                      />
                      <span className="text-sm font-bold tracking-tight">Aajaika</span>
                    </div>
                    <div className="space-y-1 text-[11px]">
                      <div className="rounded-md bg-gradient-to-r from-[#7C2D12] to-[#B45309] px-2.5 py-1.5 font-semibold text-white">
                        Hotel Overview
                      </div>
                      <div className="px-2.5 py-1.5 text-white/75">KOT</div>
                      <div className="px-2.5 py-1.5 text-white/75">Billing / Invoices</div>
                      <div className="px-2.5 py-1.5 text-white/75">Tables</div>
                      <div className="px-2.5 py-1.5 text-white/75">Menu Items</div>
                      <div className="px-2.5 py-1.5 text-white/75">Staff</div>
                    </div>
                  </div>
                  <div className="rounded-md bg-gradient-to-r from-[#B45309] to-[#D97706] px-2 py-1.5 text-center text-[10px] font-semibold text-white">
                    Active Workspace
                  </div>
                </div>

                {/* Main Cream Dashboard Area */}
                <div className="flex-1 bg-[#FFFBF5] p-4 sm:p-5 space-y-4">
                  <div className="flex items-center justify-between border-b border-[#E7E5E4] pb-2.5">
                    <span className="text-sm font-bold text-[#1C1917] font-display">Dashboard</span>
                    <span className="rounded-full bg-[#FFF7ED] border border-[#FED7AA] px-2.5 py-0.5 text-[11px] font-semibold text-[#B45309]">
                      Main Branch
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    <div className="rounded-[12px] bg-[#FFFFFF] p-3 border border-[#E7E5E4] shadow-xs">
                      <p className="text-[10px] font-medium text-[#78716C]">Today&apos;s Orders</p>
                      <p className="mt-1 text-base sm:text-lg font-bold text-[#2563EB] font-display">
                        24
                      </p>
                    </div>
                    <div className="rounded-[12px] bg-[#FFFFFF] p-3 border border-[#E7E5E4] shadow-xs">
                      <p className="text-[10px] font-medium text-[#78716C]">Available Tables</p>
                      <p className="mt-1 text-base sm:text-lg font-bold text-[#10B981] font-display">
                        5 / 21
                      </p>
                    </div>
                    <div className="rounded-[12px] bg-[#FFFFFF] p-3 border border-[#E7E5E4] shadow-xs">
                      <p className="text-[10px] font-medium text-[#78716C]">Occupied Tables</p>
                      <p className="mt-1 text-base sm:text-lg font-bold text-[#EF4444] font-display">
                        16 / 21
                      </p>
                    </div>
                  </div>

                  <div className="rounded-[12px] bg-[#FFFFFF] border border-[#E7E5E4] p-3.5 space-y-2 shadow-xs">
                    <div className="flex items-center justify-between text-[11px] font-semibold text-[#78716C] border-b border-[#E7E5E4] pb-1.5">
                      <span>BILL REQUESTS</span>
                      <span className="text-[#B45309]">View All →</span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[#1C1917] font-semibold">Table 02 · ₹189</span>
                      <span className="rounded bg-gradient-to-r from-[#7C2D12] to-[#B45309] px-2 py-0.5 text-[10px] font-semibold text-white">
                        Bill →
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[#1C1917] font-semibold">Table 04 · ₹420</span>
                      <span className="rounded bg-[#ECFDF5] border border-[#A7F3D0] px-2 py-0.5 text-[10px] font-semibold text-[#059669]">
                        Settled
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[#1C1917] font-semibold">Table 09 · Dine-In</span>
                      <span className="rounded bg-[#FFF7ED] border border-[#FED7AA] px-2 py-0.5 text-[10px] font-semibold text-[#B45309]">
                        Active
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Trust / Benefit Strip */}
          <div className="hidden sm:grid mt-14 grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {trustItems.map((item) => (
              <div
                key={item}
                className="flex items-center gap-2.5 rounded-[12px] border border-[#E7E5E4] bg-[#FFFFFF] px-4 py-3 text-sm font-medium text-[#1C1917] shadow-xs"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#10B981]" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </PageContainer>
      </section>

      {/* Feature Overview */}
      <section>
        <PageContainer>
          <SectionHeading
            eyebrow={homeData.capabilitiesEyebrow || 'Core Capabilities'}
            title={homeData.capabilitiesHeading || 'Everything needed to run daily hospitality operations'}
            description={
              homeData.capabilitiesSubtitle ||
              'Built for front-desk teams, restaurant counters, and business owners who need clarity without complexity.'
            }
          />
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {features.slice(0, 8).map((feature, index) => (
              <FeatureCard key={feature.id} feature={feature} index={index} compact />
            ))}
          </div>
          <div className="mt-10 text-center">
            <Button to="/features" variant="secondary" size="md">
              View All Features
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </PageContainer>
      </section>

      {/* Interactive Product Preview */}
      <section>
        <PageContainer>
          <SectionHeading
            eyebrow={homeData.previewEyebrow || 'Product Preview'}
            title={homeData.previewHeading || 'Explore the Aajaika workspace'}
            description={
              homeData.previewSubtitle ||
              'Switch between modules below to inspect how billing, inventory, customer records, and daily reports are structured.'
            }
          />
          <div className="mt-10">
            <ScreenshotGallery />
          </div>
        </PageContainer>
      </section>

      {/* Desktop & Web Access Modes */}
      <section>
        <PageContainer>
          <SectionHeading
            eyebrow={homeData.deployEyebrow || 'Flexible Deployment'}
            title={homeData.deployHeading || 'Choose Windows Desktop, Web App, or both'}
            description={
              homeData.deploySubtitle ||
              'Run Aajaika on dedicated billing counters with local printer support or access your workspace from any supported browser.'
            }
          />
          <div className="mx-auto mt-10 grid max-w-5xl grid-cols-1 gap-5 md:grid-cols-2">
            {/* Aajaika Desktop Card */}
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-[18px] border border-[#E7E5E4] bg-[#FFFFFF] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#FDBA74] hover:shadow-lg hover:shadow-[#7C2D12]/10">
              <div
                aria-hidden="true"
                className="h-1 w-full bg-gradient-to-r from-[#7C2D12] via-[#B45309] to-[#F59E0B]"
              />
              <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                <div>
                  <div className="mb-3.5 flex items-center justify-between gap-2">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-[12px] bg-[#431407] text-[#F59E0B] shadow-xs transition-transform duration-300 group-hover:scale-105">
                      <Monitor className="h-5 w-5" />
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FED7AA] bg-[#FFF7ED] px-2.5 py-0.5 text-[11px] font-semibold text-[#B45309]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#F59E0B]" />
                      Windows 10 / 11 · 64-bit
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-[#1C1917] font-display">
                    Aajaika Desktop
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-[#57534E] leading-relaxed">
                    Dedicated Windows application tailored for reception desks, POS counters, and
                    fast keyboard-driven billing.
                  </p>

                  <ul className="mt-4 space-y-1.5 border-t border-[#E7E5E4] pt-3.5">
                    {[
                      '80mm thermal receipt & A4/A5 invoice printing',
                      'Fast keyboard shortcuts for busy billing counters',
                      'Verified Windows installer with SHA-256 checksum',
                    ].map((point) => (
                      <li key={point} className="flex items-center gap-2 text-xs sm:text-sm text-[#1C1917]">
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#10B981]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#E7E5E4] pt-4">
                  <Button to="/download" variant="primary" size="sm">
                    <Download className="h-4 w-4" />
                    Go to Download Center
                  </Button>
                  <span className="text-[11px] font-semibold text-[#78716C]">
                    Stable Installer · Free Setup Guide
                  </span>
                </div>
              </div>
            </div>

            {/* Aajaika Web App Card */}
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-[18px] border border-[#E7E5E4] bg-[#FFFFFF] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#FDBA74] hover:shadow-lg hover:shadow-[#7C2D12]/10">
              <div
                aria-hidden="true"
                className="h-1 w-full bg-gradient-to-r from-[#F59E0B] via-[#D97706] to-[#7C2D12]"
              />
              <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                <div>
                  <div className="mb-3.5 flex items-center justify-between gap-2">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-[12px] bg-gradient-to-br from-[#FFF7ED] to-[#FEF3C7] text-[#B45309] border border-[#FED7AA] shadow-2xs transition-transform duration-300 group-hover:scale-105">
                      <Globe className="h-5 w-5" />
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#A7F3D0] bg-[#ECFDF5] px-2.5 py-0.5 text-[11px] font-semibold text-[#059669]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
                      Modern Browsers · Cloud
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-[#1C1917] font-display">
                    Aajaika Web App
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-[#57534E] leading-relaxed">
                    Access sales summaries, inventory status, and customer records from any browser
                    without local installation.
                  </p>

                  <ul className="mt-4 space-y-1.5 border-t border-[#E7E5E4] pt-3.5">
                    {[
                      'Works on Chrome, Microsoft Edge, Firefox & Safari',
                      'Instant owner overview from anywhere with internet',
                      'Zero local installation or manual updates needed',
                    ].map((point) => (
                      <li key={point} className="flex items-center gap-2 text-xs sm:text-sm text-[#1C1917]">
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#10B981]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#E7E5E4] pt-4">
                  <Button
                    href={webAppInfo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="secondary"
                    size="sm"
                  >
                    Open Web App
                    <ExternalLink className="h-4 w-4" />
                  </Button>
                  <span className="text-[11px] font-semibold text-[#78716C]">
                    HTTPS Secured · Browser Ready
                  </span>
                </div>
              </div>
            </div>
          </div>
        </PageContainer>
      </section>

      {/* How It Works — Interactive Connected Stepper + Live Stage */}
      <section>
        <PageContainer>
          <SectionHeading
            eyebrow={homeData.workflowEyebrow || 'Hotel Workflow'}
            title={homeData.workflowHeading || 'From table order to GST settlement in four steps'}
            description={
              homeData.workflowSubtitle ||
              'Built around the real daily flow of your hotel and restaurant—from taking an order to printing the bill and reconciling payments.'
            }
          />

          <div className="mt-12 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            {/* Left Vertical Connected Stepper */}
            <div className="relative lg:col-span-6 space-y-3">
              {/* Vertical connector line */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-[29px] top-8 bottom-8 w-0.5 bg-gradient-to-b from-[#7C2D12] via-[#F59E0B] to-[#FED7AA]"
              />

              {howItWorksSteps.map((item, idx) => {
                const StepIcon = item.Icon;
                const isActive = activeWorkflowStep === idx;
                return (
                  <button
                    key={item.step}
                    type="button"
                    onClick={() => setActiveWorkflowStep(idx)}
                    className={`group relative flex w-full items-start gap-4 rounded-[18px] border p-4 sm:p-5 text-left transition-all duration-300 cursor-pointer ${isActive
                      ? 'border-[#B45309] bg-[#FFFFFF] shadow-lg shadow-[#7C2D12]/10'
                      : 'border-transparent bg-transparent hover:border-[#E7E5E4] hover:bg-[#FFFFFF]/80'
                      }`}
                  >
                    <span
                      className={`relative z-10 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] text-sm font-extrabold transition-all duration-300 ${isActive
                        ? 'bg-gradient-to-br from-[#7C2D12] to-[#B45309] text-white shadow-md shadow-[#7C2D12]/25 scale-105'
                        : 'border border-[#FED7AA] bg-[#FFF7ED] text-[#7C2D12] group-hover:bg-[#FDE68A]/50'
                        }`}
                    >
                      {item.step}
                    </span>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#B45309]">
                          {item.tag} · {item.moduleName}
                        </span>
                        <StepIcon
                          className={`h-4 w-4 shrink-0 ${isActive ? 'text-[#B45309]' : 'text-[#A8A29E]'
                            }`}
                        />
                      </div>
                      <h3 className="mt-1 text-base sm:text-lg font-bold text-[#1C1917] font-display">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs sm:text-sm text-[#57534E] leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right Live Interactive Stage Card */}
            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-[24px] bg-gradient-to-br from-[#2B0C04] via-[#431407] to-[#5E1E08] p-6 sm:p-8 text-white shadow-2xl">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-14 -top-14 h-56 w-56 rounded-full bg-[#F59E0B]/20 blur-3xl"
                />

                <div className="relative space-y-5">
                  {/* Header with Icon Badge & Live Flow Pill */}
                  <div className="flex items-center justify-between gap-3 border-b border-white/15 pb-4">
                    <div className="flex items-center gap-3.5">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-[12px] bg-gradient-to-br from-[#EA580C] to-[#F59E0B] text-white shadow-lg shadow-[#F59E0B]/25">
                        <currentStep.Icon className="h-5 w-5" />
                      </span>
                      <div>
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#F59E0B]">
                          Step {currentStep.step} · {currentStep.tag}
                        </span>
                        <h4 className="text-xl font-bold text-white font-display">
                          {currentStep.moduleName}
                        </h4>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/15 px-3 py-1 text-xs font-semibold text-[#FDE68A]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
                      Live Flow
                    </span>
                  </div>

                  {/* Rich Multi-Part Inner Workspace Preview */}
                  <div className="rounded-[16px] border border-white/10 bg-[#FFFBF5] p-5 text-[#1C1917] shadow-inner space-y-4">
                    {activeWorkflowStep === 0 && (
                      <>
                        <div className="flex items-center justify-between border-b border-[#E7E5E4] pb-2.5 text-xs font-bold text-[#7C2D12]">
                          <span>Main Dining Hall · Floor Grid</span>
                          <span className="inline-flex items-center gap-1 rounded-full bg-[#ECFDF5] px-2.5 py-0.5 text-[10px] text-[#059669]">
                            <QrCode className="h-3 w-3" /> QR Ordering Active
                          </span>
                        </div>
                        <div className="grid grid-cols-3 gap-1.5 sm:gap-2.5">
                          {[
                            { name: 'Table 01', sub: 'Available · 4 Seats', cls: 'border-[#A7F3D0] bg-[#ECFDF5] text-[#059669]' },
                            { name: 'Table 02', sub: 'Occupied · ₹189', cls: 'border-[#FECACA] bg-[#FEF2F2] text-[#EF4444]' },
                            { name: 'Table 03', sub: 'Available · 2 Seats', cls: 'border-[#A7F3D0] bg-[#ECFDF5] text-[#059669]' },
                            { name: 'Table 04', sub: 'Billed · ₹420', cls: 'border-[#FDE68A] bg-[#FFFBEB] text-[#D97706]' },
                            { name: 'Table 05', sub: 'Occupied · ₹860', cls: 'border-[#FECACA] bg-[#FEF2F2] text-[#EF4444]' },
                            { name: 'QR #19', sub: 'New Guest Order', cls: 'border-[#FED7AA] bg-[#FFF7ED] text-[#B45309]' },
                          ].map((t) => (
                            <div key={t.name} className={`rounded-xl border p-2 sm:p-2.5 text-center ${t.cls}`}>
                              <p className="text-[11px] sm:text-xs font-bold">{t.name}</p>
                              <p className="mt-0.5 text-[9px] sm:text-[10px] font-medium leading-tight">{t.sub}</p>
                            </div>
                          ))}
                        </div>
                        <div className="flex items-center justify-between rounded-xl border border-[#E7E5E4] bg-white px-3.5 py-2.5 text-xs">
                          <span className="font-semibold text-[#1C1917]">Selected: QR #19 · 3 Items</span>
                          <span className="rounded-lg bg-gradient-to-r from-[#7C2D12] to-[#B45309] px-3 py-1 text-[11px] font-semibold text-white">
                            Start Order →
                          </span>
                        </div>
                      </>
                    )}

                    {activeWorkflowStep === 1 && (
                      <>
                        <div className="flex items-center justify-between border-b border-[#E7E5E4] pb-2.5 text-xs font-bold text-[#7C2D12]">
                          <span>KOT #1042 · Table 04 (Dine-In)</span>
                          <span className="rounded-full bg-[#FFF7ED] border border-[#FED7AA] px-2.5 py-0.5 text-[10px] text-[#B45309]">
                            Prep Time: 08 min
                          </span>
                        </div>
                        <div className="space-y-2 text-xs">
                          {[
                            { item: '01 · Paneer Tikka Masala (Full)', status: 'Preparing', cls: 'bg-[#FFF7ED] text-[#B45309]' },
                            { item: '02 · Butter Garlic Naan × 4', status: 'Ready', cls: 'bg-[#ECFDF5] text-[#059669]' },
                            { item: '03 · Dal Makhani + Jeera Rice', status: 'Dispatched', cls: 'bg-[#EFF6FF] text-[#2563EB]' },
                          ].map((k) => (
                            <div
                              key={k.item}
                              className="flex items-center justify-between rounded-xl bg-white border border-[#E7E5E4] px-3.5 py-2.5"
                            >
                              <span className="font-semibold text-[#1C1917]">{k.item}</span>
                              <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${k.cls}`}>
                                {k.status}
                              </span>
                            </div>
                          ))}
                        </div>
                        <div className="flex items-center justify-between rounded-xl border border-[#A7F3D0] bg-[#ECFDF5] px-3.5 py-2 text-xs font-semibold text-[#059669]">
                          <span>Kitchen Printer &amp; Display Synced</span>
                          <span>KOT Sent ✓</span>
                        </div>
                      </>
                    )}

                    {activeWorkflowStep === 2 && (
                      <>
                        <div className="flex items-center justify-between border-b border-[#E7E5E4] pb-2.5 text-xs font-bold text-[#7C2D12]">
                          <span>Tax Invoice · #INV-2051</span>
                          <span className="inline-flex items-center gap-1 rounded-full bg-[#ECFDF5] px-2.5 py-0.5 text-[10px] text-[#059669]">
                            <Printer className="h-3 w-3" /> 80mm Print Ready
                          </span>
                        </div>
                        <div className="rounded-xl border border-[#E7E5E4] bg-white p-3.5 space-y-2 text-xs">
                          <div className="flex justify-between text-[#57534E]">
                            <span>Paneer Tikka Masala × 2</span>
                            <span className="font-semibold text-[#1C1917]">₹760.00</span>
                          </div>
                          <div className="flex justify-between text-[#57534E]">
                            <span>Butter Garlic Naan × 4</span>
                            <span className="font-semibold text-[#1C1917]">₹280.00</span>
                          </div>
                          <div className="flex justify-between text-[#57534E]">
                            <span>Dal Makhani + Jeera Rice</span>
                            <span className="font-semibold text-[#1C1917]">₹780.00</span>
                          </div>
                          <div className="border-t border-[#E7E5E4] pt-2 flex justify-between text-[#57534E]">
                            <span>CGST (2.5%) + SGST (2.5%)</span>
                            <span className="font-semibold text-[#1C1917]">₹91.00</span>
                          </div>
                          <div className="border-t border-[#E7E5E4] pt-2 flex justify-between text-sm font-extrabold text-[#7C2D12]">
                            <span>Grand Total</span>
                            <span>₹1,911.00</span>
                          </div>
                        </div>
                      </>
                    )}

                    {activeWorkflowStep === 3 && (
                      <>
                        <div className="flex items-center justify-between border-b border-[#E7E5E4] pb-2.5 text-xs font-bold text-[#7C2D12]">
                          <span>Daily Settlement &amp; GST Summary</span>
                          <span className="rounded-full bg-[#ECFDF5] px-2.5 py-0.5 text-[10px] text-[#059669]">
                            Reconciled
                          </span>
                        </div>
                        <div className="grid grid-cols-3 gap-2 sm:gap-2.5 text-center">
                          <div className="rounded-xl border border-[#E7E5E4] bg-white p-2.5 sm:p-3">
                            <p className="text-[10px] text-[#78716C]">UPI QR</p>
                            <p className="mt-0.5 text-xs sm:text-sm font-extrabold text-[#2563EB]">₹26,850</p>
                          </div>
                          <div className="rounded-xl border border-[#E7E5E4] bg-white p-2.5 sm:p-3">
                            <p className="text-[10px] text-[#78716C]">Cash</p>
                            <p className="mt-0.5 text-xs sm:text-sm font-extrabold text-[#059669]">₹14,200</p>
                          </div>
                          <div className="rounded-xl border border-[#E7E5E4] bg-white p-2.5 sm:p-3">
                            <p className="text-[10px] text-[#78716C]">Card / POS</p>
                            <p className="mt-0.5 text-xs sm:text-sm font-extrabold text-[#B45309]">₹7,200</p>
                          </div>
                        </div>
                        <div className="flex items-center justify-between rounded-xl border border-[#FED7AA] bg-[#FFF7ED] px-3.5 py-2.5 text-xs">
                          <span className="font-semibold text-[#7C2D12]">Total Collection Today</span>
                          <span className="text-sm font-extrabold text-[#1C1917]">₹48,250.00</span>
                        </div>
                      </>
                    )}
                  </div>

                  {/* Step Controls + Watch Demo Link */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setActiveWorkflowStep((prev) => (prev - 1 + howItWorksSteps.length) % howItWorksSteps.length)
                        }
                        className="rounded-lg border border-white/20 bg-white/5 px-2.5 py-1 text-xs font-semibold text-white/85 hover:bg-white/15 cursor-pointer"
                      >
                        ← Prev
                      </button>
                      <div className="flex items-center gap-1.5 px-1">
                        {howItWorksSteps.map((s, i) => (
                          <button
                            key={s.step}
                            type="button"
                            aria-label={`View step ${s.step}`}
                            onClick={() => setActiveWorkflowStep(i)}
                            className={`h-2 rounded-full transition-all cursor-pointer ${activeWorkflowStep === i
                              ? 'w-6 bg-[#F59E0B]'
                              : 'w-2 bg-white/30 hover:bg-white/50'
                              }`}
                          />
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          setActiveWorkflowStep((prev) => (prev + 1) % howItWorksSteps.length)
                        }
                        className="rounded-lg border border-white/20 bg-white/5 px-2.5 py-1 text-xs font-semibold text-white/85 hover:bg-white/15 cursor-pointer"
                      >
                        Next →
                      </button>
                    </div>
                    <Link
                      to="/demo"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FDE68A] hover:text-white transition-colors"
                    >
                      Watch Full Demo
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </PageContainer>
      </section>

      {/* FAQ Preview — Balanced 2-Column Aligned Layout */}
      <section>
        <PageContainer>
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            {/* Left Heading & Deep Terracotta Support Card */}
            <div className="lg:col-span-5 space-y-6">
              <SectionHeading
                align="left"
                eyebrow={homeData.faqEyebrow || 'FAQ'}
                title={homeData.faqHeading || 'Common questions about Aajaika'}
                description={
                  homeData.faqSubtitle ||
                  'Quick answers on desktop installation, web access, hardware support, and onboarding.'
                }
              />

              <div className="relative overflow-hidden rounded-[20px] bg-gradient-to-br from-[#2B0C04] via-[#431407] to-[#5E1E08] p-6 text-white shadow-xl space-y-4">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#F59E0B]/20 blur-2xl"
                />
                <div className="relative flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-[12px] bg-gradient-to-br from-[#EA580C] to-[#F59E0B] text-white shadow-md">
                    <LifeBuoy className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#F59E0B]">
                      Help &amp; Onboarding
                    </p>
                    <p className="text-base font-bold text-white font-display">
                      Need a detailed answer?
                    </p>
                  </div>
                </div>

                <p className="relative text-xs sm:text-sm text-white/80 leading-relaxed">
                  Browse all 12 frequently asked questions or reach out to our team for setup and
                  printer guidance.
                </p>

                <div className="relative flex flex-wrap items-center gap-3 pt-1">
                  <Button to="/faq" variant="gold" size="sm">
                    View All FAQs
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                  <Link
                    to="/contact"
                    className="inline-flex items-center justify-center rounded-[10px] border border-white/25 bg-white/10 px-3.5 py-2 text-sm font-medium text-white transition-colors hover:bg-white/20"
                  >
                    Contact Support
                  </Link>
                </div>
              </div>
            </div>

            {/* Right Accordion List */}
            <div className="lg:col-span-7 space-y-3">
              {faqs.slice(0, 4).map((faq, idx) => (
                <FAQItem
                  key={faq.id}
                  index={idx}
                  category={faq.category}
                  question={faq.question}
                  answer={faq.answer}
                  defaultOpen={idx === 0}
                />
              ))}
            </div>
          </div>
        </PageContainer>
      </section>

      {/* Custom CMS Sections */}
      {Array.isArray(homeData.customSections) &&
        homeData.customSections.map((sec) => (
          <section key={sec.id}>
            <PageContainer>
              <SectionHeading
                eyebrow={sec.eyebrow}
                title={sec.heading}
                description={sec.subtitle}
              />
            </PageContainer>
          </section>
        ))}

      {/* Final CTA Banner matching reference design */}
      <section>
        <PageContainer>
          <div className="relative overflow-hidden rounded-[24px] bg-gradient-to-br from-[#2B0C04] via-[#431407] to-[#632009] p-8 sm:p-12 text-white shadow-2xl">
            {/* Warm ambient glow */}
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
                  {homeData.ctaHeading || 'Ready to simplify your hotel & restaurant?'}
                </h2>

                <p className="max-w-xl text-sm sm:text-base text-white/80 leading-relaxed">
                  {homeData.ctaSubtitle ||
                    'Manage KOT, GST billing, QR ordering, inventory, and daily reports from one smart platform.'}
                </p>

                {/* 2x2 Checkmark Highlights */}
                <div className="grid grid-cols-2 gap-x-3 sm:gap-x-6 gap-y-2 max-w-md pt-1">
                  {(Array.isArray(homeData.ctaHighlights) && homeData.ctaHighlights.length > 0
                    ? homeData.ctaHighlights
                    : [
                      '28 Days Free Trial',
                      'No Credit Card Required',
                      'GST Ready',
                      'Free Setup Support',
                    ]
                  ).map((item) => (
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
                  {/* Tablet Frame */}
                  <div className="overflow-hidden rounded-[20px] border-[5px] border-[#5C2412] bg-[#FFFFFF] shadow-2xl flex">
                    {/* Mini Sidebar */}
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

                    {/* Mini Dashboard Body with Real Metrics & Rows */}
                    <div className="flex-1 bg-[#FFFBF5] p-3.5 space-y-3">
                      <div className="flex items-center justify-between border-b border-[#E7E5E4] pb-2">
                        <span className="text-[11px] font-bold text-[#1C1917]">Hotel Dashboard</span>
                        <span className="rounded-full bg-[#FFF7ED] border border-[#FED7AA] px-2 py-0.5 text-[9px] font-semibold text-[#B45309]">
                          Main Branch
                        </span>
                      </div>

                      {/* Real 3 KPI Cards */}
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

                      {/* Real Bill Requests List */}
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

                  {/* Floating Badge 1: QR Table Order */}
                  <div className="absolute -right-1.5 sm:-right-3 -top-2.5 sm:-top-3 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-[#431407]/95 px-2.5 sm:px-3 py-1 sm:py-1.5 text-[10px] sm:text-[11px] font-semibold text-white shadow-lg backdrop-blur-sm">
                    <QrCode className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-[#F59E0B]" />
                    <span>QR Table Order</span>
                  </div>

                  {/* Floating Badge 2: +18% Today's Sales */}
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

                  {/* Floating Badge 3: GST Invoice Ready */}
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
