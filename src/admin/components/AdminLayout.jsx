import { useState } from 'react';
import { NavLink, Outlet, useNavigate, useLocation, Link } from 'react-router-dom';
import {
  LayoutDashboard,
  MessageSquare,
  Layers,
  CreditCard,
  HelpCircle,
  PlayCircle,
  DownloadCloud,
  FileText,
  Users,
  LogOut,
  ExternalLink,
  Menu,
  X,
  ShieldCheck,
  Settings,
  Info,
  Phone,
  Scale,
  SlidersHorizontal,
} from 'lucide-react';
import { clearAdminSession, getStoredAdminUser } from '../services/adminApi';

const navGroups = [
  {
    label: 'Website Admin',
    items: [
      { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
      { to: '/admin/enquiries', label: 'Enquiries & Leads', icon: MessageSquare },
      { to: '/admin/features', label: 'Features', icon: Layers },
      { to: '/admin/plans', label: 'Pricing Plans', icon: CreditCard },
      { to: '/admin/faqs', label: 'FAQs', icon: HelpCircle },
      { to: '/admin/demo', label: 'Demo Chapters', icon: PlayCircle },
      { to: '/admin/releases', label: 'Releases & Downloads', icon: DownloadCloud },
    ],
  },
  {
    label: 'Software Admin',
    items: [
      { to: '/admin/pages/home', label: 'Home Page', icon: FileText },
      { to: '/admin/pages/about', label: 'About Us', icon: Info },
      { to: '/admin/pages/contact-info', label: 'Contact Info', icon: Phone },
      { to: '/admin/pages/legal', label: 'Legal Pages', icon: Scale },
      { to: '/admin/pages/settings', label: 'Brand & Settings', icon: Settings },
      { to: '/admin/users', label: 'Admins & Audit Logs', icon: Users },
    ],
  },
];

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const adminUser = getStoredAdminUser();

  const handleLogout = () => {
    clearAdminSession();
    navigate('/admin/login', { replace: true });
  };

  const sidebarContent = (
    <div className="relative flex h-full flex-col overflow-hidden bg-gradient-to-b from-[#090D16] via-[#131130] to-[#1E1B4B] text-[#E2E8F0] border-r border-white/10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 -left-16 h-48 w-48 rounded-full bg-indigo-500/20 blur-3xl"
      />
      <div className="relative flex items-center justify-between border-b border-white/10 px-5 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#6366F1] via-[#8B5CF6] to-[#EC4899] text-white shadow-lg shadow-indigo-500/35 ring-1 ring-white/20">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm font-extrabold tracking-tight text-white">Aajaika Admin</p>
            <p className="text-[10px] font-semibold text-indigo-300 uppercase tracking-wider">
              Control Center
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setSidebarOpen(false)}
          className="lg:hidden rounded-lg p-1 text-white/70 hover:bg-white/10 cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <nav className="relative flex-1 overflow-y-auto px-3 py-4 space-y-5">
        {navGroups.map((group) => (
          <div key={group.label}>
            <p className="px-3 mb-2 text-[10px] font-bold uppercase tracking-widest text-indigo-300/55">
              {group.label}
            </p>
            <div className="space-y-1">
              {group.items.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    onClick={() => setSidebarOpen(false)}
                    className={({ isActive }) =>
                      `group relative flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-xs font-semibold transition-all duration-200 ${isActive
                        ? 'bg-gradient-to-r from-[#4F46E5] via-[#6366F1] to-[#7C3AED] text-white shadow-lg shadow-indigo-600/30 ring-1 ring-white/15'
                        : 'text-slate-300/90 hover:bg-white/8 hover:text-white hover:translate-x-1'
                      }`
                    }
                  >
                    <Icon className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:scale-110" />
                    <span>{item.label}</span>
                  </NavLink>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className="relative border-t border-white/10 bg-black/25 p-4 space-y-3 backdrop-blur-md">
        <Link
          to="/"
          target="_blank"
          rel="noreferrer"
          className="flex items-center justify-between rounded-xl border border-indigo-400/25 bg-gradient-to-r from-indigo-500/15 via-violet-500/15 to-fuchsia-500/15 px-3.5 py-2 text-xs font-semibold text-indigo-200 hover:from-indigo-500/30 hover:to-violet-500/30 hover:text-white transition"
        >
          <span>View Live Website</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </Link>
        <div className="flex items-center justify-between gap-2 rounded-xl bg-white/5 px-2.5 py-2 border border-white/8">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 text-[11px] font-extrabold text-white">
              {(adminUser?.fullName || 'A').slice(0, 2).toUpperCase()}
            </div>
            <div className="min-w-0">
              <p className="truncate text-xs font-bold text-white">
                {adminUser?.fullName || 'Admin'}
              </p>
              <p className="truncate text-[10px] text-slate-400">
                {adminUser?.role || 'ADMIN'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            title="Sign out"
            className="rounded-lg p-1.5 text-rose-300 hover:bg-rose-500/25 hover:text-white transition cursor-pointer"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="admin-shell flex min-h-screen">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 sticky top-0 h-screen">
        {sidebarContent}
      </aside>

      {/* Mobile Sidebar */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="relative z-10 w-64 max-w-[80vw] h-full">
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-indigo-100/90 bg-gradient-to-r from-white/95 via-indigo-50/40 to-white/95 px-4 sm:px-6 py-3 backdrop-blur-2xl shadow-xs">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden rounded-xl border border-slate-200 bg-white p-2 text-slate-600 cursor-pointer"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="hidden sm:flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#2563EB] via-[#4F46E5] to-[#7C3AED] text-white shadow-md shadow-indigo-500/25 ring-1 ring-indigo-300/40">
              <SlidersHorizontal className="h-4 w-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-sm sm:text-[15px] font-extrabold tracking-tight bg-gradient-to-r from-[#0F172A] via-[#312E81] to-[#4F46E5] bg-clip-text text-transparent">
                  Aajaika Website Control Center
                </h1>
                <span className="hidden md:inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Live
                </span>
              </div>
              <p className="text-[11px] font-medium text-slate-500">
                Manage live content, pricing, releases, enquiries, and admin access
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Link
              to="/"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-xl border border-indigo-200 bg-gradient-to-r from-indigo-50 to-violet-50 px-3 py-1.5 text-xs font-semibold text-indigo-700 hover:from-indigo-100 hover:to-violet-100"
            >
              Live Site <ExternalLink className="h-3.5 w-3.5" />
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-gradient-to-r from-rose-50 to-red-50 px-3 py-1.5 text-xs font-semibold text-rose-700 hover:from-rose-100 hover:to-red-100 cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" /> Logout
            </button>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          <div key={location.pathname} className="admin-page-enter">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
