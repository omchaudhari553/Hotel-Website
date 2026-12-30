import { CalendarCheck, ExternalLink, CheckCircle2, Download, Layers } from 'lucide-react';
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

            <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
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

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <Button to="/contact?enquiry=demo" variant="primary" size="lg">
                <CalendarCheck className="h-5 w-5" />
                Request a Live Demo
              </Button>
              <Button
                href={webAppInfo.url}
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
                size="lg"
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

          {/* Bottom CTA Banner */}
          <div className="mt-16 rounded-[22px] bg-[#431407] p-8 sm:p-10 text-center text-white shadow-xl">
            <div className="mx-auto max-w-2xl space-y-4">
              <div className="mx-auto inline-flex h-11 w-11 items-center justify-center rounded-[12px] bg-gradient-to-br from-[#B45309] to-[#F59E0B] text-white">
                <Layers className="h-5 w-5" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white font-display">
                Ready to deploy Aajaika at your property?
              </h2>
              <p className="text-sm sm:text-base text-white/80">
                Download the Windows Desktop installer or schedule a custom onboarding walkthrough.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <Button to="/contact?enquiry=demo" variant="gold" size="lg">
                  Book Guided Onboarding
                </Button>
                <Button to="/download" variant="secondary" size="lg">
                  <Download className="h-4 w-4" />
                  Download Desktop
                </Button>
              </div>
            </div>
          </div>
        </PageContainer>
      </section>
    </div>
  );
}
