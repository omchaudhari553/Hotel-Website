import { motion } from 'framer-motion';

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  className = '',
}) {
  const isLeft = align === 'left';
  const alignment = isLeft ? 'text-left items-start' : 'text-center items-center mx-auto';

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className={`flex flex-col max-w-3xl ${alignment} ${className}`}
    >
      {eyebrow && (
        <div className={`inline-flex items-center gap-2.5 mb-3.5 ${isLeft ? '' : 'justify-center'}`}>
          <span aria-hidden="true" className="h-[2px] w-6 rounded-full bg-[#B45309]" />
          <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] text-[#B45309]">
            {eyebrow}
          </span>
          {!isLeft && <span aria-hidden="true" className="h-[2px] w-6 rounded-full bg-[#B45309]" />}
        </div>
      )}

      <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-tight font-display leading-[1.12] text-balance bg-gradient-to-r from-[#431407] via-[#7C2D12] to-[#D97706] bg-clip-text text-transparent">
        {title}
      </h2>

      <div
        aria-hidden="true"
        className={`mt-4 h-1 w-16 rounded-full bg-gradient-to-r from-[#7C2D12] via-[#B45309] to-[#F59E0B] ${
          isLeft ? '' : 'mx-auto'
        }`}
      />

      {description && (
        <p className="mt-3.5 max-w-xl text-sm sm:text-[15px] font-normal text-[#78716C] leading-relaxed">
          {description}
        </p>
      )}
    </motion.div>
  );
}
