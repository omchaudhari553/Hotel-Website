import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  Menu,
  X,
  Download,
  Home,
  Layers,
  PlayCircle,
  BadgeIndianRupee,
  Info,
  Mail,
  ChevronRight,
} from 'lucide-react';
import Button from '../common/Button';
import { useSiteContent } from '../../context/SiteContentContext';

const navLinks = [
  { label: 'Home', to: '/', icon: Home },
  { label: 'Features', to: '/features', icon: Layers },
  { label: 'Demo', to: '/demo', icon: PlayCircle },
  { label: 'Pricing', to: '/pricing', icon: BadgeIndianRupee },
  { label: 'About', to: '/about', icon: Info },
  { label: 'Contact', to: '/contact', icon: Mail },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const { getPage } = useSiteContent();
  const settings = getPage('settings')?.data || {};
  const brandName = settings.brandName || 'Aajaika';
  const logoUrl = settings.logoUrl || '/images/aajaika-logo.png';

  const handleNavClick = () => {
    setMobileOpen(false);
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  };

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-[#F59E0B]/15 bg-[#431407]/95 text-white shadow-[0_6px_24px_-8px_rgba(67,20,7,0.45)] backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link
          to="/"
          onClick={handleNavClick}
          className="group flex items-center gap-3 text-white focus-visible:outline-none"
          aria-label="Aajaika Home"
        >
          <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl p-[2px] transition-transform duration-300 group-hover:scale-105">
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
            <span className="aajaika-logo-text text-lg font-extrabold tracking-tight font-display">
              {brandName}
            </span>
            <span className="mt-0.5 inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-[#F59E0B] transition-colors group-hover:text-[#FDE68A]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#F59E0B] animate-ping" />
              Hotel &amp; Restro Suite
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1.5">
          {navLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              onClick={handleNavClick}
              className={({ isActive }) =>
                `whitespace-nowrap px-3.5 py-2 rounded-[10px] text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-gradient-to-r from-[#7C2D12] to-[#B45309] text-white font-semibold shadow-xs ring-1 ring-[#F59E0B]/30'
                    : 'text-white/85 hover:text-white hover:bg-white/10'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center gap-3">
          <Button to="/contact?enquiry=demo" variant="gold" size="sm" onClick={handleNavClick}>
            Request Demo
          </Button>
          <Button
            to="/download"
            variant="primary"
            size="sm"
            onClick={handleNavClick}
            className="border border-[#F59E0B]/45 bg-gradient-to-r from-[#7C2D12] to-[#B45309] text-white hover:from-[#9A3412] hover:to-[#D97706]"
          >
            <Download className="h-4 w-4 text-[#FCD34D]" />
            Download
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="lg:hidden inline-flex items-center justify-center rounded-lg p-2 text-white/85 hover:bg-white/10 hover:text-white"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="lg:hidden border-t border-[#F59E0B]/20 bg-gradient-to-b from-[#3A1105] to-[#240902] px-4 py-4 space-y-3 shadow-2xl"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1.5">
            {navLinks.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={handleNavClick}
                  className={({ isActive }) =>
                    `group flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                      isActive
                        ? 'bg-gradient-to-r from-[#7C2D12] to-[#B45309] border border-[#F59E0B]/40 text-white font-semibold shadow-md'
                        : 'border border-transparent text-white/85 hover:text-white hover:bg-white/[0.07] hover:border-white/10'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span className="flex items-center gap-3">
                        <span
                          className={`flex h-8 w-8 items-center justify-center rounded-lg transition-colors ${
                            isActive
                              ? 'bg-white/15 text-[#FDE68A]'
                              : 'bg-white/[0.06] text-[#F59E0B] group-hover:bg-white/10'
                          }`}
                        >
                          <Icon className="h-4 w-4" />
                        </span>
                        <span>{item.label}</span>
                      </span>
                      <ChevronRight
                        className={`h-4 w-4 transition-transform group-hover:translate-x-0.5 ${
                          isActive ? 'text-[#FDE68A]' : 'text-white/35'
                        }`}
                      />
                    </>
                  )}
                </NavLink>
              );
            })}
          </nav>
          <div className="pt-3 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <Button
              to="/contact?enquiry=demo"
              variant="gold"
              size="md"
              onClick={handleNavClick}
              className="w-full justify-center shadow-md"
            >
              Request a Demo
            </Button>
            <Button
              to="/download"
              variant="primary"
              size="md"
              onClick={handleNavClick}
              className="w-full justify-center border border-[#F59E0B]/45 bg-gradient-to-r from-[#7C2D12] to-[#B45309] text-white hover:from-[#9A3412] hover:to-[#D97706] shadow-md"
            >
              <Download className="h-4 w-4 text-[#FCD34D]" />
              Download Aajaika
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
