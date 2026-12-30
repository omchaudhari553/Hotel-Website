import { useRef, useState, useLayoutEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowDown, CheckCircle2 } from 'lucide-react';
import { useSiteContent } from '../../context/SiteContentContext';

const restoStages = [
  {
    id: 'table-management',
    anchor: 'resto-stage-1',
    stageLabel: 'STAGE 1 — TABLES & QR ORDERING',
    badge: '01 / GUEST ENTERS',
    title: 'Tables & QR Ordering • Scan & Order Instantly',
    description:
      'Customers scan the tabletop QR code to browse your live digital menu with photos, variants, and real-time availability—and place orders directly to the kitchen without waiting for captains.',
    highlights: [
      'Visual floor grid showing Available, Occupied, and Billed tables',
      'Contactless QR self-ordering synced straight to the active table',
      'Seamless coordination between dining floor staff and billing desk',
    ],
    image: '/images/features/table-management.png?v=4',
    imageAlt: 'Tables and QR Ordering isometric illustration',
    imageSide: 'left',
  },
  {
    id: 'kot-management',
    anchor: 'resto-stage-2',
    stageLabel: 'STAGE 2 — KOT (KITCHEN ORDER TICKET)',
    badge: '02 / KITCHEN RECEIVES',
    title: 'Smart KOT • Zero-Delay Kitchen Dispatch',
    description:
      'Confirmed dine-in, takeaway, and QR orders route instantaneously to kitchen display screens (KDS) and 80mm thermal printers with itemised prep notes and priority tracking.',
    highlights: [
      'Instant KOT generation with special cooking instructions and modifiers',
      'Live kitchen status tracking from Pending to Preparing and Served',
      'Automatic thermal KOT printing at kitchen and bar counters',
    ],
    image: '/images/features/kot-management.png?v=4',
    imageAlt: 'Smart KOT and kitchen display isometric illustration',
    imageSide: 'right',
  },
  {
    id: 'menu-management',
    anchor: 'resto-stage-3',
    stageLabel: 'STAGE 3 — MENU ITEMS MANAGEMENT',
    badge: '03 / INVENTORY & MENU',
    title: 'Menu Management • Real-Time Availability',
    description:
      'Keep your restaurant catalogue organised by categories, pricing, and GST slabs. Toggle sold-out dishes off in one click so digital QR menus and POS counters stay 100% accurate.',
    highlights: [
      'Instant In-Stock / Out-of-Stock toggle across QR menus and POS',
      'Structured food & beverage categories with GST rate mapping',
      'Fast item search and variant selection during peak service hours',
    ],
    image: '/images/features/menu-management.png?v=4',
    imageAlt: 'Menu items management isometric illustration',
    imageSide: 'left',
  },
  {
    id: 'billing-invoices',
    anchor: 'resto-stage-4',
    stageLabel: 'STAGE 4 — BILLING & GST INVOICES',
    badge: '04 / INSTANT BILLING',
    title: 'Billing & GST • Automated Calculations',
    description:
      'Convert served KOTs into clean, itemised GST invoices in a single click—complete with automatic tax splits, custom discounts, and 80mm thermal or A4/A5 printing.',
    highlights: [
      'One-click table, takeaway, and counter POS invoice generation',
      'Automatic CGST / SGST breakdown and flexible discount controls',
      'Complete invoice history with Paid and Unpaid bill tracking',
    ],
    image: '/images/features/billing-invoices.png?v=4',
    imageAlt: 'Billing and GST invoices isometric illustration',
    imageSide: 'right',
  },
  {
    id: 'payments-reconciliation',
    anchor: 'resto-stage-5',
    stageLabel: 'STAGE 5 — PAYMENTS & UPI QR',
    badge: '05 / INSTANT PAYMENT',
    title: 'Payments & UPI QR • Table-Side Checkout',
    description:
      'Accept Cash, Card, UPI QR, and split payments effortlessly. Dynamic UPI QR codes appear right on the printed receipt or counter screen for instant, error-free settlement.',
    highlights: [
      'Dynamic UPI QR code generation for exact payable bill amounts',
      'Mode-wise daily collection tracking across Cash, UPI, and Card',
      'Unpaid bill request alerts so no table settlement is missed',
    ],
    image: '/images/features/payments-upi.png?v=4',
    imageAlt: 'Payments and UPI QR checkout isometric illustration',
    imageSide: 'left',
  },
  {
    id: 'hotel-overview',
    anchor: 'resto-stage-6',
    stageLabel: 'STAGE 6 — HOTEL OVERVIEW & DASHBOARD',
    badge: '06 / MANAGEMENT HUB',
    title: 'Hotel Overview & Live Dashboard',
    description:
      'Monitor your entire operational day from one unified command center—tracking Today’s Sales, active orders, table occupancy, pending bill requests, and exportable GST reports.',
    highlights: [
      'Live Today’s Sales, Today’s Orders, and payment mode breakdown',
      'Real-time Available vs. Occupied table count and bill queue',
      'Centralised branch reports and staff performance visibility',
    ],
    image: '/images/features/hotel-overview.png?v=4',
    imageAlt: 'Hotel overview and live dashboard isometric illustration',
    imageSide: 'right',
  },
  {
    id: 'purchase-stock',
    anchor: 'resto-stage-7',
    stageLabel: 'STAGE 7 — PURCHASE & INVENTORY',
    badge: '07 / STOCK CONTROL',
    title: 'Purchase & Inventory • Smart Stock & Supplier Tracking',
    description:
      'Record vendor purchase bills, monitor raw material stock levels, and receive low-stock alerts automatically so your kitchen never runs short during peak dining hours.',
    highlights: [
      'Supplier purchase entry with item-wise GST and invoice history',
      'Real-time ingredient & stock consumption tracking across outlets',
      'Low-stock alerts and wastage control for better kitchen margins',
    ],
    image: '/images/features/purchase-stock.png?v=4',
    imageAlt: 'Purchase and inventory stock management isometric illustration',
    imageSide: 'left',
  },
  {
    id: 'staff-rooms-reports',
    anchor: 'resto-stage-8',
    stageLabel: 'STAGE 8 — STAFF, ROOMS & ANALYTICS',
    badge: '08 / ANALYTICS & STAFF',
    title: 'Staff & Analytics • Role Control & Profit Insights',
    description:
      'Manage cashier, captain, and manager permissions with role-based access while reviewing item-wise sales, shift closures, and hotel room & dining revenue reports.',
    highlights: [
      'Role-based staff permissions for billing, discounts, and voids',
      'Shift-wise cash & UPI tally with automated day-end closing summary',
      'Exportable GST, item-wise, and branch performance analytics',
    ],
    image: '/images/features/staff-rooms-reports.png?v=4',
    imageAlt: 'Staff, rooms, and analytics isometric illustration',
    imageSide: 'right',
  },
];

function ContinuousOrangeFlow({ containerRef, nodeRefs }) {
  const [svgData, setSvgData] = useState({ width: 0, height: 0, path: '', chevrons: [] });

  useLayoutEffect(() => {
    const updatePath = () => {
      const container = containerRef.current;
      if (!container) return;

      const cRect = container.getBoundingClientRect();
      const width = cRect.width;
      const height = cRect.height;
      if (width === 0 || height === 0) return;

      const points = nodeRefs.current
        .map((el) => {
          if (!el) return null;
          const r = el.getBoundingClientRect();
          return {
            x: r.left - cRect.left + r.width / 2,
            y: r.top - cRect.top + r.height / 2,
          };
        })
        .filter(Boolean);

      if (points.length < 2) return;

      // Build one continuous smooth zig-zag path passing dead-center through every image
      let d = `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;
      const chevrons = [];

      for (let i = 1; i < points.length; i++) {
        const curr = points[i];
        const prev = points[i - 1];
        const next = points[i + 1];

        const segDx = curr.x - prev.x;
        const segDy = curr.y - prev.y;
        const angleDeg = (Math.atan2(segDy, segDx) * 180) / Math.PI;
        chevrons.push({
          x: (prev.x + curr.x) / 2,
          y: (prev.y + curr.y) / 2,
          angle: angleDeg,
        });

        if (!next) {
          d += ` L ${curr.x.toFixed(1)} ${curr.y.toFixed(1)}`;
        } else {
          const dx1 = curr.x - prev.x;
          const dy1 = curr.y - prev.y;
          const len1 = Math.hypot(dx1, dy1) || 1;
          const dx2 = next.x - curr.x;
          const dy2 = next.y - curr.y;
          const len2 = Math.hypot(dx2, dy2) || 1;

          const r = Math.min(34, len1 * 0.2, len2 * 0.2);
          const pInX = curr.x - (dx1 / len1) * r;
          const pInY = curr.y - (dy1 / len1) * r;
          const pOutX = curr.x + (dx2 / len2) * r;
          const pOutY = curr.y + (dy2 / len2) * r;

          d += ` L ${pInX.toFixed(1)} ${pInY.toFixed(1)} Q ${curr.x.toFixed(1)} ${curr.y.toFixed(1)} ${pOutX.toFixed(1)} ${pOutY.toFixed(1)}`;
        }
      }

      setSvgData({ width, height, path: d, chevrons });
    };

    updatePath();
    const ro = new ResizeObserver(updatePath);
    if (containerRef.current) ro.observe(containerRef.current);
    window.addEventListener('resize', updatePath);
    const t = setTimeout(updatePath, 350);

    return () => {
      ro.disconnect();
      window.removeEventListener('resize', updatePath);
      clearTimeout(t);
    };
  }, [containerRef, nodeRefs]);

  if (!svgData.path) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none hidden lg:block absolute inset-0 z-0 overflow-hidden select-none"
    >
      <svg
        width={svgData.width}
        height={svgData.height}
        viewBox={`0 0 ${svgData.width} ${svgData.height}`}
        className="h-full w-full"
      >
        <defs>
          <linearGradient id="resto-continuous-grad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FB923C" />
            <stop offset="50%" stopColor="#F97316" />
            <stop offset="100%" stopColor="#EA580C" />
          </linearGradient>
        </defs>

        {/* Soft wide outer orange aura */}
        <path
          d={svgData.path}
          fill="none"
          stroke="#FDBA74"
          strokeWidth="24"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.32"
        />

        {/* Translucent ribbon body */}
        <path
          d={svgData.path}
          fill="none"
          stroke="#FB923C"
          strokeWidth="12"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.4"
        />

        {/* Crisp glowing orange core */}
        <path
          d={svgData.path}
          fill="none"
          stroke="url(#resto-continuous-grad)"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Continuous travelling light pulse down the entire zig-zag */}
        <motion.path
          d={svgData.path}
          fill="none"
          stroke="#FFF7ED"
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeDasharray="40 180"
          animate={{ strokeDashoffset: [220, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
        />

        {/* Directional Midpoint Chevrons along each segment */}
        {svgData.chevrons.map((ch, i) => (
          <g key={i} transform={`translate(${ch.x.toFixed(1)}, ${ch.y.toFixed(1)}) rotate(${ch.angle.toFixed(1)})`}>
            <circle r="11" fill="#FFF7ED" stroke="#FB923C" strokeWidth="1.5" opacity="0.95" />
            <path
              d="M -3 -4 L 3 0 L -3 4"
              fill="none"
              stroke="#EA580C"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        ))}
      </svg>
    </div>
  );
}

export default function FeatureShowcase() {
  const { features: liveFeatures } = useSiteContent();
  const containerRef = useRef(null);
  const nodeRefs = useRef([]);

  const stages = restoStages.map((stage) => {
    const match = (liveFeatures || []).find((f) => f.id === stage.id);
    if (!match) return stage;
    return {
      ...stage,
      title: match.title || stage.title,
      description: match.shortDesc || stage.description,
      highlights: Array.isArray(match.highlights) && match.highlights.length > 0 ? match.highlights : stage.highlights,
      image: match.image || stage.image,
    };
  });

  const setNodeRef = (idx) => (el) => {
    nodeRefs.current[idx] = el;
  };

  const scrollToFirstStage = () => {
    const el = document.getElementById('table-management');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <div
      ref={containerRef}
      className="relative mx-auto max-w-5xl rounded-[28px] bg-gradient-to-b from-[#FFFBF5] via-[#FFF7ED]/55 to-[#FFFBF5] px-4 pt-2 pb-12 sm:px-8 sm:pt-4 sm:pb-16 space-y-10 lg:space-y-12"
    >
      {/* Single Continuous Animated Orange Ribbon passing dead-center through every image on desktop */}
      <div className="hidden lg:block pointer-events-none absolute inset-0 !mt-0">
        <ContinuousOrangeFlow containerRef={containerRef} nodeRefs={nodeRefs} />
      </div>
      {/* Top Flow Intro Row matching the reference Resto-Flow header */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45 }}
        className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10"
      >
        {/* Left Copy */}
        <div className="lg:col-span-6 space-y-4 text-left">
          <div className="space-y-0.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#9A3412]">
            <p>A DAY IN THE LIFE OF A RESTAURANT</p>
            <p>RESTO-FLOW: THE LIVE RESTAURANT ENGINE</p>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#1C1917] font-display leading-[1.12]">
            Experience Aajaika:
            <br />
            One Continuous Flow.
          </h2>

          <p className="max-w-md text-sm sm:text-base text-[#57534E] leading-relaxed">
            Scroll down to follow an order from table to kitchen, billing, and dashboard.
          </p>

          <div className="pt-1">
            <button
              type="button"
              onClick={scrollToFirstStage}
              className="inline-flex items-center gap-2 rounded-full border border-[#E7E5E4] bg-[#FFFFFF] px-4 py-2 text-[11px] font-bold uppercase tracking-wider text-[#1C1917] shadow-xs transition-all hover:border-[#F97316] hover:text-[#EA580C] cursor-pointer"
            >
              SCROLL TO PLAY LIVE DEMO
              <ArrowDown className="h-3.5 w-3.5 text-[#F97316]" />
            </button>
          </div>
        </div>

        {/* Right Restaurant Floor Isometric Illustration */}
        <div className="lg:col-span-6 flex justify-center -mt-4 lg:-mt-10">
          <motion.div
            ref={setNodeRef(0)}
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            whileHover={{ scale: 1.02 }}
            className="w-full max-w-[290px] sm:max-w-[440px]"
          >
            <img
              src="/images/features/staff-rooms-reports.png?v=4"
              alt="Aajaika restaurant floor isometric view"
              className="block w-full h-auto object-contain drop-shadow-md"
            />
          </motion.div>
        </div>
      </motion.section>

      {/* 6 Continuous Zig-Zag Stages */}
      <div className="space-y-4 lg:space-y-12">
        {stages.map((stage, stageIdx) => {
          const imageOnLeft = stage.imageSide === 'left';

          return (
            <div key={stage.id} id={stage.id} className="scroll-mt-24">
              <motion.section
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, ease: 'easeOut' }}
                className="relative z-10 grid grid-cols-1 items-center gap-3.5 rounded-2xl border border-[#E7E5E4]/90 bg-white/90 p-4 sm:p-5 shadow-xs lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none lg:grid-cols-12 lg:gap-10"
              >
                {/* Floating Transparent Isometric Illustration */}
                <div
                  className={`flex justify-center rounded-xl border border-[#FED7AA]/50 bg-[#FFF7ED]/65 py-4 px-3 lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0 ${imageOnLeft
                    ? 'lg:col-span-6 lg:order-1'
                    : 'lg:col-span-6 lg:col-start-7 lg:order-2'
                    }`}
                >
                  <motion.div
                    ref={setNodeRef(stageIdx + 1)}
                    whileHover={{ y: -6, scale: 1.02 }}
                    transition={{ type: 'spring', stiffness: 240, damping: 20 }}
                    className="w-full max-w-[220px] sm:max-w-[270px] lg:max-w-[390px]"
                  >
                    <img
                      src={stage.image}
                      alt={stage.imageAlt}
                      loading="lazy"
                      className="block w-full h-auto object-contain drop-shadow-md"
                    />
                  </motion.div>
                </div>

                {/* Stage Copy shifted clear of center flow */}
                <div
                  className={`relative z-10 space-y-1.5 sm:space-y-2.5 ${imageOnLeft
                    ? 'lg:col-span-5 lg:col-start-8 lg:order-2 lg:pl-14'
                    : 'lg:col-span-5 lg:order-1 lg:pr-14'
                    }`}
                >
                  <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#78716C]">
                    {stage.stageLabel}
                  </p>

                  <div>
                    <span className="inline-flex items-center rounded-full bg-gradient-to-r from-[#F97316] to-[#FB923C] px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white shadow-xs">
                      {stage.badge}
                    </span>
                  </div>

                  <h3 className="text-base sm:text-xl lg:text-2xl font-extrabold tracking-tight text-[#1C1917] font-display pt-0.5">
                    {stage.title}
                  </h3>

                  <p className="max-w-lg text-xs sm:text-sm text-[#57534E] leading-relaxed">
                    {stage.description}
                  </p>

                  {stage.highlights && (
                    <ul className="space-y-1.5 pt-1.5">
                      {stage.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs sm:text-sm text-[#44403C]"
                        >
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#059669] mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </motion.section>
            </div>
          );
        })}
      </div>

      {/* Bottom Resto-Flow CTA Card matching the reference image */}
      <motion.div
        ref={setNodeRef(restoStages.length + 1)}
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.4 }}
        className="relative z-10 mx-auto max-w-lg overflow-hidden rounded-[20px] border border-[#FDBA74]/70 bg-[#FFFFFF] text-center shadow-[0_20px_48px_-16px_rgba(124,45,18,0.16)]"
      >
        <div className="h-1 w-full bg-gradient-to-r from-[#7C2D12] via-[#F59E0B] to-[#EA580C]" />
        <div className="p-6 sm:p-7">
          <h3 className="text-lg sm:text-xl font-bold text-[#1C1917] font-display">
            Ready to test-drive Aajaika in your restaurant?
          </h3>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/demo"
              className="inline-flex items-center justify-center rounded-[10px] bg-gradient-to-r from-[#F97316] to-[#EA580C] px-4 py-2.5 text-xs sm:text-sm font-bold text-white shadow-sm transition-transform hover:-translate-y-0.5"
            >
              Take Interactive Sandbox Tour
            </Link>
            <Link
              to="/demo"
              className="inline-flex items-center justify-center rounded-[10px] border border-[#E7E5E4] bg-[#FFFFFF] px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#1C1917] transition-colors hover:border-[#F97316] hover:text-[#EA580C]"
            >
              Watch 2-Min Walkthrough Video
            </Link>
          </div>

          <p className="mt-3 text-[11px] font-medium text-[#78716C]">
            Free 14-day trial • No setup fee • Live 24/7 support
          </p>
        </div>
      </motion.div>
    </div>
  );
}
