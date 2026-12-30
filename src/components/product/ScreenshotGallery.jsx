import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Monitor,
  CheckCircle2,
  Home,
  ReceiptIndianRupee,
  Package,
  BedDouble,
  CreditCard,
  ShoppingBag,
  Armchair,
  Utensils,
  Printer,
  QrCode,
  FileSpreadsheet,
} from 'lucide-react';
import { demoChapters } from '../../data/features';

const chapterIcons = {
  dashboard: Home,
  billing: ReceiptIndianRupee,
  inventory: Package,
  customers: BedDouble,
  reports: CreditCard,
};

const metricIconStyles = [
  { Icon: ShoppingBag, box: 'bg-[#EFF6FF] text-[#2563EB] border-[#BFDBFE]' },
  { Icon: Utensils, box: 'bg-[#ECFDF5] text-[#10B981] border-[#A7F3D0]' },
  { Icon: Armchair, box: 'bg-[#FFFBEB] text-[#D97706] border-[#FDE68A]' },
];

const tableGrid = [
  { id: 'T-01', status: 'Available', info: '4 Seats' },
  { id: 'T-02', status: 'Occupied', info: '₹189' },
  { id: 'T-03', status: 'Available', info: '2 Seats' },
  { id: 'T-04', status: 'Billed', info: '₹420' },
  { id: 'T-05', status: 'Occupied', info: '₹860' },
  { id: 'T-06', status: 'Available', info: '6 Seats' },
  { id: 'T-07', status: 'Occupied', info: '₹540' },
  { id: 'T-08', status: 'Billed', info: '₹1,240' },
];

const stockBars = [
  { name: 'Basmati Rice (25 kg)', qty: '18 bags', pct: 82, status: 'Healthy' },
  { name: 'Paneer Fresh Block', qty: '4 kg', pct: 24, status: 'Low Stock' },
  { name: 'Cooking Oil (15 L)', qty: '12 tins', pct: 68, status: 'Healthy' },
];

function WorkspaceContent({ activeId, current }) {
  if (activeId === 'dashboard') {
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-3 gap-2 sm:gap-3">
          {current.metrics.map((m, idx) => {
            const style = metricIconStyles[idx % metricIconStyles.length];
            const MetricIcon = style.Icon;
            return (
              <div
                key={m.label}
                className="rounded-[12px] border border-[#E7E5E4] bg-[#FFFFFF] p-2.5 sm:p-4 shadow-2xs"
              >
                <div
                  className={`mb-1.5 sm:mb-2.5 inline-flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-lg border ${style.box}`}
                >
                  <MetricIcon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                </div>
                <p className="text-[10px] sm:text-xs font-medium text-[#78716C] truncate">{m.label}</p>
                <p className="mt-0.5 text-sm sm:text-xl font-extrabold text-[#1C1917] font-display">
                  {m.value}
                </p>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
          <div className="md:col-span-5 rounded-[12px] border border-[#E7E5E4] bg-[#FFFFFF] p-4 shadow-2xs flex flex-col justify-between">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#78716C]">
                Sales Overview
              </p>
              <p className="mt-1 text-lg font-extrabold text-[#B45309] font-display">₹48,250</p>
            </div>
            <svg viewBox="0 0 220 70" className="mt-2 w-full h-16 overflow-visible">
              <path
                d="M0 58 C40 52, 70 38, 110 40 C150 42, 180 20, 220 10"
                fill="none"
                stroke="#D97706"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <circle cx="220" cy="10" r="3.5" fill="#7C2D12" />
            </svg>
          </div>

          <div className="md:col-span-7 rounded-[12px] border border-[#E7E5E4] bg-[#FFFFFF] p-4 shadow-2xs space-y-2">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#78716C]">
              Live Bill Requests
            </p>
            {current.rows.map((row) => (
              <div
                key={row.id}
                className="flex items-center justify-between rounded-[8px] border border-[#E7E5E4] bg-[#FFFBF5] px-3 py-2 text-xs"
              >
                <span className="font-semibold text-[#1C1917]">{row.detail}</span>
                <div className="flex items-center gap-2">
                  <span
                    className={`rounded px-2 py-0.5 text-[10px] font-semibold ${row.status === 'Settled'
                      ? 'bg-[#ECFDF5] text-[#059669]'
                      : 'bg-[#FEF3C7] text-[#B45309]'
                      }`}
                  >
                    {row.status}
                  </span>
                  <span className="font-bold text-[#1C1917]">{row.amount}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (activeId === 'billing') {
    return (
      <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
        <div className="md:col-span-6 space-y-2.5">
          <p className="text-xs font-bold uppercase tracking-wider text-[#78716C]">
            Kitchen Order Tickets (KOT)
          </p>
          {current.rows.map((row) => (
            <div
              key={row.id}
              className="flex items-center justify-between rounded-[12px] border border-[#E7E5E4] bg-[#FFFFFF] p-3.5 shadow-2xs"
            >
              <div>
                <p className="text-[11px] font-mono font-bold text-[#B45309]">{row.id}</p>
                <p className="text-xs sm:text-sm font-semibold text-[#1C1917]">{row.detail}</p>
              </div>
              <div className="text-right">
                <span
                  className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-semibold ${row.status === 'Served'
                    ? 'bg-[#ECFDF5] text-[#059669]'
                    : 'bg-[#FEF3C7] text-[#B45309]'
                    }`}
                >
                  {row.status}
                </span>
                <p className="mt-0.5 text-xs font-bold text-[#1C1917]">{row.amount}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="md:col-span-6 rounded-[12px] border border-[#E7E5E4] bg-[#FFFFFF] p-4 shadow-2xs flex flex-col justify-between space-y-3">
          <div className="flex items-center justify-between border-b border-[#E7E5E4] pb-2.5">
            <div>
              <p className="text-xs font-bold text-[#7C2D12]">TAX INVOICE · #INV-2051</p>
              <p className="text-[11px] text-[#78716C]">Table 04 · Dine-In</p>
            </div>
            <span className="inline-flex items-center gap-1 rounded-md bg-[#FFF7ED] px-2 py-1 text-[10px] font-semibold text-[#B45309]">
              <Printer className="h-3 w-3" /> 80mm Print
            </span>
          </div>
          <div className="space-y-2 text-xs">
            <div className="flex justify-between text-[#57534E]">
              <span>Subtotal</span>
              <span className="font-semibold text-[#1C1917]">₹1,820</span>
            </div>
            <div className="flex justify-between text-[#57534E]">
              <span>CGST (2.5%) + SGST (2.5%)</span>
              <span className="font-semibold text-[#1C1917]">₹91</span>
            </div>
            <div className="flex justify-between border-t border-[#E7E5E4] pt-2 text-sm font-extrabold text-[#7C2D12]">
              <span>Payable Total</span>
              <span>₹1,911</span>
            </div>
          </div>
          <div className="rounded-[8px] bg-gradient-to-r from-[#7C2D12] to-[#B45309] py-2 text-center text-xs font-semibold text-white">
            Settle &amp; Print Thermal Bill
          </div>
        </div>
      </div>
    );
  }

  if (activeId === 'inventory') {
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-3 gap-3">
          {current.metrics.map((m) => (
            <div
              key={m.label}
              className="rounded-[12px] border border-[#E7E5E4] bg-[#FFFFFF] p-3.5 text-center shadow-2xs"
            >
              <p className="text-[11px] font-medium text-[#78716C]">{m.label}</p>
              <p className="mt-1 text-lg font-extrabold text-[#1C1917] font-display">{m.value}</p>
            </div>
          ))}
        </div>

        <div className="rounded-[12px] border border-[#E7E5E4] bg-[#FFFFFF] p-4 shadow-2xs space-y-3.5">
          <p className="text-xs font-bold uppercase tracking-wider text-[#78716C]">
            Raw Material &amp; Stock Levels
          </p>
          {stockBars.map((item) => (
            <div key={item.name} className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-[#1C1917]">{item.name}</span>
                <div className="flex items-center gap-2">
                  <span className="text-[#57534E] font-medium">{item.qty}</span>
                  <span
                    className={`rounded px-2 py-0.5 text-[10px] font-semibold ${item.status === 'Low Stock'
                      ? 'bg-[#FEF2F2] text-[#EF4444]'
                      : 'bg-[#ECFDF5] text-[#059669]'
                      }`}
                  >
                    {item.status}
                  </span>
                </div>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-[#F5F5F4]">
                <div
                  style={{ width: `${item.pct}%` }}
                  className={`h-full rounded-full ${item.status === 'Low Stock' ? 'bg-[#EF4444]' : 'bg-[#F59E0B]'
                    }`}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (activeId === 'customers') {
    return (
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3 text-xs font-semibold">
            <span className="flex items-center gap-1.5 text-[#059669]">
              <span className="h-2 w-2 rounded-full bg-[#10B981]" /> Available
            </span>
            <span className="flex items-center gap-1.5 text-[#EF4444]">
              <span className="h-2 w-2 rounded-full bg-[#EF4444]" /> Occupied
            </span>
            <span className="flex items-center gap-1.5 text-[#D97706]">
              <span className="h-2 w-2 rounded-full bg-[#F59E0B]" /> Billed
            </span>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF7ED] border border-[#FED7AA] px-2.5 py-1 text-[11px] font-semibold text-[#B45309]">
            <QrCode className="h-3 w-3" /> QR Menu Active
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {tableGrid.map((t) => {
            const cls =
              t.status === 'Available'
                ? 'border-[#A7F3D0] bg-[#ECFDF5] text-[#059669]'
                : t.status === 'Occupied'
                  ? 'border-[#FECACA] bg-[#FEF2F2] text-[#EF4444]'
                  : 'border-[#FDE68A] bg-[#FFFBEB] text-[#D97706]';
            return (
              <div key={t.id} className={`rounded-[10px] border p-3 ${cls}`}>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold">{t.id}</span>
                  <span className="text-[10px] font-semibold uppercase">{t.status}</span>
                </div>
                <p className="mt-1 text-xs font-semibold">{t.info}</p>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {current.rows.slice(0, 2).map((rm) => (
            <div
              key={rm.id}
              className="flex items-center justify-between rounded-[10px] border border-[#E7E5E4] bg-[#FFFFFF] px-3 py-2 text-xs"
            >
              <span className="font-semibold text-[#1C1917]">{rm.detail}</span>
              <span className="font-bold text-[#7C2D12]">{rm.amount}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
      <div className="md:col-span-5 rounded-[12px] border border-[#E7E5E4] bg-[#FFFFFF] p-4 shadow-2xs space-y-3">
        <p className="text-xs font-bold uppercase tracking-wider text-[#78716C]">
          Payment Breakdown
        </p>
        {[
          { label: 'UPI QR', amt: '₹28,450', pct: '62%', color: 'bg-[#2563EB]' },
          { label: 'Cash Counter', amt: '₹18,400', pct: '45%', color: 'bg-[#10B981]' },
          { label: 'Card / POS', amt: '₹13,700', pct: '30%', color: 'bg-[#F59E0B]' },
        ].map((p) => (
          <div key={p.label} className="space-y-1 text-xs">
            <div className="flex justify-between">
              <span className="font-medium text-[#57534E]">{p.label}</span>
              <span className="font-bold text-[#1C1917]">{p.amt}</span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-[#F5F5F4]">
              <div style={{ width: p.pct }} className={`h-full rounded-full ${p.color}`} />
            </div>
          </div>
        ))}
      </div>

      <div className="md:col-span-7 rounded-[12px] border border-[#E7E5E4] bg-[#FFFFFF] p-4 shadow-2xs space-y-3">
        <div className="flex items-center justify-between">
          <p className="text-xs font-bold uppercase tracking-wider text-[#78716C]">
            GST &amp; Sales Reports
          </p>
          <span className="inline-flex items-center gap-1 rounded-md bg-[#FFF7ED] border border-[#FED7AA] px-2.5 py-1 text-[10px] font-semibold text-[#B45309]">
            <FileSpreadsheet className="h-3 w-3" /> PDF / Excel
          </span>
        </div>
        <div className="space-y-2">
          {current.rows.map((row) => (
            <div
              key={row.id}
              className="flex items-center justify-between rounded-[10px] border border-[#E7E5E4] bg-[#FFFBF5] px-3 py-2 text-xs"
            >
              <div>
                <p className="font-semibold text-[#1C1917]">{row.detail}</p>
                <p className="text-[10px] font-mono text-[#B45309]">{row.id}</p>
              </div>
              <div className="text-right">
                <span className="rounded bg-[#ECFDF5] px-2 py-0.5 text-[10px] font-semibold text-[#059669]">
                  {row.status}
                </span>
                <p className="mt-0.5 font-bold text-[#1C1917]">{row.amount}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function ScreenshotGallery() {
  const [activeId, setActiveId] = useState(demoChapters[0].id);
  const current = demoChapters.find((c) => c.id === activeId) || demoChapters[0];

  return (
    <div className="space-y-4">
      <div className="overflow-hidden rounded-[20px] border border-[#E7E5E4] bg-[#FFFFFF] shadow-lg">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left Vertical Feature List */}
          <div className="border-b lg:border-b-0 lg:border-r border-[#E7E5E4] bg-[#FFFFFF] p-3.5 sm:p-6 lg:col-span-4">
            <p className="mb-2.5 sm:mb-4 px-2 text-xs font-semibold uppercase tracking-wider text-[#78716C]">
              Feature List
            </p>
            <div
              role="tablist"
              aria-label="Product workspace previews"
              className="flex flex-col divide-y divide-[#E7E5E4]/70"
            >
              {demoChapters.map((chapter) => {
                const active = chapter.id === activeId;
                const Icon = chapterIcons[chapter.id] || Home;
                return (
                  <div key={chapter.id} className="py-1 first:pt-0 last:pb-0">
                    <button
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveId(chapter.id)}
                      className={`flex w-full items-center gap-2.5 sm:gap-3 rounded-[10px] px-3 py-2 sm:px-3.5 sm:py-3 text-left text-xs sm:text-sm font-semibold transition-all cursor-pointer ${active
                        ? 'bg-gradient-to-r from-[#B45309] via-[#7C2D12] to-[#431407] text-[#FFFFFF] shadow-sm'
                        : 'text-[#57534E] hover:bg-[#FFF7ED] hover:text-[#7C2D12]'
                        }`}
                    >
                      <Icon
                        className={`h-4 w-4 shrink-0 ${active ? 'text-[#FDE68A]' : 'text-[#78716C]'
                          }`}
                      />
                      <span className="truncate">{chapter.title}</span>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Preview Window */}
          <div className="bg-[#FFFFFF] p-4 sm:p-6 lg:col-span-8">
            <div
              role="tabpanel"
              aria-label={current.screenTitle}
              className="overflow-hidden rounded-[16px] border-2 border-[#431407] bg-[#FFFBF5] shadow-md"
            >
              {/* macOS-style Dark Terracotta Header */}
              <div className="flex items-center justify-between bg-[#431407] px-4 py-3 text-white">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="flex items-center gap-1.5 shrink-0">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#EF4444]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#F59E0B]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#10B981]" />
                  </div>
                  <span className="flex items-center gap-1.5 truncate text-xs font-semibold text-white">
                    <Monitor className="h-3.5 w-3.5 shrink-0 text-[#F59E0B]" />
                    <span className="truncate">{current.screenTitle}</span>
                  </span>
                </div>
                <span className="shrink-0 inline-flex items-center gap-1 rounded-full bg-[#ECFDF5] px-2.5 py-0.5 text-[11px] font-semibold text-[#059669]">
                  <CheckCircle2 className="h-3 w-3" />
                  Sample View
                </span>
              </div>

              {/* Fixed-height Workspace Body so all 5 tabs share the exact same window size */}
              <div className="p-4 sm:p-6 lg:h-[368px] flex flex-col justify-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeId}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                    className="w-full"
                  >
                    <WorkspaceContent activeId={activeId} current={current} />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Caption */}
      <p className="text-sm text-[#57534E] text-center">
        <strong className="text-[#1C1917] font-semibold">{current.title}:</strong> {current.summary}
      </p>
    </div>
  );
}
