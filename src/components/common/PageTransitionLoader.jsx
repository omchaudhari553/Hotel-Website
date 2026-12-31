import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useSiteContent } from '../../context/SiteContentContext';

export default function PageTransitionLoader() {
  const { pathname } = useLocation();
  const { getPage } = useSiteContent();
  const settings = getPage('settings')?.data || {};
  const brandName = settings.brandName || 'Aajaika';
  const brandTagline = settings.brandTagline || 'Hotel & Restro Suite';
  const logoUrl = settings.logoUrl || '/images/aajaika-logo.png';

  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);
  const prevPathRef = useRef(pathname);

  useEffect(() => {
    const isInitial = prevPathRef.current === pathname;
    prevPathRef.current = pathname;

    setVisible(true);
    setFading(false);

    const fadeTimer = setTimeout(() => setFading(true), isInitial ? 520 : 460);
    const hideTimer = setTimeout(() => setVisible(false), isInitial ? 720 : 660);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
    };
  }, [pathname]);

  if (!visible) return null;

  return (
    <div
      aria-live="polite"
      aria-label="Loading page"
      className={`fixed inset-0 z-[200] flex flex-col items-center justify-center bg-gradient-to-br from-[#1C0A04]/95 via-[#2B0C04]/95 to-[#431407]/95 backdrop-blur-md transition-opacity duration-200 ${
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-64 w-64 rounded-full bg-[#F59E0B]/20 blur-3xl animate-pulse"
      />

      <div className="relative flex flex-col items-center gap-4">
        <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl p-[3px] shadow-2xl">
          <span
            aria-hidden="true"
            className="aajaika-logo-ring pointer-events-none absolute inset-0 rounded-2xl opacity-95"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-2xl bg-[#F59E0B]/35 blur-lg animate-pulse"
          />
          <div className="relative flex h-full w-full items-center justify-center rounded-[14px] bg-[#2B0C04] p-3">
            <img
              src={logoUrl}
              alt={`${brandName} Logo`}
              className="aajaika-logo-float relative h-full w-full object-contain drop-shadow-[0_4px_14px_rgba(245,158,11,0.65)]"
            />
          </div>
        </div>

        <div className="flex flex-col items-center text-center leading-none">
          <span className="aajaika-logo-text text-2xl font-extrabold tracking-tight font-display">
            {brandName}
          </span>
          <span className="mt-1.5 inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.22em] text-[#F59E0B]">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#F59E0B] animate-ping" />
            Hotel &amp; Restro Suite
          </span>
        </div>

        <div className="mt-1.5 h-1.5 w-48 overflow-hidden rounded-full bg-white/15 p-[1px]">
          <div
            key={pathname}
            className="aajaika-progress-bar h-full rounded-full bg-gradient-to-r from-[#F59E0B] via-[#FDE68A] to-[#EA580C] shadow-[0_0_10px_rgba(245,158,11,0.7)]"
          />
        </div>
      </div>
    </div>
  );
}
