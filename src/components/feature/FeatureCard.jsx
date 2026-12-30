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
  ArrowRight,
} from 'lucide-react';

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

export default function FeatureCard({ feature, compact = false, index = 0 }) {
  const Icon = iconMap[feature.icon] || ReceiptIndianRupee;
  const moduleNumber = String(index + 1).padStart(2, '0');

  return (
    <motion.div
      tabIndex={0}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.32, delay: Math.min(index * 0.04, 0.28), ease: 'easeOut' }}
      whileHover={{ y: -5 }}
      whileTap={{ y: -5 }}
      className="group relative flex flex-col justify-between overflow-hidden rounded-[18px] border border-[#E7E5E4] bg-[#FFFFFF] shadow-sm transition-all duration-300 hover:border-[#FDBA74] hover:shadow-xl hover:shadow-[#7C2D12]/10 active:border-[#FDBA74] active:shadow-xl active:shadow-[#7C2D12]/10 focus-within:border-[#FDBA74] focus-within:shadow-xl focus:outline-none"
    >
      {/* Top animated terracotta-amber accent bar */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 z-10 h-1 origin-left scale-x-0 bg-gradient-to-r from-[#7C2D12] via-[#B45309] to-[#F59E0B] transition-transform duration-300 group-hover:scale-x-100 group-active:scale-x-100 group-focus-within:scale-x-100"
      />

      <div>
        {/* Two-Tone Header Band */}
        <div className="relative flex items-center justify-between gap-3 border-b border-[#FED7AA]/60 bg-gradient-to-br from-[#FFF7ED] via-[#FFFBF5] to-[#FFFFFF] px-5 py-5">
          <div className="flex items-center gap-3 min-w-0">
            <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] bg-gradient-to-br from-[#7C2D12] to-[#B45309] text-white shadow-sm shadow-[#7C2D12]/20 transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3 group-active:scale-105 group-active:-rotate-3 group-focus-within:scale-105 group-focus-within:-rotate-3">
              <Icon className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-[#B45309]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#F59E0B]" />
                {feature.previewTag || `Module ${moduleNumber}`}
              </span>
              <h3 className="text-[15px] font-bold leading-snug text-[#1C1917] font-display transition-colors duration-200 group-hover:text-[#7C2D12] group-active:text-[#7C2D12] group-focus-within:text-[#7C2D12]">
                {feature.title}
              </h3>
            </div>
          </div>

          <span className="shrink-0 font-display text-xl font-extrabold text-[#FED7AA] transition-colors duration-300 group-hover:text-[#F59E0B]/50 group-active:text-[#F59E0B]/50 group-focus-within:text-[#F59E0B]/50">
            {moduleNumber}
          </span>
        </div>

        {/* Card Body */}
        <div className="px-5 py-5">
          <p className="text-xs sm:text-sm leading-relaxed text-[#57534E]">
            {feature.shortDesc}
          </p>
        </div>
      </div>

      {compact && (
        <div className="px-5 pb-5 pt-2">
          <Link
            to={`/features#${feature.id}`}
            className="inline-flex w-full items-center justify-between rounded-[10px] border border-[#E7E5E4] bg-[#FFFBF5] px-3.5 py-2.5 text-xs font-semibold text-[#7C2D12] transition-all duration-200 group-hover:border-transparent group-hover:bg-gradient-to-r group-hover:from-[#7C2D12] group-hover:to-[#B45309] group-hover:text-white group-hover:shadow-sm group-active:border-transparent group-active:bg-gradient-to-r group-active:from-[#7C2D12] group-active:to-[#B45309] group-active:text-white group-active:shadow-sm group-focus-within:border-transparent group-focus-within:bg-gradient-to-r group-focus-within:from-[#7C2D12] group-focus-within:to-[#B45309] group-focus-within:text-white group-focus-within:shadow-sm"
          >
            <span>Explore Module</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-active:translate-x-0.5 group-focus-within:translate-x-0.5" />
          </Link>
        </div>
      )}
    </motion.div>
  );
}
