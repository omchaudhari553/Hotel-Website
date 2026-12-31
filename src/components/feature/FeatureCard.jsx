import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ReceiptIndianRupee,
  Package,
  TrendingUp,
  Users,
  BarChart3,
  Building2,
  Printer,
  ShieldCheck,
  QrCode,
  UtensilsCrossed,
  CreditCard,
  LayoutDashboard,
  ChefHat,
  ArrowRight,
  Check,
} from 'lucide-react';

const iconById = {
  'table-management': QrCode,
  'kot-management': ChefHat,
  'menu-management': UtensilsCrossed,
  'billing-invoices': ReceiptIndianRupee,
  'payments-reconciliation': CreditCard,
  'hotel-overview': LayoutDashboard,
  'purchase-stock': Package,
  'staff-rooms-reports': Users,
};

const iconMap = {
  Receipt: ReceiptIndianRupee,
  Package,
  TrendingUp,
  Users,
  BarChart3,
  Building2,
  Printer,
  ShieldCheck,
};

const accentThemes = [
  {
    badgeBg: 'from-[#9A3412] via-[#C2410C] to-[#EA580C]',
    ring: 'ring-[#FDBA74]/60',
    glow: 'bg-[#F97316]/20',
    tagText: 'text-[#9A3412]',
    tagDot: 'bg-[#EA580C]',
    checkBg: 'bg-[#FFF7ED] text-[#C2410C] border-[#FED7AA]',
    watermark: 'text-[#EA580C]',
  },
  {
    badgeBg: 'from-[#7C2D12] via-[#B45309] to-[#D97706]',
    ring: 'ring-[#FCD34D]/60',
    glow: 'bg-[#F59E0B]/20',
    tagText: 'text-[#B45309]',
    tagDot: 'bg-[#F59E0B]',
    checkBg: 'bg-[#FFFBEB] text-[#B45309] border-[#FDE68A]',
    watermark: 'text-[#D97706]',
  },
  {
    badgeBg: 'from-[#065F46] via-[#059669] to-[#10B981]',
    ring: 'ring-[#6EE7B7]/60',
    glow: 'bg-[#10B981]/20',
    tagText: 'text-[#047857]',
    tagDot: 'bg-[#10B981]',
    checkBg: 'bg-[#ECFDF5] text-[#059669] border-[#A7F3D0]',
    watermark: 'text-[#10B981]',
  },
  {
    badgeBg: 'from-[#1E3A8A] via-[#2563EB] to-[#3B82F6]',
    ring: 'ring-[#93C5FD]/60',
    glow: 'bg-[#3B82F6]/20',
    tagText: 'text-[#1D4ED8]',
    tagDot: 'bg-[#2563EB]',
    checkBg: 'bg-[#EFF6FF] text-[#2563EB] border-[#BFDBFE]',
    watermark: 'text-[#3B82F6]',
  },
];

export default function FeatureCard({ feature, compact = false, index = 0 }) {
  const Icon = iconById[feature.id] || iconMap[feature.icon] || ReceiptIndianRupee;
  const moduleNumber = String(index + 1).padStart(2, '0');
  const theme = accentThemes[index % accentThemes.length];
  const highlights = Array.isArray(feature.highlights) ? feature.highlights.slice(0, 2) : [];

  return (
    <motion.div
      tabIndex={0}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.32, delay: Math.min(index * 0.04, 0.28), ease: 'easeOut' }}
      whileHover={{ y: -6 }}
      whileTap={{ y: -4 }}
      className="group relative flex h-full flex-col justify-between overflow-hidden rounded-[22px] border border-[#E7E5E4] bg-gradient-to-b from-white via-white to-[#FFFBF5]/70 shadow-[0_8px_28px_-14px_rgba(28,25,23,0.14)] transition-all duration-300 hover:border-[#F59E0B]/60 hover:shadow-[0_24px_48px_-16px_rgba(124,45,18,0.24)] active:border-[#F59E0B]/60 focus-within:border-[#F59E0B]/60 focus:outline-none"
    >
      {/* Top animated accent bar */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 z-10 h-1 origin-left scale-x-0 bg-gradient-to-r from-[#7C2D12] via-[#D97706] to-[#F59E0B] transition-transform duration-300 group-hover:scale-x-100 group-active:scale-x-100 group-focus-within:scale-x-100"
      />

      {/* Ambient corner glow */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full ${theme.glow} blur-2xl opacity-55 transition-opacity duration-300 group-hover:opacity-100`}
      />

      {/* Subtle watermark icon in lower-right */}
      <Icon
        aria-hidden="true"
        className={`pointer-events-none absolute -right-4 bottom-12 h-24 w-24 ${theme.watermark} opacity-[0.045] transition-all duration-500 group-hover:scale-110 group-hover:opacity-[0.08]`}
      />

      <div className="relative flex-1 flex flex-col">
        {/* Card Header */}
        <div className="relative flex items-start justify-between gap-3 border-b border-[#F5EFE6] bg-gradient-to-br from-[#FFFBF5] via-[#FFF7ED]/70 to-white px-5 pt-5 pb-4">
          <div className="flex items-start gap-3.5 min-w-0">
            <div
              className={`relative inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${theme.badgeBg} text-white shadow-md ring-4 ${theme.ring} transition-all duration-300 group-hover:scale-110 group-hover:-rotate-3`}
            >
              <Icon className="h-5.5 w-5.5 stroke-[2.1]" />
            </div>
            <div className="min-w-0 pt-0.5">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border border-[#E7E5E4]/90 bg-white px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${theme.tagText} shadow-2xs`}
              >
                <span className={`h-1.5 w-1.5 rounded-full ${theme.tagDot}`} />
                {feature.previewTag || `Module ${moduleNumber}`}
              </span>
              <h3 className="mt-2 text-[15px] font-extrabold leading-snug text-[#1C1917] font-display transition-colors duration-200 group-hover:text-[#7C2D12]">
                {feature.title}
              </h3>
            </div>
          </div>

          <span className="shrink-0 inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#FED7AA]/80 bg-[#FFF7ED] font-display text-[11px] font-extrabold text-[#B45309] shadow-2xs transition-all duration-300 group-hover:bg-[#7C2D12] group-hover:text-white group-hover:border-[#7C2D12]">
            {moduleNumber}
          </span>
        </div>

        {/* Card Body */}
        <div className="relative flex-1 px-5 py-4 space-y-3">
          <p className="text-xs sm:text-[13px] leading-relaxed text-[#57534E] line-clamp-3">
            {feature.shortDesc}
          </p>

          {highlights.length > 0 && (
            <ul className="space-y-1.5 pt-1 border-t border-[#F5EFE6]/80">
              {highlights.map((item) => (
                <li key={item} className="flex items-start gap-2 text-[11.5px] leading-snug text-[#44403C]">
                  <span
                    className={`mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${theme.checkBg}`}
                  >
                    <Check className="h-2.5 w-2.5 stroke-[2.6]" />
                  </span>
                  <span className="line-clamp-1">{item}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {compact && (
        <div className="relative px-5 pb-5 pt-1">
          <Link
            to={`/features#${feature.id}`}
            className="inline-flex w-full items-center justify-between rounded-xl border border-[#E7E5E4] bg-white px-4 py-2.5 text-xs font-bold text-[#7C2D12] shadow-2xs transition-all duration-200 group-hover:border-transparent group-hover:bg-gradient-to-r group-hover:from-[#7C2D12] group-hover:via-[#9A3412] group-hover:to-[#B45309] group-hover:text-white group-hover:shadow-md group-hover:shadow-[#7C2D12]/20"
          >
            <span>Explore Module</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>
      )}
    </motion.div>
  );
}
