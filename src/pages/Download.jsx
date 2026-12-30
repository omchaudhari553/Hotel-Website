import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Globe,
  ExternalLink,
  CheckCircle2,
  LifeBuoy,
  Terminal,
  Monitor,
  ArrowRight,
} from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import PageContainer from '../components/layout/PageContainer';
import DownloadCard from '../components/download/DownloadCard';
import ReleaseNotes from '../components/download/ReleaseNotes';
import Button from '../components/common/Button';
import { desktopRelease, webAppInfo } from '../data/releases';
import { fetchLatestRelease } from '../services/api';

export default function Download() {
  useDocumentTitle(
    'Download Center',
    'Download Aajaika Desktop for Windows 10/11 or open the Aajaika Web App in your browser.'
  );

  const [release, setRelease] = useState(desktopRelease);

  useEffect(() => {
    let active = true;
    fetchLatestRelease('windows')
      .then((remote) => {
        if (!active || !remote) return;
        const parsedNotes = remote.releaseNotes
          ? [
              {
                version: remote.version,
                date: remote.releaseDate,
                highlights: remote.releaseNotes
                  .split('\n')
                  .map((line) => line.trim())
                  .filter(Boolean),
              },
              ...desktopRelease.releaseNotes.filter((n) => n.version !== remote.version),
            ]
          : desktopRelease.releaseNotes;

        setRelease({
          ...desktopRelease,
          productName: remote.productName || desktopRelease.productName,
          version: remote.version || desktopRelease.version,
          installerFileName: remote.installerFileName || desktopRelease.installerFileName,
          downloadUrl: remote.downloadUrl || desktopRelease.downloadUrl,
          fileSize: remote.fileSize || desktopRelease.fileSize,
          sha256: remote.sha256 || desktopRelease.sha256,
          releaseDate: remote.releaseDate || desktopRelease.releaseDate,
          releaseNotes: parsedNotes,
        });
      })
      .catch(() => {
        // Keep static fallback release metadata if backend is unavailable
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="bg-[#FBF7F0] pb-16 sm:pb-24">
      {/* Editorial Hero Band */}
      <section className="relative overflow-hidden border-b border-[#E6DDD0] bg-[#FFFBF5] py-14 sm:py-18">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-45"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(180, 83, 9, 0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(180, 83, 9, 0.045) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-full bg-[radial-gradient(ellipse_75%_65%_at_50%_0%,rgba(245,158,11,0.16),transparent_70%)]"
        />

        <PageContainer className="relative">
          <div className="mx-auto max-w-3xl text-center space-y-4">
            <div className="inline-flex items-center justify-center gap-2.5">
              <span aria-hidden="true" className="h-[2px] w-6 rounded-full bg-[#B45309]" />
              <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] text-[#B45309]">
                Download Center · Windows &amp; Web
              </span>
              <span aria-hidden="true" className="h-[2px] w-6 rounded-full bg-[#B45309]" />
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#1C1917] font-display leading-[1.1]">
              Get Aajaika Desktop or{' '}
              <span className="bg-gradient-to-r from-[#7C2D12] via-[#B45309] to-[#EA580C] bg-clip-text text-transparent">
                launch the Web App
              </span>
            </h1>

            <p className="mx-auto max-w-2xl text-sm sm:text-base text-[#57534E] leading-relaxed">
              Install the verified Windows desktop application for counter billing and thermal
              printing, or open Aajaika directly in your browser.
            </p>

            <div className="pt-1 flex flex-wrap items-center justify-center gap-3 text-xs font-semibold text-[#57534E]">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E6DDD0] bg-[#FFFFFF] px-3.5 py-1.5 shadow-2xs">
                <Monitor className="h-3.5 w-3.5 text-[#9A3412]" />
                Windows 10 / 11 (64-bit)
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E6DDD0] bg-[#FFFFFF] px-3.5 py-1.5 shadow-2xs">
                <Globe className="h-3.5 w-3.5 text-[#B45309]" />
                Chrome, Edge &amp; Modern Browsers
              </span>
            </div>
          </div>
        </PageContainer>
      </section>

      <PageContainer className="pt-10 sm:pt-12 space-y-12">
        {/* Desktop Installer Card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
        >
          <DownloadCard release={release} />
        </motion.div>

        {/* Web Application Access Card (Espresso Highlight) */}
        <div className="relative overflow-hidden rounded-[22px] bg-gradient-to-r from-[#2B160C] via-[#431407] to-[#2B160C] p-6 sm:p-8 text-white border border-[#F59E0B]/35 shadow-[0_22px_50px_-16px_rgba(43,22,12,0.45)] flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-[#F59E0B]/20 blur-2xl"
          />
          <div className="relative space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#F59E0B]/20 border border-[#F59E0B]/35 px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#FCD34D]">
              <Globe className="h-3.5 w-3.5" />
              Browser Access
            </div>
            <h2 className="text-2xl font-bold text-white font-display">
              {webAppInfo.productName}
            </h2>
            <p className="text-sm text-[#D6C7B8] leading-relaxed">
              Prefer not to install desktop software? Open Aajaika in {webAppInfo.supportedBrowsers}.
              Requires an active internet connection and organisation sign-in credentials.
            </p>
          </div>
          <Button
            href={webAppInfo.url}
            target="_blank"
            rel="noopener noreferrer"
            variant="gold"
            size="lg"
            className="relative shrink-0 shadow-[0_10px_24px_-6px_rgba(245,158,11,0.45)]"
          >
            Open Aajaika Web App
            <ExternalLink className="h-4 w-4" />
          </Button>
        </div>

        {/* System Requirements & Installation Guide */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-[20px] border border-[#E6DDD0] bg-[#FFFFFF] p-6 sm:p-8 shadow-xs">
            <div className="flex items-center gap-3 text-lg font-bold text-[#1C1917] font-display pb-4 mb-4 border-b border-[#F5EFE6]">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF7ED] border border-[#FED7AA] text-[#9A3412]">
                <Terminal className="h-4.5 w-4.5" />
              </span>
              System Requirements
            </div>
            <ul className="space-y-3">
              {release.systemRequirements.map((req) => (
                <li key={req} className="flex items-start gap-2.5 text-sm text-[#57534E]">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#059669] mt-0.5" />
                  <span>{req}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[20px] border border-[#E6DDD0] bg-[#FFFFFF] p-6 sm:p-8 shadow-xs">
            <div className="flex items-center gap-3 text-lg font-bold text-[#1C1917] font-display pb-4 mb-4 border-b border-[#F5EFE6]">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] text-[#059669]">
                <CheckCircle2 className="h-4.5 w-4.5" />
              </span>
              Installation Guide
            </div>
            <ol className="space-y-3">
              {release.installSteps.map((step, idx) => (
                <li key={step} className="flex items-start gap-3 text-sm text-[#57534E]">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#7C2D12] to-[#B45309] text-xs font-bold text-white">
                    {idx + 1}
                  </span>
                  <span className="pt-0.5">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Release Notes */}
        <div className="space-y-5">
          <h2 className="text-2xl font-bold text-[#1C1917] font-display">Release Notes</h2>
          <ReleaseNotes notes={release.releaseNotes} />
        </div>

        {/* Support Banner */}
        <div className="rounded-[20px] border border-[#FDBA74]/80 bg-gradient-to-r from-[#FFF7ED] via-[#FFFFFF] to-[#FFFBF5] p-6 sm:p-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xs">
          <div className="flex items-start gap-3.5">
            <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FFF7ED] border border-[#FED7AA] text-[#9A3412]">
              <LifeBuoy className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-[#1C1917]">
                Need help installing or setting up your printer?
              </h3>
              <p className="text-sm text-[#57534E]">
                Our team can assist with Windows installation and 80mm counter setup.
              </p>
            </div>
          </div>
          <Button to="/contact" variant="primary" size="md" className="shrink-0">
            Contact Our Team
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </PageContainer>
    </div>
  );
}
