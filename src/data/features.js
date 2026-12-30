export const featureCategories = [
  'All',
  'Operations & Billing',
  'Inventory & Sales',
  'Reporting & Control',
];

export const features = [
  {
    id: 'hotel-overview',
    title: 'Hotel Overview & Dashboard',
    category: 'Reporting & Control',
    icon: 'BarChart3',
    shortDesc:
      'Monitor today’s sales, active orders, available vs. occupied tables, and live bill requests at a glance.',
    highlights: [
      'Real-time Today’s Sales and Today’s Orders counters',
      'Live Available and Occupied table availability overview',
      'Instant Bill Requests queue with one-click billing',
      'Daily payment breakdown across Cash, UPI, Card, and Others',
    ],
    previewTag: 'Hotel Overview',
    image: '/images/features/hotel-overview.png?v=4',
  },
  {
    id: 'kot-management',
    title: 'KOT (Kitchen Order Ticket)',
    category: 'Operations & Billing',
    icon: 'Printer',
    shortDesc:
      'Send itemised kitchen order tickets directly from tables or counters and track preparation status.',
    highlights: [
      'Instant KOT generation for dine-in, takeaway, and QR orders',
      'Kitchen status tracking from pending to served',
      'Thermal KOT printing support for kitchen counters',
      'Seamless sync with table billing and invoices',
    ],
    previewTag: 'KOT',
    image: '/images/features/kot-management.png?v=4',
  },
  {
    id: 'billing-invoices',
    title: 'Billing & GST Invoices',
    category: 'Operations & Billing',
    icon: 'Receipt',
    shortDesc:
      'Create itemised guest and table bills with automatic GST calculations, discounts, and thermal print.',
    highlights: [
      'Fast POS billing for tables, takeaway, and counter orders',
      'Automatic GST tax breakdown and discount handling',
      'Thermal receipt and A4/A5 invoice printing',
      'Complete invoice history with unpaid/paid tracking',
    ],
    previewTag: 'Billing / Invoices',
    image: '/images/features/billing-invoices.png?v=4',
  },
  {
    id: 'table-management',
    title: 'Tables & QR Ordering',
    category: 'Operations & Billing',
    icon: 'Building2',
    shortDesc:
      'Manage dining floor tables with live status indicators and contactless QR menu ordering.',
    highlights: [
      'Visual table grid showing Available, Occupied, and Billed tables',
      'Quick table selection for taking orders and generating bills',
      'Contactless QR ordering page for guest self-service',
      'Smooth coordination between floor staff and billing desk',
    ],
    previewTag: 'Tables',
    image: '/images/features/table-management.png?v=4',
  },
  {
    id: 'menu-management',
    title: 'Menu Items Management',
    category: 'Inventory & Sales',
    icon: 'TrendingUp',
    shortDesc:
      'Organise your restaurant menu catalogue with categories, pricing, GST rates, and item availability.',
    highlights: [
      'Structured food & beverage categories and item pricing',
      'Toggle item availability in real time during service',
      'Multi-language / localized menu item support',
      'Instant search across menu items during billing',
    ],
    previewTag: 'Menu Items',
    image: '/images/features/menu-management.png?v=4',
  },
  {
    id: 'payments-reconciliation',
    title: 'Payments & UPI QR',
    category: 'Inventory & Sales',
    icon: 'ShieldCheck',
    shortDesc:
      'Record Cash, UPI QR, Card, and split payments with accurate daily collection summaries.',
    highlights: [
      'Built-in UPI QR code generation for fast counter settlement',
      'Separate tracking for Cash, UPI, Card, and Other modes',
      'Unpaid bill request alerts for pending settlements',
      'Clear daily total collection summary',
    ],
    previewTag: 'Payments',
    image: '/images/features/payments-upi.png?v=4',
  },
  {
    id: 'purchase-inventory',
    title: 'Purchase & Stock Control',
    category: 'Inventory & Sales',
    icon: 'Package',
    shortDesc:
      'Track vendor purchases, raw material stock levels, and daily kitchen procurement expenses.',
    highlights: [
      'Vendor purchase entry and procurement history',
      'Stock level monitoring and inventory adjustments',
      'Track ingredient and supply costs alongside sales',
      'Maintain accurate stock availability across branches',
    ],
    previewTag: 'Purchase',
    image: '/images/features/purchase-stock.png?v=4',
  },
  {
    id: 'staff-rooms-reports',
    title: 'Staff, Guests & GST Reports',
    category: 'Reporting & Control',
    icon: 'Users',
    shortDesc:
      'Manage staff accounts, guest directory, daily operations, and exportable GST & sales reports.',
    highlights: [
      'Staff management with role-based access and multi-branch support',
      'Guest directory, corporate accounts, and visit history',
      'Detailed sales reports and GST tax summary exports',
      'Centralised settings for branch, taxes, and printer preferences',
    ],
    previewTag: 'Staff & Reports',
    image: '/images/features/staff-rooms-reports.png?v=4',
  },
];

export const demoChapters = [
  {
    id: 'dashboard',
    title: '1. Hotel Overview',
    duration: '01:15',
    summary:
      'Get an immediate overview of Today’s Sales, Today’s Orders, Available vs. Occupied Tables, and Bill Requests.',
    screenTitle: 'Aajaika Hotel Overview — Today at a Glance',
    screenshot: '/images/workspace/workspace-overview.jpg',
    metrics: [
      { label: 'Today’s Orders', value: '24' },
      { label: 'Available Tables', value: '5 / 21' },
      { label: 'Occupied Tables', value: '16 / 21' },
    ],
    rows: [
      { id: 'TBL-02', detail: 'Table 02 · Bill Request', status: 'Unpaid', amount: '₹189' },
      { id: 'TBL-22', detail: 'Table 22 · Bill Request', status: 'Unpaid', amount: '₹189' },
      { id: 'TBL-04', detail: 'Table 04 · Dine-In', status: 'Settled', amount: '₹420' },
    ],
  },
  {
    id: 'billing',
    title: '2. KOT & Billing / Invoices',
    duration: '01:40',
    summary:
      'Send KOTs to the kitchen, calculate GST automatically, generate UPI QR, and print thermal invoices.',
    screenTitle: 'Billing / Invoices — Invoice #INV-2051',
    screenshot: '/images/workspace/workspace-kot-billing.jpg',
    metrics: [
      { label: 'Subtotal', value: '₹1,820' },
      { label: 'Tax (GST)', value: '₹91' },
      { label: 'Payable', value: '₹1,911' },
    ],
    rows: [
      { id: 'KOT-01', detail: 'Paneer Tikka Platter × 2', status: 'Kitchen Sent', amount: '₹760' },
      { id: 'KOT-02', detail: 'Garlic Naan × 4', status: 'Served', amount: '₹280' },
      { id: 'KOT-03', detail: 'Dal Makhani × 2', status: 'Served', amount: '₹780' },
    ],
  },
  {
    id: 'inventory',
    title: '3. Purchase & Menu Items',
    duration: '01:25',
    summary:
      'Manage menu items, vendor purchases, and raw material stock levels from one place.',
    screenTitle: 'Purchase & Menu — Stock & Catalogue',
    metrics: [
      { label: 'Menu Items', value: '148' },
      { label: 'In Stock', value: '142' },
      { label: 'Low Stock', value: '6' },
    ],
    rows: [
      { id: 'SKU-104', detail: 'Basmati Rice (25 kg)', status: 'Healthy', amount: '18 bags' },
      { id: 'SKU-219', detail: 'Paneer Fresh Block', status: 'Low Stock', amount: '4 kg' },
      { id: 'SKU-308', detail: 'Cooking Oil (15 L)', status: 'Healthy', amount: '12 tins' },
    ],
  },
  {
    id: 'customers',
    title: '4. Tables & Guest Directory',
    duration: '01:05',
    summary:
      'Coordinate dining floor tables, QR orders, and guest directory records smoothly.',
    screenTitle: 'Tables & Guest Directory — Active Floor',
    screenshot: '/images/workspace/workspace-tables-rooms.jpg',
    metrics: [
      { label: 'Total Tables', value: '21' },
      { label: 'Occupied', value: '16' },
      { label: 'Orders Today', value: '124' },
    ],
    rows: [
      { id: 'TBL-09', detail: 'Aarav Mehta · Table 09', status: 'Occupied', amount: '₹1,450' },
      { id: 'TBL-12', detail: 'Meridian Travels · Corporate', status: 'Corporate', amount: '₹3,200' },
      { id: 'TBL-15', detail: 'Priya Kulkarni · Regular', status: 'Dine-In', amount: '₹860' },
    ],
  },
  {
    id: 'reports',
    title: '5. Payments & GST Reports',
    duration: '01:20',
    summary:
      'Reconcile Cash, UPI, and Card collections and export GST reports for accounting.',
    screenTitle: 'Payments & Reports — Daily Summary',
    screenshot: '/images/workspace/workspace-payments-reports.jpg',
    metrics: [
      { label: 'Cash', value: '₹18,400' },
      { label: 'UPI / Card', value: '₹42,150' },
      { label: 'Thermal Printer', value: 'Ready' },
    ],
    rows: [
      { id: 'RPT-DAY', detail: 'Daily Sales Summary', status: 'Generated', amount: '₹60,550' },
      { id: 'RPT-GST', detail: 'GST Tax Breakdown', status: 'Ready', amount: '₹3,027' },
      { id: 'PRT-080', detail: '80mm Thermal Receipt Test', status: 'Online', amount: 'COM3' },
    ],
  },
];
