import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  MessageSquare,
  Layers,
  CreditCard,
  HelpCircle,
  PlayCircle,
  DownloadCloud,
  FileText,
  Activity,
  ArrowRight,
  RefreshCw,
  ShieldCheck,
  LayoutDashboard,
  Eye,
  Zap,
  Settings,
} from 'lucide-react';
import { adminApi } from '../services/adminApi';
import { useToast } from '../components/ToastContext';

const statCards = [
  { key: 'enquiries', label: 'Enquiries & Leads', sub: 'Customer requests', icon: MessageSquare, to: '/admin/enquiries', color: 'from-amber-500 to-orange-600', accent: 'bg-amber-500' },
  { key: 'features', label: 'Feature Modules', sub: 'Core capabilities', icon: Layers, to: '/admin/features', color: 'from-orange-600 to-red-700', accent: 'bg-orange-600' },
  { key: 'plans', label: 'Pricing Plans', sub: 'Active subscriptions', icon: CreditCard, to: '/admin/plans', color: 'from-emerald-600 to-teal-700', accent: 'bg-emerald-600' },
  { key: 'faqs', label: 'FAQ Entries', sub: 'Help center items', icon: HelpCircle, to: '/admin/faqs', color: 'from-sky-600 to-blue-700', accent: 'bg-sky-600' },
  { key: 'demoChapters', label: 'Demo Chapters', sub: 'Walkthrough screens', icon: PlayCircle, to: '/admin/demo', color: 'from-violet-600 to-purple-700', accent: 'bg-violet-600' },
  { key: 'releases', label: 'App Releases', sub: 'Desktop installers', icon: DownloadCloud, to: '/admin/releases', color: 'from-rose-600 to-pink-700', accent: 'bg-rose-600' },
  { key: 'pages', label: 'CMS Pages', sub: 'Editable site pages', icon: FileText, to: '/admin/pages/home', color: 'from-stone-700 to-stone-900', accent: 'bg-stone-800' },
  { key: 'events', label: 'Tracked Events', sub: 'Visitor page views', icon: Activity, to: '/admin/users', color: 'from-yellow-600 to-amber-700', accent: 'bg-amber-600' },
];

export default function Dashboard() {
  const [summary, setSummary] = useState({});
  const [recentEnquiries, setRecentEnquiries] = useState([]);
  const [recentEvents, setRecentEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToast } = useToast();

  const loadData = async (manual = false) => {
    setLoading(true);
    try {
      const [sum, enq, evts] = await Promise.all([
        adminApi.getSummary(),
        adminApi.listEnquiries({ page: 0, size: 5 }),
        adminApi.listEvents().catch(() => []),
      ]);
      setSummary(sum || {});
      setRecentEnquiries(enq?.content || []);
      setRecentEvents((evts || []).slice(0, 8));
      if (manual) {
        addToast('Dashboard refreshed');
      }
    } catch (err) {
      addToast(err.message || 'Failed to load dashboard', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData(false);
  }, []);

  return (
    <div className="space-y-6">
      {/* Executive Welcome Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0F172A] via-[#1E1B4B] to-[#312E81] p-6 sm:p-7 text-white shadow-xl shadow-indigo-950/20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full bg-[#8B5CF6]/30 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-10 -bottom-16 h-44 w-44 rounded-full bg-[#06B6D4]/20 blur-3xl"
        />
        <div className="relative flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-300/20 bg-white/10 px-3 py-1 text-[11px] font-semibold text-indigo-200 backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-[#10B981] animate-pulse" />
              System Online · Full Website Control
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight !text-white flex items-center gap-2">
              <LayoutDashboard className="h-5 w-5 text-[#A78BFA]" />
              Dashboard Overview
            </h2>
            <p className="text-xs sm:text-sm text-indigo-100/80 max-w-xl">
              Real-time snapshot of your Aajaika hotel website database, live CMS pages, and visitor activity.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              to="/admin/pages/home"
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#6366F1] via-[#8B5CF6] to-[#EC4899] px-4 py-2 text-xs font-bold text-white shadow-lg shadow-indigo-500/30 hover:brightness-110 transition"
            >
              <Eye className="h-3.5 w-3.5" /> Edit Home Page
            </Link>
            <button
              type="button"
              onClick={() => loadData(true)}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold text-white hover:bg-white/20 backdrop-blur-sm transition cursor-pointer disabled:opacity-60"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
              {loading ? 'Refreshing...' : 'Refresh'}
            </button>
          </div>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3.5">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.key}
              to={card.to}
              className="group relative flex items-center gap-2.5 sm:gap-4 overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white px-3 py-3.5 sm:px-4 sm:py-5 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#A5B4FC] hover:shadow-md"
            >
              <div className={`absolute inset-x-0 top-0 h-0.5 ${card.accent} opacity-75 group-hover:opacity-100 transition`} />
              <div className={`flex h-9 w-9 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${card.color} text-white shadow-sm transition-transform duration-200 group-hover:scale-105`}>
                <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline justify-between gap-1 sm:gap-2">
                  <p className="text-lg sm:text-2xl font-extrabold tracking-tight text-[#0F172A] leading-none">
                    {summary[card.key] ?? '—'}
                  </p>
                  <ArrowRight className="h-3.5 w-3.5 text-[#94A3B8] opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 group-hover:text-[#4F46E5] transition-all" />
                </div>
                <p className="text-[11px] sm:text-xs font-bold text-[#0F172A] mt-1 sm:mt-1.5 truncate">{card.label}</p>
                <p className="text-[10px] sm:text-[11px] text-[#64748B] mt-0.5 truncate">{card.sub}</p>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Recent Enquiries & Visitor Events */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Enquiries */}
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3.5 mb-4">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#EEF2FF] text-[#6366F1]">
                <MessageSquare className="h-4 w-4" />
              </div>
              <h3 className="text-sm font-extrabold text-[#0F172A]">Recent Enquiries</h3>
            </div>
            <Link
              to="/admin/enquiries"
              className="inline-flex items-center gap-1 rounded-lg bg-[#EEF2FF] px-2.5 py-1 text-xs font-bold text-[#4338CA] hover:bg-[#E0E7FF] transition"
            >
              View all <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
          {recentEnquiries.length === 0 ? (
            <p className="text-xs text-[#64748B] py-8 text-center">No enquiries yet.</p>
          ) : (
            <div className="space-y-2.5">
              {recentEnquiries.map((e) => {
                const initials = (e.name || 'A')
                  .split(' ')
                  .map((p) => p[0])
                  .slice(0, 2)
                  .join('')
                  .toUpperCase();
                return (
                  <div
                    key={e.id}
                    className="flex items-center justify-between gap-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-3 text-xs transition hover:border-[#A5B4FC]"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#4338CA] to-[#D97706] text-[10px] font-extrabold text-white">
                        {initials}
                      </div>
                      <div className="min-w-0">
                        <p className="font-bold text-[#0F172A] truncate">
                          {e.name} {e.businessName ? `· ${e.businessName}` : ''}
                        </p>
                        <p className="text-[11px] text-[#64748B] truncate">
                          {e.enquiryType} · {e.email}
                        </p>
                      </div>
                    </div>
                    <span className="shrink-0 rounded-full bg-amber-50 border border-amber-200 px-2.5 py-0.5 text-[10px] font-extrabold text-amber-800">
                      {e.status}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Quick Actions & Shortcuts */}
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3.5 mb-4">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#EEF2FF] text-[#6366F1]">
                <Zap className="h-4 w-4" />
              </div>
              <h3 className="text-sm font-extrabold text-[#0F172A]">Quick Actions &amp; Shortcuts</h3>
            </div>
            <Link
              to="/admin/pages/home"
              className="inline-flex items-center gap-1 rounded-lg bg-[#EEF2FF] px-2.5 py-1 text-xs font-bold text-[#4338CA] hover:bg-[#E0E7FF] transition"
            >
              CMS Editor <ArrowRight className="h-3 w-3" />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-2 sm:gap-2.5">
            {[
              { title: 'Edit Home Page', sub: 'Hero, sections & live preview', to: '/admin/pages/home', icon: FileText, color: 'from-indigo-500 to-violet-600' },
              { title: 'Manage Features', sub: 'Core modules & capabilities', to: '/admin/features', icon: Layers, color: 'from-blue-500 to-indigo-600' },
              { title: 'Pricing Plans', sub: 'Tiers, rates & highlights', to: '/admin/plans', icon: CreditCard, color: 'from-emerald-500 to-teal-600' },
              { title: 'Publish Release', sub: 'Desktop installer & notes', to: '/admin/releases', icon: DownloadCloud, color: 'from-rose-500 to-pink-600' },
              { title: 'Brand & Settings', sub: 'Logo, SEO & maintenance', to: '/admin/pages/settings', icon: Settings, color: 'from-amber-500 to-orange-600' },
              { title: 'FAQs & Demo', sub: 'Help center & walkthroughs', to: '/admin/faqs', icon: HelpCircle, color: 'from-sky-500 to-blue-600' },
            ].map((action) => {
              const ActionIcon = action.icon;
              return (
                <Link
                  key={action.to}
                  to={action.to}
                  className="group flex items-center gap-2 sm:gap-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-2.5 sm:p-3 transition-all duration-200 hover:border-[#A5B4FC] hover:bg-[#EEF2FF]/60 hover:shadow-xs"
                >
                  <div className={`flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br ${action.color} text-white shadow-xs transition-transform duration-200 group-hover:scale-105`}>
                    <ActionIcon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] sm:text-xs font-bold text-[#0F172A] truncate">{action.title}</p>
                    <p className="text-[10px] sm:text-[11px] text-[#64748B] truncate">{action.sub}</p>
                  </div>
                  <ArrowRight className="hidden sm:block h-3.5 w-3.5 shrink-0 text-[#94A3B8] opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 group-hover:text-[#4338CA] transition-all" />
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
