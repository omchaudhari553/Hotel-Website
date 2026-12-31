import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import Features from './pages/Features';
import Demo from './pages/Demo';
import Pricing from './pages/Pricing';
import Download from './pages/Download';
import About from './pages/About';
import Contact from './pages/Contact';
import FAQ from './pages/FAQ';
import Privacy from './pages/legal/Privacy';
import Terms from './pages/legal/Terms';
import License from './pages/legal/License';
import NotFound from './pages/NotFound';

import { SiteContentProvider, useSiteContent } from './context/SiteContentContext';
import { trackEvent } from './services/api';
import PageTransitionLoader from './components/common/PageTransitionLoader';
import { ToastProvider } from './admin/components/ToastContext';
import RequireAdmin from './admin/components/RequireAdmin';
import AdminLayout from './admin/components/AdminLayout';
import AdminLogin from './admin/pages/AdminLogin';
import Dashboard from './admin/pages/Dashboard';
import EnquiriesManager from './admin/pages/EnquiriesManager';
import FeaturesManager from './admin/pages/FeaturesManager';
import PlansManager from './admin/pages/PlansManager';
import FaqsManager from './admin/pages/FaqsManager';
import DemoManager from './admin/pages/DemoManager';
import ReleasesManager from './admin/pages/ReleasesManager';
import PagesCms from './admin/pages/PagesCms';
import HomePageCms from './admin/pages/HomePageCms';
import AboutPageCms from './admin/pages/AboutPageCms';
import ContactPageCms from './admin/pages/ContactPageCms';
import LegalPageCms from './admin/pages/LegalPageCms';
import SettingsPageCms from './admin/pages/SettingsPageCms';
import UsersAndLogs from './admin/pages/UsersAndLogs';

function ScrollToTopAndTrack() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const targetId = hash.slice(1);
      const scrollToTarget = () => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return true;
        }
        return false;
      };
      if (!scrollToTarget()) {
        const timer = setTimeout(scrollToTarget, 150);
        return () => clearTimeout(timer);
      }
      return undefined;
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    if (!pathname.startsWith('/admin')) {
      trackEvent('PAGE_VIEW', pathname);
    }
  }, [pathname, hash]);

  return null;
}

function PublicLayout({ children }) {
  const { getPage } = useSiteContent();
  const settings = getPage('settings')?.data || {};

  if (settings.maintenanceMode) {
    return (
      <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#FFFBF5] px-4 py-12 text-center">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-96 bg-[radial-gradient(ellipse_75%_55%_at_50%_0%,rgba(245,158,11,0.18),transparent_70%)]"
        />
        <div className="relative w-full max-w-md overflow-hidden rounded-3xl border border-[#FED7AA] bg-white p-8 shadow-2xl space-y-5">
          <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#7C2D12] via-[#F59E0B] to-[#EA580C]" />
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#431407] to-[#7C2D12] p-2.5 shadow-md">
            {settings.logoUrl && (
              <img src={settings.logoUrl} alt={settings.brandName || 'Aajaika'} className="h-full w-full object-contain" />
            )}
          </div>
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-amber-800">
            <span className="h-2 w-2 rounded-full bg-amber-500 animate-pulse" />
            Scheduled Maintenance
          </div>
          <div className="space-y-2">
            <h1 className="text-2xl font-extrabold text-[#1C1917] font-display">
              {settings.brandName || 'Aajaika'}
            </h1>
            <p className="text-sm text-[#57534E] leading-relaxed">
              {settings.maintenanceMessage || 'We are performing scheduled maintenance. Please check back shortly.'}
            </p>
          </div>
          {settings.supportEmail && (
            <div className="border-t border-[#E7E5E4] pt-4 text-xs text-[#78716C]">
              Need urgent assistance? Email{' '}
              <a href={`mailto:${settings.supportEmail}`} className="font-bold text-[#7C2D12] hover:underline">
                {settings.supportEmail}
              </a>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#FFFBF5] text-[#57534E]">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
        <SiteContentProvider>
          <ScrollToTopAndTrack />
          <PageTransitionLoader />
          <Routes>
            {/* Admin Routes */}
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route
              path="/admin"
              element={
                <RequireAdmin>
                  <AdminLayout />
                </RequireAdmin>
              }
            >
              <Route index element={<Dashboard />} />
              <Route path="enquiries" element={<EnquiriesManager />} />
              <Route path="features" element={<FeaturesManager />} />
              <Route path="plans" element={<PlansManager />} />
              <Route path="faqs" element={<FaqsManager />} />
              <Route path="demo" element={<DemoManager />} />
              <Route path="releases" element={<ReleasesManager />} />
              <Route path="pages/home" element={<HomePageCms />} />
              <Route path="pages/about" element={<AboutPageCms />} />
              <Route path="pages/contact-info" element={<ContactPageCms />} />
              <Route path="pages/legal" element={<LegalPageCms />} />
              <Route path="pages/settings" element={<SettingsPageCms />} />
              <Route path="users" element={<UsersAndLogs />} />
            </Route>

            {/* Public Website Routes */}
            <Route path="/" element={<PublicLayout><Home /></PublicLayout>} />
            <Route path="/features" element={<PublicLayout><Features /></PublicLayout>} />
            <Route path="/demo" element={<PublicLayout><Demo /></PublicLayout>} />
            <Route path="/pricing" element={<PublicLayout><Pricing /></PublicLayout>} />
            <Route path="/download" element={<PublicLayout><Download /></PublicLayout>} />
            <Route path="/about" element={<PublicLayout><About /></PublicLayout>} />
            <Route path="/contact" element={<PublicLayout><Contact /></PublicLayout>} />
            <Route path="/faq" element={<PublicLayout><FAQ /></PublicLayout>} />
            <Route path="/privacy" element={<PublicLayout><Privacy /></PublicLayout>} />
            <Route path="/terms" element={<PublicLayout><Terms /></PublicLayout>} />
            <Route path="/license" element={<PublicLayout><License /></PublicLayout>} />
            <Route path="*" element={<PublicLayout><NotFound /></PublicLayout>} />
          </Routes>
        </SiteContentProvider>
      </ToastProvider>
    </BrowserRouter>
  );
}
