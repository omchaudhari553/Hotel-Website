import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';

export default function FAQItem({ question, answer, category, defaultOpen = false, index }) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div
      className={`relative overflow-hidden rounded-[16px] border bg-[#FFFFFF] transition-all duration-200 ${
        open
          ? 'border-[#FDBA74] border-l-4 border-l-[#B45309] shadow-lg shadow-[#7C2D12]/10'
          : 'border-[#E7E5E4] shadow-2xs hover:border-[#FDBA74] hover:shadow-sm'
      }`}
    >
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer"
      >
        <div className="flex items-center gap-3.5 min-w-0">
          <span
            className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] text-xs font-extrabold transition-all ${
              open
                ? 'bg-gradient-to-br from-[#7C2D12] to-[#B45309] text-white shadow-xs'
                : 'border border-[#FED7AA] bg-[#FFF7ED] text-[#B45309]'
            }`}
          >
            {typeof index === 'number' ? (
              String(index + 1).padStart(2, '0')
            ) : (
              <HelpCircle className="h-4 w-4" />
            )}
          </span>
          <div className="min-w-0">
            {category && open && (
              <span className="mb-0.5 block text-[10px] font-bold uppercase tracking-wider text-[#B45309]">
                {category}
              </span>
            )}
            <span
              className={`block text-sm sm:text-[15px] font-bold transition-colors ${
                open ? 'text-[#7C2D12]' : 'text-[#1C1917]'
              }`}
            >
              {question}
            </span>
          </div>
        </div>

        <span
          className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-200 ${
            open
              ? 'rotate-180 bg-gradient-to-br from-[#7C2D12] to-[#B45309] text-white'
              : 'bg-[#FFF7ED] text-[#7C2D12]'
          }`}
        >
          <ChevronDown className="h-4 w-4" />
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="overflow-hidden"
          >
            <div className="border-t border-[#E7E5E4]/80 bg-[#FFFBF5]/70 px-5 py-4 pl-16">
              <p className="border-l-2 border-[#FDE68A] pl-3.5 text-sm leading-relaxed text-[#57534E]">
                {answer}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
