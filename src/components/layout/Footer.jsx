import { Link } from 'react-router-dom';
import { Mail, ExternalLink, MessageCircle, Monitor, Globe, ShieldCheck, ArrowUpRight } from 'lucide-react';
import { contactInfo, webAppInfo } from '../../data/releases';
import { useSiteContent } from '../../context/SiteContentContext';

export default function Footer() {
  const year = new Date().getFullYear();
  const { getPage } = useSiteContent();
  const settings = getPage('settings')?.data || {};
  const brandName = settings.brandName || 'Aajaika';
  const logoUrl = settings.logoUrl || '/images/aajaika-logo.png';
  const supportEmail = settings.supportEmail || contactInfo.supportEmail;
  const whatsappNumber = settings.whatsappNumber !== undefined ? settings.whatsappNumber : contactInfo.whatsappNumber;
  const appUrl = settings.webAppUrl || webAppInfo.url;

  return (
    <footer className="relative overflow-hidden bg-gradient-to-b from-[#431407] to-[#2B0C04] text-white/80">
      {/* Top Gradient Accent Border */}
      <div
        aria-hidden="true"
        className="h-1 w-full bg-gradient-to-r from-[#7C2D12] via-[#F59E0B] to-[#7C2D12]"
      />

      {/* Subtle Warm Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-1/4 h-64 w-64 rounded-full bg-[#F59E0B]/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Summary */}
          <div className="lg:col-span-5 space-y-5">
            <Link to="/" className="inline-flex items-center gap-3 text-white">
              <img
                src={logoUrl}
                alt={`${brandName} Logo`}
                className="h-10 w-10 shrink-0 object-contain drop-shadow-sm"
              />
              <div className="flex flex-col leading-none">
                <span className="text-xl font-extrabold tracking-tight font-display text-white">
                  {brandName}
                </span>
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#F59E0B]">
                  {settings.brandTagline || 'Hotel & Restro Suite'}
                </span>
              </div>
            </Link>

            <p className="max-w-sm text-sm leading-relaxed text-white/75">
              {settings.footerAbout ||
                'Hotel & Restaurant Management Software designed to unify KOT, GST billing, inventory, sales, and daily operations across Windows desktop and web.'}
            </p>

            {/* Platform Pills */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/8 px-3 py-1 text-[11px] font-semibold text-white/90">
                <Monitor className="h-3 w-3 text-[#F59E0B]" />
                Windows Desktop
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/8 px-3 py-1 text-[11px] font-semibold text-white/90">
                <Globe className="h-3 w-3 text-[#F59E0B]" />
                Web App
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/8 px-3 py-1 text-[11px] font-semibold text-white/90">
                <ShieldCheck className="h-3 w-3 text-[#10B981]" />
                GST Ready
              </span>
            </div>

            {/* Contact Chips */}
            <div className="flex flex-wrap gap-2.5 pt-1 text-xs sm:text-sm">
              <a
                href={`mailto:${supportEmail}`}
                className="inline-flex items-center gap-2 rounded-[10px] border border-white/15 bg-white/8 px-3.5 py-2 text-white/90 transition-colors hover:border-[#F59E0B]/50 hover:bg-white/15 hover:text-white"
              >
                <Mail className="h-4 w-4 text-[#F59E0B]" />
                {supportEmail}
              </a>
              {whatsappNumber && (
                <a
                  href={`https://wa.me/${whatsappNumber.replace(/\D/g, '')}?text=${encodeURIComponent(
                    `Hello ${brandName} team, I would like to learn more about ${brandName} for my business.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-[10px] border border-[#10B981]/30 bg-[#10B981]/10 px-3.5 py-2 text-white/90 transition-colors hover:bg-[#10B981]/20 hover:text-white"
                >
                  <MessageCircle className="h-4 w-4 text-[#10B981]" />
                  WhatsApp Support
                </a>
              )}
            </div>
          </div>

          {/* Product */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#F59E0B]">
              Product
            </h3>
            <div className="mt-2 h-0.5 w-8 rounded-full bg-[#F59E0B]/50" />
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/features" className="inline-block transition-all hover:translate-x-0.5 hover:text-[#FDE68A]">
                  Features Overview
                </Link>
              </li>
              <li>
                <Link to="/demo" className="inline-block transition-all hover:translate-x-0.5 hover:text-[#FDE68A]">
                  Product Demo
                </Link>
              </li>
              <li>
                <Link to="/pricing" className="inline-block transition-all hover:translate-x-0.5 hover:text-[#FDE68A]">
                  Pricing &amp; Plans
                </Link>
              </li>
              <li>
                <Link to="/download" className="inline-block transition-all hover:translate-x-0.5 hover:text-[#FDE68A]">
                  Desktop Download
                </Link>
              </li>
              <li>
                <a
                  href={webAppInfo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-all hover:translate-x-0.5 hover:text-[#FDE68A]"
                >
                  Open Web App
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </li>
            </ul>
          </div>

          {/* Company & Support */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#F59E0B]">
              Company &amp; Support
            </h3>
            <div className="mt-2 h-0.5 w-8 rounded-full bg-[#F59E0B]/50" />
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/about" className="inline-block transition-all hover:translate-x-0.5 hover:text-[#FDE68A]">
                  About Aajaika
                </Link>
              </li>
              <li>
                <Link to="/contact" className="inline-block transition-all hover:translate-x-0.5 hover:text-[#FDE68A]">
                  Contact Sales &amp; Support
                </Link>
              </li>
              <li>
                <Link to="/contact?enquiry=demo" className="inline-block transition-all hover:translate-x-0.5 hover:text-[#FDE68A]">
                  Request a Live Demo
                </Link>
              </li>
              <li>
                <Link to="/faq" className="inline-block transition-all hover:translate-x-0.5 hover:text-[#FDE68A]">
                  Frequently Asked Questions
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#F59E0B]">
              Legal
            </h3>
            <div className="mt-2 h-0.5 w-8 rounded-full bg-[#F59E0B]/50" />
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/privacy" className="inline-block transition-all hover:translate-x-0.5 hover:text-[#FDE68A]">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="inline-block transition-all hover:translate-x-0.5 hover:text-[#FDE68A]">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link to="/license" className="inline-block transition-all hover:translate-x-0.5 hover:text-[#FDE68A]">
                  Software License
                </Link>
              </li>
              <li>
                <Link to="/admin" className="inline-block transition-all hover:translate-x-0.5 hover:text-[#FDE68A]">
                  Admin Panel
                </Link>
              </li>
            </ul>

            <Link
              to="/download"
              className="mt-6 inline-flex items-center gap-1.5 rounded-[10px] border border-[#F59E0B]/35 bg-[#F59E0B]/15 px-3 py-1.5 text-xs font-semibold text-[#FDE68A] transition-colors hover:bg-[#F59E0B] hover:text-[#431407]"
            >
              Get Latest Build
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/65 sm:flex-row">
          <p>{settings.footerCopyright || `© ${year} ${brandName}. All rights reserved.`}</p>
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] text-white/80">
              <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
              {settings.footerBadge || 'Desktop & Web Suite'}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
