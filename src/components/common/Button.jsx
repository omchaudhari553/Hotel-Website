import { Link } from 'react-router-dom';

const variants = {
  primary:
    'bg-gradient-to-r from-[#7C2D12] to-[#B45309] text-[#FFFFFF] shadow-md shadow-[#7C2D12]/20 hover:brightness-110 active:brightness-95 border border-transparent',
  gold:
    'bg-gradient-to-r from-[#D97706] to-[#F59E0B] text-[#FFFFFF] font-semibold shadow-md shadow-[#F59E0B]/20 hover:brightness-105 border border-transparent',
  secondary:
    'bg-[#FFFFFF] text-[#1C1917] border border-[#E7E5E4] shadow-xs hover:border-[#FED7AA] hover:bg-[#FFF7ED] hover:text-[#7C2D12]',
  ghost:
    'bg-transparent text-[#57534E] hover:text-[#7C2D12] hover:bg-[#FFF7ED] border border-transparent',
  outline:
    'bg-transparent text-[#1C1917] border border-[#E7E5E4] hover:border-[#B45309] hover:bg-[#FFF7ED] hover:text-[#7C2D12]',
};

const sizes = {
  sm: 'px-3.5 py-2 text-sm rounded-[10px]',
  md: 'px-5 py-2.5 text-sm font-medium rounded-[10px]',
  lg: 'px-6 py-3.5 text-base font-semibold rounded-[14px]',
};

export default function Button({
  children,
  to,
  href,
  variant = 'primary',
  size = 'md',
  className = '',
  ...props
}) {
  const classes = `inline-flex items-center justify-center gap-2 text-center sm:whitespace-nowrap transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0 ${variants[variant] || variants.primary} ${sizes[size] || sizes.md} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  );
}
