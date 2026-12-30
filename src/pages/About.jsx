import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BarChart3,
  Building2,
  Calendar,
  CheckCircle2,
  Coffee,
  Compass,
  DatabaseBackup,
  Download,
  FileCheck2,
  HeartHandshake,
  Layers,
  Lightbulb,
  LogOut,
  MonitorSmartphone,
  Package,
  Printer,
  QrCode,
  ReceiptIndianRupee,
  Search,
  ShieldCheck,
  ShoppingBag,
  Target,
  TrendingUp,
  Users,
  UtensilsCrossed,
  Wallet,
  Zap,
} from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import PageContainer from '../components/layout/PageContainer';
import SectionHeading from '../components/common/SectionHeading';
import Button from '../components/common/Button';
import { useSiteContent } from '../context/SiteContentContext';

const whyChooseItems = [
  {
    icon: ReceiptIndianRupee,
    title: 'Smart GST Billing',
    desc: 'Simplify billing and manage transactions efficiently with tax-ready invoices and 80mm thermal receipts.',
  },
  {
    icon: Package,
    title: 'Inventory Management',
    desc: 'Track stock, monitor inventory, and manage products, suppliers, and daily kitchen purchases effectively.',
  },
  {
    icon: BarChart3,
    title: 'Business Analytics',
    desc: 'Understand business performance through meaningful reports across Cash, UPI, Card, and item-wise sales.',
  },
  {
    icon: Users,
    title: 'Multi-User Access',
    desc: 'Manage employees with controlled role-based access for cashiers, captains, kitchen staff, and admins.',
  },
  {
    icon: Wallet,
    title: 'Expense Tracking',
    desc: 'Monitor business expenses, vendor payouts, and daily cash flow to maintain better financial visibility.',
  },
  {
    icon: MonitorSmartphone,
    title: 'Easy Accessibility',
    desc: 'Manage supported business operations conveniently across Windows Desktop POS and Web App.',
  },
];

const softwareModules = [
  {
    title: 'GST Billing',
    tag: 'POS & Invoices',
    icon: ReceiptIndianRupee,
    desc: 'Fast table and counter billing with automatic GST tax slabs, discounts, and 80mm thermal print.',
    image: '/images/about/mod-gst-billing.jpg',
  },
  {
    title: 'Inventory Management',
    tag: 'Stock & Purchase',
    icon: Package,
    desc: 'Monitor raw materials, purchase bills, vendor balances, and low-stock alerts in real time.',
    image: '/images/about/mod-inventory.jpg',
  },
  {
    title: 'Customer Management',
    tag: 'Tables & Guests',
    icon: Users,
    desc: 'Coordinate dining tables, guest profiles, order history, and faster repeat service.',
    image: '/images/about/mod-customer.jpg',
  },
  {
    title: 'Expense Tracking',
    tag: 'Payments & Ledger',
    icon: Wallet,
    desc: 'Track daily operational expenses, UPI QR settlements, and mode-wise cash reconciliation.',
    image: '/images/about/mod-expense.jpg',
  },
  {
    title: 'Barcode & QR Billing',
    tag: 'KOT & Self-Order',
    icon: QrCode,
    desc: 'Instant kitchen order tickets (KOT), contactless table QR ordering, and quick barcode scanning.',
    image: '/images/about/mod-barcode-qr.jpg',
  },
  {
    title: 'Business Reports',
    tag: 'Live Overview',
    icon: BarChart3,
    desc: 'Real-time sales counters, bill request queues, and exportable daily & monthly summaries.',
    image: '/images/about/mod-reports.jpg',
  },
  {
    title: 'Multi-User Access',
    tag: 'Staff & Roles',
    icon: ShieldCheck,
    desc: 'Assign role-based permissions for managers, cashiers, and captains with activity clarity.',
    image: '/images/about/about-step-support.png',
  },
  {
    title: 'Automatic Backup',
    tag: 'Menu & Data Safety',
    icon: DatabaseBackup,
    desc: 'Keep your menu catalogue, invoices, and operational records safely backed up and recoverable.',
    image: '/images/about/mod-backup.jpg',
  },
];

const coreValues = [
  {
    icon: CheckCircle2,
    title: 'Simplicity',
    desc: 'Technology that is easy to understand and use for every counter and kitchen team member.',
  },
  {
    icon: Lightbulb,
    title: 'Innovation',
    desc: 'Continuously improving our solutions to match real-world hospitality workflows.',
  },
  {
    icon: ShieldCheck,
    title: 'Reliability',
    desc: 'Providing dependable business management tools built for busy daily service hours.',
  },
  {
    icon: HeartHandshake,
    title: 'Customer Focus',
    desc: 'Understanding and addressing customer needs with practical, responsive onboarding.',
  },
  {
    icon: Zap,
    title: 'Efficiency',
    desc: 'Reducing manual work and saving valuable time across KOT, billing, and closing reports.',
  },
  {
    icon: TrendingUp,
    title: 'Growth',
    desc: 'Supporting businesses in their digital journey from a single outlet to multiple branches.',
  },
];

const foodBusinesses = [
  {
    title: 'Restaurants',
    icon: UtensilsCrossed,
    desc: 'Coordinate floor tables, instant KOT routing, QR self-ordering, and fast GST billing without bottlenecks.',
    image: '/images/about/about-serve-restaurants.png',
  },
  {
    title: 'Cafes',
    icon: Coffee,
    desc: 'Keep peak-hour queues moving with quick item search, modifier notes, and rapid thermal receipts.',
    image: '/images/about/about-serve-cafes.png',
  },
  {
    title: 'Hotels with Food & Dining Operations',
    icon: Building2,
    desc: 'Unify dining hall service, room-linked dining bills, kitchen stock control, and daily tax reports.',
    image: '/images/about/about-serve-hotels.png',
  },
  {
    title: 'Takeaway Businesses',
    icon: ShoppingBag,
    desc: 'Handle high-volume counter orders, parcel tokens, UPI QR payments, and instant bill printing.',
    image: '/images/about/about-serve-takeaway.jpg',
  },
  {
    title: 'Mess & Food Service Businesses',
    icon: Layers,
    desc: 'Manage daily meal plans, bulk menu items, expense tracking, and multi-branch reporting effortlessly.',
    image: '/images/about/about-serve-mess.jpg',
  },
];

const branchPresets = {
  'Main Branch': {
    sales: '₹48,250',
    orders: '142',
    available: '5 / 21',
    occupied: '16 / 21',
    billRequests: '4',
    customers: '186',
    avgBill: '₹340',
    collection: '₹46,890',
    cash: '40%',
    upi: '35%',
    card: '20%',
    others: '5%',
  },
  'City Center': {
    sales: '₹31,940',
    orders: '96',
    available: '8 / 18',
    occupied: '10 / 18',
    billRequests: '2',
    customers: '124',
    avgBill: '₹332',
    collection: '₹31,100',
    cash: '32%',
    upi: '46%',
    card: '18%',
    others: '4%',
  },
};

const dashboardTabs = [
  { id: 'admin', label: 'Owner Admin Panel', icon: Building2 },
  { id: 'overview', label: 'Hotel Overview', icon: BarChart3 },
  { id: 'kot', label: 'KOT', icon: UtensilsCrossed },
  { id: 'billing', label: 'Billing / Invoices', icon: ReceiptIndianRupee },
  { id: 'tables', label: 'Tables', icon: Layers },
  { id: 'menu', label: 'Menu Items', icon: Coffee },
  { id: 'payments', label: 'Payments', icon: Wallet },
  { id: 'purchase', label: 'Purchase', icon: ShoppingBag },
];

function HeroDashboardSuite() {
  const [activeTab, setActiveTab] = useState('admin');
  const [isPaused, setIsPaused] = useState(false);
  const [branch, setBranch] = useState('Main Branch');
  const [searchQuery, setSearchQuery] = useState('');
  const [kotList, setKotList] = useState([
    { id: 'KOT-104', table: 'Table 04', items: '2x Paneer Tikka, 3x Butter Naan', status: 'Preparing' },
    { id: 'KOT-105', table: 'Table 09', items: '1x Veg Biryani, 2x Masala Chaas', status: 'Ready' },
    { id: 'KOT-106', table: 'Table 12', items: '2x Cold Coffee, 1x Club Sandwich', status: 'Preparing' },
  ]);

  useEffect(() => {
    if (isPaused) return undefined;
    const timer = setInterval(() => {
      setActiveTab((prev) => {
        const currentIndex = dashboardTabs.findIndex((t) => t.id === prev);
        const nextIndex = (currentIndex + 1) % dashboardTabs.length;
        return dashboardTabs[nextIndex].id;
      });
    }, 950);
    return () => clearInterval(timer);
  }, [isPaused]);

  const metrics = branchPresets[branch];
  const filteredKot = kotList.filter(
    (k) =>
      !searchQuery.trim() ||
      k.table.toLowerCase().includes(searchQuery.toLowerCase()) ||
      k.items.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const toggleKotStatus = (id) => {
    setKotList((prev) =>
      prev.map((k) =>
        k.id === id ? { ...k, status: k.status === 'Preparing' ? 'Ready' : 'Served' } : k
      )
    );
  };

  return (
    <div
      className="relative mx-auto mt-8 max-w-[1040px] px-2 sm:px-4"
      style={{ perspective: 1400 }}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <motion.div
        initial={{ opacity: 0, y: 28, rotateX: 4, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
        transition={{ type: 'spring', stiffness: 140, damping: 18, delay: 0.1 }}
        className="relative"
      >
        {/* Main Interactive Tablet Frame */}
        <div className="overflow-hidden rounded-[24px] border-[4px] border-[#E7E5E4] bg-[#FFFBF5] shadow-[0_28px_70px_-15px_rgba(67,20,7,0.28)] flex flex-col md:flex-row">
          {/* Left Dark Espresso Sidebar */}
          <aside className="w-full md:w-52 shrink-0 bg-gradient-to-b from-[#3A1409] to-[#260B04] p-3 md:p-4 text-white flex flex-col justify-between">
            <div>
              <div className="flex md:flex-col items-center justify-between md:justify-center border-b border-white/10 pb-2.5 mb-2.5 md:pb-3.5 md:mb-3">
                <div className="flex md:flex-col items-center gap-2 md:gap-0">
                  <img
                    src="/images/aajaika-logo.png"
                    alt="Aajaika Logo"
                    className="h-7 w-7 md:h-10 md:w-10 object-contain drop-shadow-sm"
                  />
                  <div className="flex flex-col md:items-center leading-tight">
                    <span className="md:mt-1.5 text-sm font-extrabold tracking-tight font-display !text-white">
                      Aajaika
                    </span>
                    <span className="text-[9px] font-bold uppercase tracking-[0.16em] text-[#F59E0B]">
                      HOTEL &amp; RESTRO SUITE
                    </span>
                  </div>
                </div>
                <span className="md:hidden rounded-full bg-white/10 border border-white/15 px-2 py-0.5 text-[9px] font-semibold text-[#FDE68A]">
                  POS Preview
                </span>
              </div>

              <nav className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-1 gap-1.5">
                {dashboardTabs.map((tab) => {
                  const Icon = tab.icon;
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex items-center gap-1.5 md:gap-2 rounded-lg px-2.5 py-2 text-left text-[11px] font-medium transition-all cursor-pointer ${isActive
                        ? 'bg-gradient-to-r from-[#B45309] to-[#D97706] text-white font-semibold shadow-sm'
                        : 'bg-white/5 md:bg-transparent text-white/80 hover:bg-white/10 hover:text-white'
                        }`}
                    >
                      <Icon className="h-3.5 w-3.5 shrink-0" />
                      <span className="truncate">{tab.label}</span>
                    </button>
                  );
                })}
              </nav>
            </div>

            <div className="hidden md:flex flex-col gap-1.5 pt-4 mt-4 border-t border-white/10 text-[10px] text-white/70">
              <div className="flex items-center gap-1.5 px-2">
                <Building2 className="h-3.5 w-3.5 text-[#F59E0B]" />
                <span>Unlimited Branch Plan</span>
              </div>
              <Link
                to="/contact?enquiry=demo"
                className="flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-white/80 hover:bg-white/10 hover:text-white transition-colors"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span>Book Live Walkthrough</span>
              </Link>
            </div>
          </aside>

          {/* Right Main Workspace */}
          <div className="flex-1 flex flex-col min-w-0 bg-[#FFFBF5]">
            {/* Top Amber-Terracotta Bar */}
            <div className="bg-gradient-to-r from-[#9A4A1A] via-[#B45309] to-[#C26A27] px-3.5 sm:px-4 py-3 text-white flex flex-col gap-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="text-xs sm:text-sm font-bold tracking-tight truncate">
                    Aajaika Hotel &amp; Restaurant Suite
                  </span>
                  <span className="shrink-0 inline-flex items-center gap-1 rounded-full bg-[#10B981]/25 border border-[#10B981]/50 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-[#A7F3D0]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#10B981] animate-pulse" />
                    LIVE
                  </span>
                </div>

                <div className="flex items-center gap-2 text-[11px]">
                  <select
                    aria-label="Select branch"
                    value={branch}
                    onChange={(e) => setBranch(e.target.value)}
                    className="rounded-lg border border-white/25 bg-black/20 px-2 py-1 text-[11px] font-semibold text-white focus:outline-none cursor-pointer"
                  >
                    <option value="Main Branch" className="text-[#1C1917]">
                      Main Branch
                    </option>
                    <option value="City Center" className="text-[#1C1917]">
                      City Center
                    </option>
                  </select>
                  <span className="hidden sm:inline-flex rounded-lg border border-white/20 bg-black/15 px-2.5 py-1 text-[10px] font-medium text-white/90">
                    Active · 356 Days Left
                  </span>
                  <Link
                    to="/pricing"
                    className="rounded-lg bg-gradient-to-r from-[#F59E0B] to-[#FBBF24] px-2.5 py-1 text-[11px] font-bold text-[#431407] shadow-xs hover:brightness-105"
                  >
                    Upgrade
                  </Link>
                </div>
              </div>

              <div className="w-full relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-white/70" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search tables, menu items, orders..."
                  className="w-full rounded-lg border border-white/20 bg-black/15 pl-8 pr-3 py-1.5 text-xs text-white placeholder-white/65 focus:border-[#FCD34D] focus:outline-none"
                />
              </div>
            </div>

            {/* Interactive Dashboard Content */}
            <div className="p-3 sm:p-5 space-y-3 sm:space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm sm:text-base font-extrabold text-[#1C1917] font-display">
                  {dashboardTabs.find((t) => t.id === activeTab)?.label || 'Dashboard'}
                </h3>
                <span className="text-[11px] font-semibold text-[#9A3412] bg-[#FFF7ED] border border-[#FED7AA] rounded-full px-2.5 py-0.5">
                  Interactive Preview
                </span>
              </div>

              {/* 8 KPI Cards (always live for selected branch) */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {[
                  { label: "Today's Sales", value: metrics.sales, icon: Wallet, tint: 'bg-[#FFF7ED] text-[#B45309]' },
                  { label: "Today's Orders", value: metrics.orders, icon: ShoppingBag, tint: 'bg-[#EFF6FF] text-[#2563EB]' },
                  { label: 'Available Tables', value: metrics.available, icon: Calendar, tint: 'bg-[#ECFDF5] text-[#059669]' },
                  { label: 'Occupied Tables', value: metrics.occupied, icon: UtensilsCrossed, tint: 'bg-[#FEF2F2] text-[#DC2626]' },
                  { label: 'Bill Requests', value: metrics.billRequests, icon: ReceiptIndianRupee, tint: 'bg-[#FEF2F2] text-[#E11D48]' },
                  { label: 'Total Customers', value: metrics.customers, icon: Users, tint: 'bg-[#F5F5F4] text-[#57534E]' },
                  { label: 'Avg Bill Value', value: metrics.avgBill, icon: TrendingUp, tint: 'bg-[#F3E8FF] text-[#7C3AED]' },
                  { label: 'Total Collection', value: metrics.collection, icon: ShieldCheck, tint: 'bg-[#FEFCE8] text-[#CA8A04]' },
                ].map((kpi) => {
                  const KpiIcon = kpi.icon;
                  return (
                    <div
                      key={kpi.label}
                      className="rounded-xl border border-[#E7E5E4] bg-white p-2.5 shadow-2xs transition-all hover:border-[#FDBA74] hover:shadow-sm"
                    >
                      <div className="flex items-center gap-2">
                        <span className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${kpi.tint}`}>
                          <KpiIcon className="h-3.5 w-3.5" />
                        </span>
                        <div className="min-w-0">
                          <p className="truncate text-[10px] font-medium text-[#78716C]">{kpi.label}</p>
                          <p className="text-xs sm:text-sm font-extrabold text-[#1C1917] tabular-nums">
                            {kpi.value}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Dynamic Tab Body */}
              {activeTab === 'kot' ? (
                <div className="rounded-xl border border-[#E7E5E4] bg-white p-3.5 space-y-2.5">
                  <div className="flex items-center justify-between text-xs font-bold text-[#1C1917]">
                    <span>Live Kitchen Order Tickets (Click status to update)</span>
                    <span className="text-[10px] font-semibold text-[#B45309]">80mm Thermal Ready</span>
                  </div>
                  <div className="space-y-2">
                    {filteredKot.map((kot) => (
                      <div
                        key={kot.id}
                        className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#E7E5E4] bg-[#FFFBF5] px-3 py-2 text-xs"
                      >
                        <div>
                          <span className="font-bold text-[#7C2D12]">{kot.id}</span> ·{' '}
                          <span className="font-semibold text-[#1C1917]">{kot.table}</span>
                          <p className="text-[11px] text-[#57534E]">{kot.items}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => toggleKotStatus(kot.id)}
                          className={`rounded-full px-2.5 py-1 text-[10px] font-bold cursor-pointer transition-colors ${kot.status === 'Served'
                            ? 'bg-[#ECFDF5] text-[#059669]'
                            : kot.status === 'Ready'
                              ? 'bg-[#FFF7ED] text-[#B45309]'
                              : 'bg-[#FEF2F2] text-[#DC2626]'
                            }`}
                        >
                          {kot.status}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              ) : activeTab === 'tables' ? (
                <div className="rounded-xl border border-[#E7E5E4] bg-white p-3.5 space-y-2.5">
                  <div className="flex items-center justify-between text-xs font-bold text-[#1C1917]">
                    <span>Live Floor Tables &amp; QR Self-Ordering</span>
                    <span className="text-[10px] font-semibold text-[#059669]">Cash · UPI · Card</span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2">
                    {[
                      { num: 'T-01', state: 'Occupied', cls: 'border-[#FECACA] bg-[#FEF2F2] text-[#B91C1C]' },
                      { num: 'T-02', state: 'QR Order', cls: 'border-[#FED7AA] bg-[#FFF7ED] text-[#B45309]' },
                      { num: 'T-03', state: 'Available', cls: 'border-[#A7F3D0] bg-[#ECFDF5] text-[#047857]' },
                      { num: 'T-04', state: 'Occupied', cls: 'border-[#FECACA] bg-[#FEF2F2] text-[#B91C1C]' },
                      { num: 'T-05', state: 'Available', cls: 'border-[#A7F3D0] bg-[#ECFDF5] text-[#047857]' },
                      { num: 'T-06', state: 'Billed', cls: 'border-[#DDD6FE] bg-[#F5F3FF] text-[#6D28D9]' },
                    ].map((t) => (
                      <div key={t.num} className={`rounded-lg border p-2 text-center ${t.cls}`}>
                        <p className="text-xs font-extrabold">{t.num}</p>
                        <p className="text-[10px] font-semibold">{t.state}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ) : activeTab === 'billing' ? (
                <div className="rounded-xl border border-[#E7E5E4] bg-white p-3.5 space-y-2.5">
                  <div className="flex items-center justify-between text-xs font-bold text-[#1C1917]">
                    <span>Recent GST Invoices &amp; Thermal Receipts</span>
                    <span className="text-[10px] font-semibold text-[#B45309]">80mm + A4 GST</span>
                  </div>
                  <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
                    {[
                      { inv: 'INV-8841', table: 'Table 02', amt: '₹1,240', tax: 'CGST + SGST 5%', badge: 'Paid · UPI' },
                      { inv: 'INV-8842', table: 'Table 09', amt: '₹1,890', tax: 'CGST + SGST 5%', badge: 'Bill Ready' },
                      { inv: 'INV-8843', table: 'Takeaway', amt: '₹460', tax: 'CGST + SGST 5%', badge: 'Paid · Cash' },
                    ].map((bill) => (
                      <div key={bill.inv} className="rounded-lg border border-[#E7E5E4] bg-[#FFFBF5] p-2.5 text-xs">
                        <div className="flex items-center justify-between font-bold text-[#7C2D12]">
                          <span>{bill.inv}</span>
                          <span>{bill.amt}</span>
                        </div>
                        <div className="mt-1 flex items-center justify-between gap-2">
                          <p className="text-[10px] text-[#57534E] truncate">{bill.table} · {bill.tax}</p>
                          <span className="shrink-0 rounded-full bg-[#ECFDF5] px-2 py-0.5 text-[9px] font-bold text-[#059669]">
                            {bill.badge}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : activeTab === 'menu' ? (
                <div className="rounded-xl border border-[#E7E5E4] bg-white p-3.5 space-y-2.5">
                  <div className="flex items-center justify-between text-xs font-bold text-[#1C1917]">
                    <span>Menu Catalogue &amp; Live Availability</span>
                    <span className="text-[10px] font-semibold text-[#059669]">Real-Time Toggle</span>
                  </div>
                  <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
                    {[
                      { item: 'Paneer Tikka Masala', cat: 'Main Course', price: '₹280', status: 'In Stock' },
                      { item: 'Special Veg Biryani', cat: 'Rice & Biryani', price: '₹240', status: 'In Stock' },
                      { item: 'Cold Coffee Supreme', cat: 'Beverages', price: '₹120', status: 'In Stock' },
                    ].map((m) => (
                      <div key={m.item} className="rounded-lg border border-[#E7E5E4] bg-[#FFFBF5] p-2.5 text-xs flex items-center justify-between">
                        <div>
                          <p className="font-bold text-[#1C1917]">{m.item}</p>
                          <p className="text-[10px] text-[#78716C]">{m.cat} · {m.price}</p>
                        </div>
                        <span className="rounded-full bg-[#ECFDF5] px-2 py-0.5 text-[9px] font-bold text-[#059669]">
                          {m.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ) : activeTab === 'payments' ? (
                <div className="rounded-xl border border-[#E7E5E4] bg-white p-3.5 space-y-2.5">
                  <div className="flex items-center justify-between text-xs font-bold text-[#1C1917]">
                    <span>Mode-Wise Daily Settlement</span>
                    <span className="text-[10px] font-semibold text-[#B45309]">Total: {metrics.collection}</span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                    {[
                      { mode: 'Cash', share: metrics.cash, cls: 'bg-[#ECFDF5] text-[#059669] border-[#A7F3D0]' },
                      { mode: 'UPI QR', share: metrics.upi, cls: 'bg-[#FFF7ED] text-[#B45309] border-[#FED7AA]' },
                      { mode: 'Card', share: metrics.card, cls: 'bg-[#EFF6FF] text-[#2563EB] border-[#BFDBFE]' },
                      { mode: 'Others', share: metrics.others, cls: 'bg-[#F5F3FF] text-[#6D28D9] border-[#DDD6FE]' },
                    ].map((p) => (
                      <div key={p.mode} className={`rounded-lg border p-2.5 text-center ${p.cls}`}>
                        <p className="text-[10px] font-semibold">{p.mode}</p>
                        <p className="text-sm font-extrabold">{p.share}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ) : activeTab === 'purchase' ? (
                <div className="rounded-xl border border-[#E7E5E4] bg-white p-3.5 space-y-2.5">
                  <div className="flex items-center justify-between text-xs font-bold text-[#1C1917]">
                    <span>Kitchen Stock &amp; Vendor Purchases</span>
                    <span className="text-[10px] font-semibold text-[#B45309]">Auto Stock Sync</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                    {[
                      { name: 'Fresh Dairy & Paneer', stock: '18 kg', vendor: 'Sahyadri Dairy' },
                      { name: 'Basmati Rice (Aged)', stock: '45 kg', vendor: 'Agro Foods' },
                      { name: 'Cooking Oil & Spices', stock: '24 L', vendor: 'Metro Supply' },
                    ].map((s) => (
                      <div key={s.name} className="rounded-lg border border-[#E7E5E4] bg-[#FFFBF5] p-2.5 flex items-center justify-between gap-2">
                        <div className="min-w-0">
                          <p className="font-bold text-[#1C1917] truncate">{s.name}</p>
                          <p className="text-[10px] text-[#57534E] mt-0.5 truncate">{s.vendor}</p>
                        </div>
                        <span className="shrink-0 rounded-full bg-[#ECFDF5] border border-[#A7F3D0] px-2.5 py-0.5 text-[10px] font-bold text-[#059669]">
                          {s.stock}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
                  {/* Sales Overview */}
                  <div className="rounded-xl border border-[#E7E5E4] bg-white p-3.5">
                    <p className="text-xs font-bold text-[#1C1917]">Sales Overview (Today)</p>
                    <svg viewBox="0 0 220 75" className="mt-2 w-full h-20">
                      <path
                        d="M10 62 Q 45 38, 75 48 T 135 28 T 210 12"
                        fill="none"
                        stroke="#F59E0B"
                        strokeWidth="3"
                        strokeLinecap="round"
                      />
                      <circle cx="10" cy="62" r="3.5" fill="#7C2D12" />
                      <circle cx="75" cy="48" r="3.5" fill="#7C2D12" />
                      <circle cx="135" cy="28" r="3.5" fill="#7C2D12" />
                      <circle cx="210" cy="12" r="3.5" fill="#F59E0B" />
                    </svg>
                  </div>

                  {/* Revenue vs KOT Orders */}
                  <div className="rounded-xl border border-[#E7E5E4] bg-white p-3.5">
                    <p className="text-xs font-bold text-[#1C1917]">Revenue vs KOT Orders</p>
                    <div className="mt-3 flex items-end justify-between gap-1.5 h-16 px-1">
                      {[42, 58, 48, 70, 62, 82, 95].map((h, i) => (
                        <div key={i} className="flex-1 flex items-end gap-0.5 h-full">
                          <div
                            className="w-1/2 rounded-t bg-gradient-to-t from-[#B45309] to-[#F59E0B]"
                            style={{ height: `${h}%` }}
                          />
                          <div
                            className="w-1/2 rounded-t bg-[#10B981]/80"
                            style={{ height: `${Math.max(25, h - 16)}%` }}
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Payment Summary */}
                  <div className="rounded-xl border border-[#E7E5E4] bg-white p-3.5 flex items-center justify-between gap-3">
                    <div>
                      <p className="text-xs font-bold text-[#1C1917]">Payment Summary</p>
                      <div className="mt-2 space-y-1 text-[11px] text-[#57534E]">
                        <p><span className="inline-block h-2 w-2 rounded-full bg-[#10B981] mr-1.5" />Cash {metrics.cash}</p>
                        <p><span className="inline-block h-2 w-2 rounded-full bg-[#F59E0B] mr-1.5" />UPI {metrics.upi}</p>
                        <p><span className="inline-block h-2 w-2 rounded-full bg-[#3B82F6] mr-1.5" />Card {metrics.card}</p>
                        <p><span className="inline-block h-2 w-2 rounded-full bg-[#8B5CF6] mr-1.5" />Others {metrics.others}</p>
                      </div>
                    </div>
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border-[6px] border-[#10B981] border-t-[#F59E0B] border-l-[#3B82F6] text-[11px] font-extrabold text-[#1C1917]">
                      {metrics.sales}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Workable Floating Card Left: Click to view QR Table Ordering */}
        <motion.button
          type="button"
          onClick={() => setActiveTab('tables')}
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
          className="hidden md:flex absolute -left-8 bottom-12 items-center gap-3 rounded-2xl border border-[#A7F3D0] bg-[#FFFFFF]/95 px-4 py-2.5 shadow-2xl backdrop-blur-md cursor-pointer transition-transform hover:scale-105 text-left"
        >
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#10B981] text-white shadow-sm">
            <QrCode className="h-4.5 w-4.5" />
          </span>
          <div>
            <p className="text-xs font-bold text-[#065F46]">QR Table Ordering</p>
            <p className="text-[11px] text-[#047857]">Cash · UPI · Card</p>
          </div>
        </motion.button>

        {/* Workable Floating Card Right: Click to view KOT */}
        <motion.button
          type="button"
          onClick={() => setActiveTab('kot')}
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 4.4, repeat: Infinity, ease: 'easeInOut' }}
          className="hidden md:flex absolute -right-8 top-24 items-center gap-3 rounded-2xl border border-[#FED7AA] bg-[#FFFFFF]/95 px-4 py-2.5 shadow-2xl backdrop-blur-md cursor-pointer transition-transform hover:scale-105 text-left"
        >
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#EA580C] to-[#F59E0B] text-white shadow-sm">
            <Printer className="h-4.5 w-4.5" />
          </span>
          <div>
            <p className="text-xs font-bold text-[#1C1917]">Instant KOT &amp; GST</p>
            <p className="text-[11px] text-[#78716C]">80mm Thermal Ready</p>
          </div>
        </motion.button>
      </motion.div>
    </div>
  );
}

const fadeUp = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.4, ease: 'easeOut' },
};

export default function About({ previewAboutData = null } = {}) {
  const { getPage } = useSiteContent();
  const aboutPage = getPage('about');
  const aboutData = previewAboutData || aboutPage?.data || {};

  const activeWhyChoose =
    Array.isArray(aboutData.whyChooseList) && aboutData.whyChooseList.length > 0
      ? aboutData.whyChooseList.map((item, idx) => ({
        ...(whyChooseItems[idx] || { icon: CheckCircle2 }),
        ...item,
        icon: whyChooseItems[idx]?.icon || CheckCircle2,
      }))
      : whyChooseItems;

  const activeModules =
    Array.isArray(aboutData.modulesList) && aboutData.modulesList.length > 0
      ? aboutData.modulesList.map((item, idx) => ({
        ...(softwareModules[idx] || { icon: Layers, image: '/images/about/mod-gst-billing.jpg' }),
        ...item,
        icon: softwareModules[idx]?.icon || Layers,
      }))
      : softwareModules;

  const activeValues =
    Array.isArray(aboutData.valuesList) && aboutData.valuesList.length > 0
      ? aboutData.valuesList.map((item, idx) => ({
        ...(coreValues[idx] || { icon: CheckCircle2 }),
        ...item,
        icon: coreValues[idx]?.icon || CheckCircle2,
      }))
      : coreValues;

  const activeServe =
    Array.isArray(aboutData.serveList) && aboutData.serveList.length > 0
      ? aboutData.serveList.map((item, idx) => ({
        ...(foodBusinesses[idx] || { icon: UtensilsCrossed, image: '/images/about/about-serve-restaurants.png' }),
        ...item,
        icon: foodBusinesses[idx]?.icon || UtensilsCrossed,
      }))
      : foodBusinesses;

  useDocumentTitle(
    previewAboutData ? undefined : 'About Aajaika | Restaurant & Hotel Management Software',
    previewAboutData
      ? undefined
      : 'Learn about Aajaika, our mission to empower restaurants and hotels with smarter technology, core modules, vision, and commitment.'
  );

  return (
    <div className="bg-[#FFFBF5] text-[#1C1917] overflow-hidden">
      {/* 1. Hero Section – About Aajaika */}
      <section className="relative overflow-hidden border-b border-[#E6DDD0] bg-[#FFFBF5] py-10 sm:py-12">
        {/* Layered Custom Vector Background + Warm Editorial Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/images/about/about-hero-bg.svg')" }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(180, 83, 9, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(180, 83, 9, 0.04) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
        <motion.div
          aria-hidden="true"
          animate={{ y: [0, -16, 0], scale: [1, 1.06, 1] }}
          transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -left-24 top-12 h-80 w-80 rounded-full bg-gradient-to-br from-[#F59E0B]/20 to-[#EA580C]/8 blur-3xl"
        />
        <motion.div
          aria-hidden="true"
          animate={{ y: [0, 16, 0], scale: [1, 1.08, 1] }}
          transition={{ duration: 8.5, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -right-24 top-20 h-80 w-80 rounded-full bg-gradient-to-tl from-[#7C2D12]/15 via-[#F59E0B]/20 to-transparent blur-3xl"
        />

        <PageContainer className="relative">
          {/* Centered Copy & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mx-auto max-w-3xl text-center space-y-5"
          >
            <div className="inline-flex items-center justify-center gap-2.5">
              <span aria-hidden="true" className="h-[2px] w-6 rounded-full bg-[#B45309]" />
              <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] text-[#B45309]">
                {aboutData.eyebrow || 'ABOUT AAJAIKA'}
              </span>
              <span aria-hidden="true" className="h-[2px] w-6 rounded-full bg-[#B45309]" />
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight text-[#1C1917] font-display leading-[1.1] text-balance">
              {aboutData.heroTitle || 'Empowering Restaurants with'}{' '}
              <span className="block sm:inline bg-gradient-to-r from-[#B45309] via-[#D97706] to-[#EA580C] bg-clip-text text-transparent">
                {aboutData.heroTitleAccent || 'Smarter Technology.'}
              </span>
            </h1>

            <p className="mx-auto max-w-2xl text-sm sm:text-lg text-[#57534E] leading-relaxed px-2 sm:px-0">
              {aboutData.heroSubtitle ||
                'Aajaika is a modern restaurant management software solution designed to simplify daily business operations, improve efficiency, and help restaurant owners manage their businesses with confidence.'}
            </p>

            <div className="mx-auto grid max-w-xs grid-cols-1 items-center justify-center gap-3 pt-2 sm:flex sm:max-w-none sm:flex-wrap sm:gap-3.5">
              <Button
                to="/features"
                variant="primary"
                size="lg"
                className="w-full sm:w-auto bg-gradient-to-r from-[#2B0C04] to-[#431407] shadow-lg shadow-[#431407]/20"
              >
                {aboutData.primaryCta || 'Explore Our Software'}
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button to="/contact" variant="secondary" size="lg" className="w-full sm:w-auto bg-[#FFFFFF]">
                {aboutData.secondaryCta || 'Contact Us'}
              </Button>
            </div>
          </motion.div>

          {/* Centered Interactive Dashboard Suite */}
          <HeroDashboardSuite />
        </PageContainer>
      </section>

      {/* 2. Who We Are Section */}
      <section className="py-10 sm:py-12 bg-[#FBF7F0]">
        <PageContainer>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Left Image */}
            <motion.div {...fadeUp} className="lg:col-span-6">
              <div className="group relative overflow-hidden rounded-[24px] border border-[#E6DDD0] bg-white p-2.5 shadow-[0_20px_50px_-18px_rgba(67,20,7,0.18)]">
                <div className="overflow-hidden rounded-[18px]">
                  <img
                    src={aboutData.whoWeAreImage || '/images/about/about-who-we-are.jpg'}
                    alt="Modern restaurant and hotel POS billing counter powered by Aajaika"
                    loading="lazy"
                    className="w-full h-[320px] sm:h-[400px] object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="mt-2.5 flex items-center justify-between rounded-[14px] bg-gradient-to-r from-[#FFF7ED] to-[#FFFBEB] px-4 py-3 border border-[#FED7AA]">
                  <div className="flex items-center gap-2.5">
                    <UtensilsCrossed className="h-4 w-4 text-[#B45309]" />
                    <span className="text-xs font-bold text-[#7C2D12]">
                      Unified Hospitality Workspace
                    </span>
                  </div>
                  <span className="text-[11px] font-semibold text-[#9A3412]">
                    Billing · Inventory · Reports
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Right Content */}
            <motion.div {...fadeUp} className="lg:col-span-6 space-y-6">
              <SectionHeading
                eyebrow={aboutData.whoWeAreEyebrow || 'Who We Are'}
                title={aboutData.whoWeAreTitle || 'Built to Simplify Everyday Restaurant Operations'}
                align="left"
              />

              <p className="text-base text-[#57534E] leading-relaxed">
                {aboutData.whoWeAre ||
                  'Aajaika is built to simplify restaurant management through smart, reliable, and easy-to-use technology. We bring essential business operations together in one platform, helping restaurant owners manage billing, inventory, customers, expenses, and business reports efficiently.'}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                {[
                  {
                    icon: ReceiptIndianRupee,
                    title: 'Unified Billing & KOT',
                    desc: 'Connect dining tables, kitchen tickets, and counter billing seamlessly.',
                  },
                  {
                    icon: Package,
                    title: 'Stock & Expense Control',
                    desc: 'Keep track of purchases, raw inventory, and daily vendor payouts.',
                  },
                  {
                    icon: Users,
                    title: 'Guest & Staff Clarity',
                    desc: 'Manage customer records and role-based employee access in one place.',
                  },
                  {
                    icon: BarChart3,
                    title: 'Actionable Daily Reports',
                    desc: 'Review Cash, UPI, Card collections and sales summaries anytime.',
                  },
                ].map((highlight) => {
                  const Icon = highlight.icon;
                  return (
                    <div
                      key={highlight.title}
                      tabIndex={0}
                      className="group rounded-2xl border border-[#E7E5E4] bg-gradient-to-b from-[#FFFFFF] to-[#FFFBF5] p-4 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#FDBA74] hover:shadow-lg hover:shadow-[#7C2D12]/10 active:-translate-y-1 active:border-[#FDBA74] active:shadow-lg active:shadow-[#7C2D12]/10 focus:-translate-y-1 focus:border-[#FDBA74] focus:shadow-lg focus:outline-none"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#FFF7ED] text-[#B45309] border border-[#FED7AA] transition-all duration-300 group-hover:bg-gradient-to-br group-hover:from-[#7C2D12] group-hover:to-[#D97706] group-hover:text-white group-hover:border-transparent group-active:bg-gradient-to-br group-active:from-[#7C2D12] group-active:to-[#D97706] group-active:text-white group-active:border-transparent group-focus:bg-gradient-to-br group-focus:from-[#7C2D12] group-focus:to-[#D97706] group-focus:text-white group-focus:border-transparent">
                          <Icon className="h-4 w-4" />
                        </span>
                        <h3 className="text-sm font-bold text-[#1C1917] transition-colors group-hover:text-[#7C2D12] group-active:text-[#7C2D12] group-focus:text-[#7C2D12]">
                          {highlight.title}
                        </h3>
                      </div>
                      <p className="mt-2 text-xs text-[#57534E] leading-relaxed">
                        {highlight.desc}
                      </p>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </PageContainer>
      </section>

      {/* 3. Our Mission Section (Full-Width Distinctive Gradient) */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#2B0C04] via-[#431407] to-[#632009] py-10 sm:py-12 text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-1/2 -translate-y-1/2 h-80 w-80 rounded-full bg-[#F59E0B]/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-[#EA580C]/15 blur-3xl"
        />

        <PageContainer className="relative">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <motion.div {...fadeUp} className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2.5">
                <span aria-hidden="true" className="h-[2px] w-6 rounded-full bg-[#F59E0B]" />
                <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] text-[#FCD34D]">
                  {aboutData.missionEyebrow || 'Our Mission'}
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-white font-display leading-[1.15]">
                {aboutData.missionTitle || 'Making Restaurant Management Simpler, Smarter & More Accessible'}
              </h2>

              <p className="max-w-2xl text-base sm:text-lg text-white/85 leading-relaxed">
                {aboutData.mission ||
                  'Our mission is to make restaurant management simpler, smarter, and more accessible through technology. We aim to reduce manual work, improve operational efficiency, and empower restaurant owners with tools that make everyday business management easier.'}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                {(Array.isArray(aboutData.missionPoints) && aboutData.missionPoints.length > 0
                  ? aboutData.missionPoints
                  : [
                    'Reduce Manual Paperwork',
                    'Speed Up Kitchen & Billing Flow',
                    'Simplify Daily Closing Reports',
                  ]
                ).map((point) => (
                  <div
                    key={point}
                    className="flex items-center gap-2.5 rounded-xl border border-white/15 bg-white/8 px-3.5 py-3 text-xs sm:text-sm font-medium text-white/90 backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#F59E0B]/45 hover:bg-white/12"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#10B981]" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div {...fadeUp} className="lg:col-span-5">
              <div className="overflow-hidden rounded-[22px] border border-white/15 bg-white/5 p-2.5 shadow-2xl backdrop-blur-sm">
                <img
                  src={aboutData.missionImage || '/images/about/about-mission-visual.jpg'}
                  alt="Aajaika unified restaurant management hub"
                  loading="lazy"
                  className="w-full h-auto rounded-[16px] object-cover"
                />
              </div>
            </motion.div>
          </div>
        </PageContainer>
      </section>

      {/* 4. Our Vision Section (Split Layout) */}
      <section id="multi-branch" className="scroll-mt-24 py-10 sm:py-12 bg-[#FFFBF5] border-b border-[#E6DDD0]">
        <PageContainer>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <motion.div {...fadeUp} className="lg:col-span-6 order-2 lg:order-1">
              <div className="relative overflow-hidden rounded-[24px] border border-[#E7E5E4] bg-white p-2.5 shadow-xl">
                <img
                  src={aboutData.visionImage || '/images/about/about-vision-analytics.jpg'}
                  alt="Aajaika multi-branch restaurant analytics and cloud dashboard"
                  loading="lazy"
                  className="w-full h-auto rounded-[16px] object-cover"
                />
                <motion.div
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                  className="mt-3 flex items-center justify-between rounded-xl border border-[#FED7AA] bg-gradient-to-r from-[#FFF7ED] to-[#FFFBEB] px-4 py-2.5"
                >
                  <div className="flex items-center gap-2">
                    <Compass className="h-4 w-4 text-[#B45309]" />
                    <span className="text-xs font-bold text-[#7C2D12]">
                      Scalable Digital Transformation
                    </span>
                  </div>
                  <span className="text-[11px] font-semibold text-[#9A3412]">
                    Single Outlet to Multi-Branch
                  </span>
                </motion.div>
              </div>
            </motion.div>

            <motion.div {...fadeUp} className="lg:col-span-6 order-1 lg:order-2 space-y-6">
              <SectionHeading
                eyebrow={aboutData.visionEyebrow || 'Our Vision'}
                title={aboutData.visionTitle || 'A Trusted Technology Partner for Food Businesses'}
                align="left"
              />

              <p className="text-base text-[#57534E] leading-relaxed">
                {aboutData.vision ||
                  'Our vision is to become a trusted technology partner for restaurants and food businesses by delivering innovative, user-friendly, and scalable management solutions. We aspire to support businesses in their digital transformation and help them grow with confidence.'}
              </p>

              <div className="space-y-3 pt-1">
                {[
                  {
                    title: 'User-Friendly by Design',
                    desc: 'Built for real hospitality teams so staff learn quickly with minimal training.',
                  },
                  {
                    title: 'Scalable Architecture',
                    desc: 'Start with one restaurant or cafe and expand to multiple branches seamlessly.',
                  },
                  {
                    title: 'Long-Term Partnership',
                    desc: 'Continuous software refinements aligned with practical business needs.',
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="group flex items-start gap-3.5 rounded-2xl border border-[#E7E5E4] bg-gradient-to-r from-[#FFFFFF] to-[#FFFBF5] p-4 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#FDBA74] hover:shadow-md"
                  >
                    <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#ECFDF5] border border-[#A7F3D0] text-[#10B981] mt-0.5 transition-transform duration-200 group-hover:scale-110">
                      <CheckCircle2 className="h-4 w-4" />
                    </span>
                    <div>
                      <h3 className="text-sm font-bold text-[#1C1917] group-hover:text-[#7C2D12] transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-xs text-[#57534E] mt-0.5 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </PageContainer>
      </section>

      {/* 5. Why Choose Aajaika? (6 Cards) */}
      <section className="relative overflow-hidden py-10 sm:py-12 bg-[#FBF7F0]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 h-[420px] bg-[radial-gradient(ellipse_70%_50%_at_50%_50%,rgba(245,158,11,0.09),transparent_75%)]"
        />

        <PageContainer className="relative">
          <SectionHeading
            eyebrow={aboutData.whyChooseEyebrow || 'Why Choose Aajaika?'}
            title={aboutData.whyChooseTitle || 'Designed for Speed, Accuracy & Control'}
            description={
              aboutData.whyChooseDesc ||
              'Every capability in Aajaika is focused on helping restaurant and hotel teams work faster with fewer errors.'
            }
          />

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {activeWhyChoose.map((item, idx) => {
              const Icon = item.icon;
              const num = String(idx + 1).padStart(2, '0');
              return (
                <motion.div
                  key={item.title}
                  tabIndex={0}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, delay: idx * 0.07, ease: 'easeOut' }}
                  whileHover={{ y: -6, scale: 1.01 }}
                  whileTap={{ y: -6, scale: 1.01 }}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-[20px] border border-[#E7E5E4] bg-gradient-to-b from-[#FFFFFF] via-[#FFFFFF] to-[#FFFBF5] p-6 sm:p-7 shadow-[0_8px_24px_-12px_rgba(67,20,7,0.12)] transition-all duration-300 hover:border-[#FDBA74] hover:shadow-[0_24px_48px_-16px_rgba(124,45,18,0.2)] active:border-[#FDBA74] active:shadow-[0_24px_48px_-16px_rgba(124,45,18,0.2)] focus:border-[#FDBA74] focus:shadow-[0_24px_48px_-16px_rgba(124,45,18,0.2)] focus:outline-none"
                >
                  {/* Top Gradient Accent Bar */}
                  <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#F5EFE6] via-[#FED7AA] to-[#F5EFE6] transition-all duration-300 group-hover:h-1.5 group-hover:from-[#7C2D12] group-hover:via-[#F59E0B] group-hover:to-[#EA580C] group-active:h-1.5 group-active:from-[#7C2D12] group-active:via-[#F59E0B] group-active:to-[#EA580C] group-focus:h-1.5 group-focus:from-[#7C2D12] group-focus:via-[#F59E0B] group-focus:to-[#EA580C]" />

                  {/* Subtle Hover Glow */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#F59E0B]/0 blur-2xl transition-all duration-500 group-hover:bg-[#F59E0B]/18 group-active:bg-[#F59E0B]/18 group-focus:bg-[#F59E0B]/18"
                  />

                  <div className="relative">
                    <div className="flex items-center justify-between">
                      <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[#FED7AA] bg-gradient-to-br from-[#FFF7ED] to-[#FFEDD5] text-[#9A3412] shadow-xs transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 group-hover:border-transparent group-hover:bg-gradient-to-br group-hover:from-[#7C2D12] group-hover:to-[#D97706] group-hover:text-white group-hover:shadow-md group-active:scale-110 group-active:rotate-3 group-active:border-transparent group-active:bg-gradient-to-br group-active:from-[#7C2D12] group-active:to-[#D97706] group-active:text-white group-active:shadow-md group-focus:scale-110 group-focus:rotate-3 group-focus:border-transparent group-focus:bg-gradient-to-br group-focus:from-[#7C2D12] group-focus:to-[#D97706] group-focus:text-white group-focus:shadow-md">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="rounded-full border border-[#F5EFE6] bg-[#FFFBF5] px-2.5 py-0.5 text-[11px] font-extrabold tracking-wider text-[#B45309] transition-colors duration-300 group-hover:border-[#FED7AA] group-hover:bg-[#FFF7ED] group-hover:text-[#7C2D12] group-active:border-[#FED7AA] group-active:bg-[#FFF7ED] group-active:text-[#7C2D12] group-focus:border-[#FED7AA] group-focus:bg-[#FFF7ED] group-focus:text-[#7C2D12]">
                        {num}
                      </span>
                    </div>

                    <h3 className="mt-5 text-lg font-bold text-[#1C1917] font-display transition-colors duration-200 group-hover:text-[#7C2D12] group-active:text-[#7C2D12] group-focus:text-[#7C2D12]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#57534E] leading-relaxed">{item.desc}</p>
                  </div>

                  {/* Animated Bottom Progress Accent */}
                  <div className="mt-6 h-0.5 w-full overflow-hidden rounded-full bg-[#F5EFE6]">
                    <div className="h-full w-10 rounded-full bg-gradient-to-r from-[#B45309] to-[#F59E0B] transition-all duration-500 ease-out group-hover:w-full group-active:w-full group-focus:w-full" />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </PageContainer>
      </section>

      {/* 6. Explore Our Software Modules (8 Screenshot Cards) */}
      <section className="py-10 sm:py-12 bg-[#FFFBF5] border-y border-[#E6DDD0]">
        <PageContainer>
          <SectionHeading
            eyebrow={aboutData.modulesEyebrow || 'Explore Our Software Modules'}
            title={aboutData.modulesTitle || 'Everything Your Restaurant Needs in One Platform'}
            description={
              aboutData.modulesDesc ||
              'Explore the core modules inside Aajaika with real application views across billing, KOT, inventory, and reporting.'
            }
          />

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {activeModules.map((mod, idx) => {
              const Icon = mod.icon;
              return (
                <motion.div
                  key={mod.title}
                  tabIndex={0}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.38, delay: idx * 0.05, ease: 'easeOut' }}
                  whileHover={{ y: -6 }}
                  whileTap={{ y: -6 }}
                  className="group relative flex flex-col overflow-hidden rounded-[20px] border border-[#E7E5E4] bg-gradient-to-b from-[#FFFFFF] to-[#FFFBF5] shadow-[0_8px_24px_-12px_rgba(67,20,7,0.12)] transition-all duration-300 hover:border-[#FDBA74] hover:shadow-[0_22px_44px_-16px_rgba(124,45,18,0.22)] active:border-[#FDBA74] active:shadow-[0_22px_44px_-16px_rgba(124,45,18,0.22)] focus:border-[#FDBA74] focus:shadow-[0_22px_44px_-16px_rgba(124,45,18,0.22)] focus:outline-none"
                >
                  <div className="relative h-48 overflow-hidden bg-[#FFF7ED] border-b border-[#E7E5E4]">
                    <img
                      src={mod.image}
                      alt={`${mod.title} module in Aajaika`}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-108 group-active:scale-108 group-focus:scale-108"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#2B0C04]/25 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-active:opacity-100 group-focus:opacity-100" />
                    <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-[#FED7AA] bg-white/95 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#9A3412] shadow-xs backdrop-blur-sm">
                      <Icon className="h-3 w-3 text-[#B45309]" />
                      {mod.tag}
                    </span>
                  </div>
                  <div className="flex-1 p-5 flex flex-col justify-between">
                    <div>
                      <h3 className="text-base font-bold text-[#1C1917] font-display transition-colors group-hover:text-[#7C2D12] group-active:text-[#7C2D12] group-focus:text-[#7C2D12]">
                        {mod.title}
                      </h3>
                      <p className="mt-1.5 text-xs sm:text-[13px] text-[#57534E] leading-relaxed">
                        {mod.desc}
                      </p>
                    </div>
                    <div className="mt-4 h-0.5 w-8 rounded-full bg-gradient-to-r from-[#B45309] to-[#F59E0B] transition-all duration-500 group-hover:w-full group-active:w-full group-focus:w-full" />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </PageContainer>
      </section>

      {/* 7. Our Core Values (6 Cards) */}
      <section className="relative overflow-hidden py-10 sm:py-12 bg-[#FBF7F0]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 h-[380px] bg-[radial-gradient(ellipse_70%_50%_at_50%_50%,rgba(180,83,9,0.07),transparent_75%)]"
        />

        <PageContainer className="relative">
          <SectionHeading
            eyebrow={aboutData.valuesEyebrow || 'Our Core Values'}
            title={aboutData.valuesTitle || 'Principles That Guide Every Release'}
            description={
              aboutData.valuesDesc ||
              'Six core values behind every feature, screen, and support interaction at Aajaika.'
            }
          />

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {activeValues.map((val, idx) => {
              const Icon = val.icon;
              const num = String(idx + 1).padStart(2, '0');
              return (
                <motion.div
                  key={val.title}
                  tabIndex={0}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, delay: idx * 0.07, ease: 'easeOut' }}
                  whileHover={{ y: -5, scale: 1.01 }}
                  whileTap={{ y: -5, scale: 1.01 }}
                  className="group relative flex items-start gap-4 overflow-hidden rounded-[20px] border border-[#E7E5E4] bg-gradient-to-br from-[#FFFFFF] via-[#FFFDF9] to-[#FFF7ED]/70 p-6 shadow-[0_8px_24px_-12px_rgba(67,20,7,0.1)] transition-all duration-300 hover:border-[#FDBA74] hover:shadow-[0_22px_44px_-16px_rgba(124,45,18,0.2)] active:border-[#FDBA74] active:shadow-[0_22px_44px_-16px_rgba(124,45,18,0.2)] focus:border-[#FDBA74] focus:shadow-[0_22px_44px_-16px_rgba(124,45,18,0.2)] focus:outline-none"
                >
                  {/* Left Vertical Gradient Accent Bar */}
                  <div className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-[#FED7AA] via-[#F59E0B]/60 to-[#FED7AA] transition-all duration-300 group-hover:w-1.5 group-hover:from-[#7C2D12] group-hover:via-[#F59E0B] group-hover:to-[#EA580C] group-active:w-1.5 group-active:from-[#7C2D12] group-active:via-[#F59E0B] group-active:to-[#EA580C] group-focus:w-1.5 group-focus:from-[#7C2D12] group-focus:via-[#F59E0B] group-focus:to-[#EA580C]" />

                  {/* Watermark Index Number */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-4 top-3 font-display text-2xl font-extrabold text-[#EFE7DC] transition-colors duration-300 group-hover:text-[#FDE68A] group-active:text-[#FDE68A] group-focus:text-[#FDE68A]"
                  >
                    {num}
                  </span>

                  <div className="relative inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#431407] to-[#9A3412] text-[#FCD34D] shadow-sm transition-all duration-300 group-hover:scale-110 group-hover:-rotate-3 group-hover:from-[#7C2D12] group-hover:to-[#D97706] group-hover:text-white group-hover:shadow-md group-hover:shadow-[#B45309]/25 group-active:scale-110 group-active:-rotate-3 group-active:from-[#7C2D12] group-active:to-[#D97706] group-active:text-white group-active:shadow-md group-focus:scale-110 group-focus:-rotate-3 group-focus:from-[#7C2D12] group-focus:to-[#D97706] group-focus:text-white group-focus:shadow-md">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="relative pr-6">
                    <h3 className="text-lg font-bold text-[#1C1917] font-display transition-colors duration-200 group-hover:text-[#7C2D12] group-active:text-[#7C2D12] group-focus:text-[#7C2D12]">
                      {val.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#57534E] leading-relaxed">{val.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </PageContainer>
      </section>

      {/* 8. Who We Serve */}
      <section className="py-10 sm:py-12 bg-[#FFFBF5] border-y border-[#E6DDD0]">
        <PageContainer>
          <SectionHeading
            eyebrow={aboutData.serveEyebrow || 'Who We Serve'}
            title={aboutData.serveTitle || 'Built for Every Food Business'}
            description={
              aboutData.serveDesc ||
              'Adaptable workflows tailored for dining halls, quick-service cafes, hotel restaurants, takeaway counters, and food service businesses.'
            }
          />

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-6">
            {activeServe.map((biz, idx) => {
              const Icon = biz.icon;
              const spanClass = idx < 3 ? 'lg:col-span-2' : 'lg:col-span-3';
              return (
                <motion.div
                  key={biz.title}
                  tabIndex={0}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, delay: idx * 0.06, ease: 'easeOut' }}
                  whileHover={{ y: -6 }}
                  whileTap={{ y: -6 }}
                  className={`group overflow-hidden rounded-[22px] border border-[#E7E5E4] bg-gradient-to-b from-[#FFFFFF] to-[#FFFBF5] shadow-[0_10px_28px_-14px_rgba(67,20,7,0.14)] transition-all duration-300 hover:border-[#FDBA74] hover:shadow-[0_24px_48px_-16px_rgba(124,45,18,0.22)] active:border-[#FDBA74] active:shadow-[0_24px_48px_-16px_rgba(124,45,18,0.22)] focus:border-[#FDBA74] focus:shadow-[0_24px_48px_-16px_rgba(124,45,18,0.22)] focus:outline-none ${spanClass}`}
                >
                  <div className="relative h-60 overflow-hidden bg-[#FFF7ED]">
                    <img
                      src={biz.image}
                      alt={biz.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-108 group-active:scale-108 group-focus:scale-108"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#2B0C04]/85 via-[#2B0C04]/25 to-transparent" />
                    <div className="absolute bottom-3.5 left-4 right-4 flex items-center gap-2.5 text-white">
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#F59E0B] to-[#D97706] text-[#431407] shadow-md transition-transform duration-300 group-hover:scale-110 group-active:scale-110 group-focus:scale-110">
                        <Icon className="h-4 w-4" />
                      </span>
                      <h3 className="text-base sm:text-lg font-bold text-white font-display">
                        {biz.title}
                      </h3>
                    </div>
                  </div>
                  <div className="p-5 sm:p-6">
                    <p className="text-sm text-[#57534E] leading-relaxed">{biz.desc}</p>
                    <div className="mt-4 h-0.5 w-10 rounded-full bg-gradient-to-r from-[#B45309] to-[#F59E0B] transition-all duration-500 group-hover:w-full" />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </PageContainer>
      </section>

      {/* 9. Our Commitment */}
      <section className="py-10 sm:py-12 bg-[#FBF7F0]">
        <PageContainer>
          <div className="relative overflow-hidden rounded-[26px] border border-[#FED7AA] bg-gradient-to-br from-[#FFFFFF] via-[#FFFBF5] to-[#FFF7ED] p-8 sm:p-12 shadow-[0_20px_50px_-18px_rgba(124,45,18,0.18)]">
            <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#7C2D12] via-[#F59E0B] to-[#EA580C]" />
            <div className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <motion.div {...fadeUp} className="lg:col-span-7 space-y-5">
                <div className="inline-flex items-center gap-2.5">
                  <span aria-hidden="true" className="h-[2px] w-6 rounded-full bg-[#B45309]" />
                  <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] text-[#B45309]">
                    {aboutData.commitmentEyebrow || 'Our Commitment'}
                  </span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight font-display leading-tight bg-gradient-to-r from-[#431407] via-[#7C2D12] to-[#D97706] bg-clip-text text-transparent">
                  {aboutData.commitmentTitle || 'Committed to Your Business Growth'}
                </h2>
                <p className="text-base text-[#57534E] leading-relaxed">
                  {aboutData.commitment ||
                    'We are committed to delivering practical, reliable, and user-friendly technology that helps restaurant owners manage their businesses with greater convenience and confidence. We continuously work towards improving our software, functionality, and customer experience.'}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                  {(Array.isArray(aboutData.commitmentPoints) && aboutData.commitmentPoints.length > 0
                    ? aboutData.commitmentPoints
                    : ['Menu & Tax Setup', 'Printer & QR Readiness', 'Responsive Support']
                  ).map((step) => (
                    <div
                      key={step}
                      className="flex items-center gap-2 rounded-xl border border-[#E7E5E4] bg-white px-3.5 py-2.5 text-xs font-semibold text-[#1C1917] shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#FDBA74] hover:shadow-sm"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#10B981]" />
                      <span>{step}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div {...fadeUp} className="lg:col-span-5">
                <div className="overflow-hidden rounded-2xl border border-[#E7E5E4] bg-white p-2 shadow-lg">
                  <img
                    src={aboutData.commitmentImage || '/images/about/about-commitment-growth.jpg'}
                    alt="Dedicated onboarding and customer support for restaurant owners"
                    loading="lazy"
                    className="w-full h-64 sm:h-72 rounded-xl object-cover"
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </PageContainer>
      </section>

      {/* 10. Final Call-to-Action Section */}
      <section className="pb-10 sm:pb-12 bg-[#FBF7F0]">
        <PageContainer>
          <motion.div
            {...fadeUp}
            className="relative overflow-hidden rounded-[24px] bg-gradient-to-br from-[#2B0C04] via-[#431407] to-[#632009] p-8 sm:p-12 text-white shadow-2xl"
          >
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
                  Ready to simplify your hotel &amp; restaurant?
                </h2>

                <p className="max-w-xl text-sm sm:text-base text-white/80 leading-relaxed">
                  Manage KOT, GST billing, QR ordering, inventory, and daily reports from one smart
                  platform.
                </p>

                {/* 2x2 Checkmark Highlights */}
                <div className="grid grid-cols-2 gap-x-3 sm:gap-x-6 gap-y-2 max-w-md pt-1">
                  {[
                    '28 Days Free Trial',
                    'No Credit Card Required',
                    'GST Ready',
                    'Free Setup Support',
                  ].map((item) => (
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
                  <div className="overflow-hidden rounded-[20px] border-[5px] border-[#5C2412] bg-[#FFFFFF] shadow-2xl flex">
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

                    <div className="flex-1 bg-[#FFFBF5] p-3.5 space-y-3">
                      <div className="flex items-center justify-between border-b border-[#E7E5E4] pb-2">
                        <span className="text-[11px] font-bold text-[#1C1917]">Hotel Dashboard</span>
                        <span className="rounded-full bg-[#FFF7ED] border border-[#FED7AA] px-2 py-0.5 text-[9px] font-semibold text-[#B45309]">
                          Main Branch
                        </span>
                      </div>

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

                  <div className="absolute right-2 sm:-right-3 -top-3 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-[#431407]/95 px-3 py-1.5 text-[11px] font-semibold text-white shadow-lg backdrop-blur-sm">
                    <QrCode className="h-3.5 w-3.5 text-[#F59E0B]" />
                    <span>QR Table Order</span>
                  </div>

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

                  <div className="absolute left-2 sm:-left-4 -bottom-3 inline-flex items-center gap-2 rounded-[10px] border border-[#A7F3D0] bg-[#ECFDF5] px-3 py-1.5 text-xs font-bold text-[#059669] shadow-xl">
                    <FileCheck2 className="h-4 w-4 text-[#10B981]" />
                    <span>GST Invoice Ready</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </PageContainer>
      </section>
    </div>
  );
}
