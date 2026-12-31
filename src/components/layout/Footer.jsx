import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';
import { contactInfo, webAppInfo } from '../../data/releases';
import { useSiteContent } from '../../context/SiteContentContext';

export default function Footer() {
  const year = new Date().getFullYear();
  const { getPage } = useSiteContent();
  const settings = getPage('settings')?.data || {};
  const contactData = getPage('contact-info')?.data || {};

  const brandName = settings.brandName || 'Aajaika';
  const logoUrl = settings.logoUrl || '/images/aajaika-logo.png';
  const supportEmail = settings.supportEmail || contactData.supportEmail || contactInfo.supportEmail || 'support@aajaika.com';
  const infoEmail = contactData.infoEmail || 'info@aajaika.com';
  const salesEmail = contactData.salesEmail || contactInfo.salesEmail || 'sales@aajaika.com';
  const phone = contactData.phone || '+91 86258 19177';
  const address =
    contactData.address ||
    'S.no.19/1+8b Hingne Home Colony, near Koliwada Hotel, Karvenagar, Pune, Maharashtra 411052';
  const whatsappNumber =
    settings.whatsappNumber !== undefined && settings.whatsappNumber !== ''
      ? settings.whatsappNumber
      : contactInfo.whatsappNumber || phone;
  const appUrl = settings.webAppUrl || webAppInfo.url;
  const instagramUrl = settings.instagramUrl || '';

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
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-12">
          {/* Column 1: Brand Summary & Social Icons */}
          <div className="col-span-2 lg:col-span-3 space-y-5">
            <Link to="/" className="group inline-flex items-center gap-3 text-white">
              <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-xl p-[2px] transition-transform duration-300 group-hover:scale-105">
                <span
                  aria-hidden="true"
                  className="aajaika-logo-ring pointer-events-none absolute inset-0 rounded-xl opacity-90"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-xl bg-[#F59E0B]/30 blur-md animate-pulse"
                />
                <div className="relative flex h-full w-full items-center justify-center rounded-[10px] bg-[#2B0C04] p-1.5">
                  <img
                    src={logoUrl}
                    alt={`${brandName} Logo`}
                    className="aajaika-logo-float relative h-full w-full object-contain drop-shadow-[0_2px_10px_rgba(245,158,11,0.55)]"
                  />
                </div>
              </div>
              <div className="flex flex-col leading-none">
                <span className="aajaika-logo-text text-xl font-extrabold tracking-tight font-display">
                  {brandName}
                </span>
                <span className="mt-0.5 inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-[#F59E0B] transition-colors group-hover:text-[#FDE68A]">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#F59E0B] animate-ping" />
                  Hotel &amp; Restro Suite
                </span>
              </div>
            </Link>

            <p className="max-w-xs text-sm leading-relaxed text-white/75">
              {settings.footerAbout ||
                "India's trusted hotel & restaurant POS, KOT, QR ordering, GST billing, and inventory management software designed for growing hospitality businesses."}
            </p>

            {/* Circular Action / Social Buttons */}
            <div className="flex items-center gap-3 pt-1">
              <a
                href={`https://wa.me/${String(whatsappNumber).replace(/\D/g, '')}?text=${encodeURIComponent(
                  `Hello ${brandName} team, I would like to learn more about ${brandName} for my hotel/restaurant.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp Support"
                title="WhatsApp Support"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[#25D366] text-white shadow-md transition-transform duration-200 hover:scale-110 hover:bg-[#1EBE5D]"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
                  <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.79 14.12c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.94-4.38-.14-.19-1.18-1.57-1.18-3 0-1.42.75-2.12 1.01-2.41.26-.29.58-.36.77-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2.01.89 2.15.07.15.12.32.02.51-.1.19-.14.31-.29.48-.14.17-.31.38-.44.51-.14.14-.29.3-.13.59.17.29.75 1.24 1.61 2.01 1.11.99 2.04 1.3 2.33 1.44.29.15.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.39-.24.65-.14.27.1 1.69.8 1.98.94.29.15.48.22.55.34.07.12.07.7-.17 1.38z" />
                </svg>
              </a>

              <a
                href={`mailto:${supportEmail}`}
                aria-label="Email Support"
                title={supportEmail}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[#2563EB] text-white shadow-md transition-transform duration-200 hover:scale-110 hover:bg-[#1D4ED8]"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
                  <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z" />
                </svg>
              </a>

              <a
                href={instagramUrl || 'https://www.instagram.com/'}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                title="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white shadow-md transition-transform duration-200 hover:scale-110"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="col-span-1 lg:col-span-2">
            <h3 className="text-sm font-bold tracking-wide text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/75">
              <li>
                <Link to="/" className="inline-block transition-all hover:translate-x-0.5 hover:text-[#FDE68A]">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="inline-block transition-all hover:translate-x-0.5 hover:text-[#FDE68A]">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/features" className="inline-block transition-all hover:translate-x-0.5 hover:text-[#FDE68A]">
                  Features
                </Link>
              </li>
              <li>
                <Link to="/demo" className="inline-block transition-all hover:translate-x-0.5 hover:text-[#FDE68A]">
                  Product Demo
                </Link>
              </li>
              <li>
                <Link to="/pricing" className="inline-block transition-all hover:translate-x-0.5 hover:text-[#FDE68A]">
                  Pricing
                </Link>
              </li>
              <li>
                <Link to="/download" className="inline-block transition-all hover:translate-x-0.5 hover:text-[#FDE68A]">
                  Download
                </Link>
              </li>
              <li>
                <Link to="/contact" className="inline-block transition-all hover:translate-x-0.5 hover:text-[#FDE68A]">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Features */}
          <div className="col-span-1 lg:col-span-2">
            <h3 className="text-sm font-bold tracking-wide text-white">
              Features
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/75">
              <li>
                <Link to="/features#table-management" className="inline-block transition-all hover:translate-x-0.5 hover:text-[#FDE68A]">
                  Tables &amp; QR Ordering
                </Link>
              </li>
              <li>
                <Link to="/features#kot-management" className="inline-block transition-all hover:translate-x-0.5 hover:text-[#FDE68A]">
                  Smart KOT &amp; Kitchen
                </Link>
              </li>
              <li>
                <Link to="/features#menu-management" className="inline-block transition-all hover:translate-x-0.5 hover:text-[#FDE68A]">
                  Menu &amp; Combos
                </Link>
              </li>
              <li>
                <Link to="/features#hotel-overview" className="inline-block transition-all hover:translate-x-0.5 hover:text-[#FDE68A]">
                  Hotel &amp; Room POS
                </Link>
              </li>
              <li>
                <Link to="/features#staff-rooms-reports" className="inline-block transition-all hover:translate-x-0.5 hover:text-[#FDE68A]">
                  Staff &amp; Analytics
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Core Capabilities */}
          <div className="col-span-2 sm:col-span-1 lg:col-span-2">
            <h3 className="text-sm font-bold tracking-wide text-white">
              Core Capabilities
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/75">
              <li>
                <Link to="/features#billing-invoices" className="inline-block transition-all hover:translate-x-0.5 hover:text-[#FDE68A]">
                  GST Billing &amp; Invoices
                </Link>
              </li>
              <li>
                <Link to="/features#payments-reconciliation" className="inline-block transition-all hover:translate-x-0.5 hover:text-[#FDE68A]">
                  UPI &amp; Split Payments
                </Link>
              </li>
              <li>
                <Link to="/features#purchase-stock" className="inline-block transition-all hover:translate-x-0.5 hover:text-[#FDE68A]">
                  Purchase &amp; Inventory
                </Link>
              </li>
              <li>
                <Link to="/about#multi-branch" className="inline-block transition-all hover:translate-x-0.5 hover:text-[#FDE68A]">
                  Multi-Branch Sync
                </Link>
              </li>
              <li>
                <Link to="/faq" className="inline-block transition-all hover:translate-x-0.5 hover:text-[#FDE68A]">
                  FAQ &amp; Support
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 5: Contact Us */}
          <div className="col-span-2 sm:col-span-1 lg:col-span-3">
            <h3 className="text-sm font-bold tracking-wide text-white">
              Contact Us
            </h3>
            <p className="mt-4 text-sm text-white/75">
              Get in touch with our team for support.
            </p>
            <ul className="mt-4 space-y-3 text-sm text-white/80">
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#F59E0B]" />
                <a
                  href={`tel:${String(phone).replace(/\s+/g, '')}`}
                  className="transition-colors hover:text-[#FDE68A]"
                >
                  {phone}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F59E0B]" />
                <span className="leading-relaxed text-white/75">{address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#F59E0B]" />
                <a
                  href={`mailto:${supportEmail}`}
                  className="break-all transition-colors hover:text-[#FDE68A]"
                >
                  {supportEmail}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#F59E0B]" />
                <a
                  href={`mailto:${infoEmail}`}
                  className="break-all transition-colors hover:text-[#FDE68A]"
                >
                  {infoEmail}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#F59E0B]" />
                <a
                  href={`mailto:${salesEmail}`}
                  className="break-all transition-colors hover:text-[#FDE68A]"
                >
                  {salesEmail}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/65 sm:flex-row">
          <p>{settings.footerCopyright || `© ${year} ${brandName}. All Rights Reserved.`}</p>
          <div className="flex flex-wrap items-center justify-center gap-3 text-white/75">
            <Link to="/privacy" className="transition-colors hover:text-[#FDE68A]">
              Privacy Policy
            </Link>
            <span className="text-white/30">|</span>
            <Link to="/terms" className="transition-colors hover:text-[#FDE68A]">
              Terms and Conditions
            </Link>
            <span className="text-white/30">|</span>
            <Link to="/license" className="transition-colors hover:text-[#FDE68A]">
              Software License
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
