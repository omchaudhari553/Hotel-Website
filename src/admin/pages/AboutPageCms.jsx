import { Component, useEffect, useRef, useState } from 'react';
import {
  Save,
  Eye,
  Monitor,
  Smartphone,
  Plus,
  Trash2,
  Upload,
  Info,
  Compass,
  HeartHandshake,
  Layers,
  Award,
  Building2,
} from 'lucide-react';
import { adminApi } from '../services/adminApi';
import { useToast } from '../components/ToastContext';
import { useSiteContent } from '../../context/SiteContentContext';
import HighlightsEditor from '../components/HighlightsEditor';
import About from '../../pages/About';

class PreviewErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, message: '' };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, message: error?.message || 'Preview error' };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="p-6 text-center text-xs text-red-700 bg-red-50 rounded-xl border border-red-200 space-y-2">
          <p className="font-bold">Could not render: {this.state.message}</p>
          <button
            type="button"
            onClick={() => this.setState({ hasError: false, message: '' })}
            className="rounded-lg bg-red-700 px-3 py-1.5 text-white font-semibold cursor-pointer"
          >
            Try Again
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

const DEFAULT_ABOUT = {
  eyebrow: 'ABOUT AAJAIKA',
  heroTitle: 'Empowering Restaurants with',
  heroTitleAccent: 'Smarter Technology.',
  heroSubtitle:
    'Aajaika is a modern restaurant management software solution designed to simplify daily business operations, improve efficiency, and help restaurant owners manage their businesses with confidence.',
  primaryCta: 'Explore Our Software',
  secondaryCta: 'Contact Us',

  whoWeAreEyebrow: 'Who We Are',
  whoWeAreTitle: 'Built to Simplify Everyday Restaurant Operations',
  whoWeAre:
    'Aajaika is built to simplify restaurant management through smart, reliable, and easy-to-use technology. We bring essential business operations together in one platform, helping restaurant owners manage billing, inventory, customers, expenses, and business reports efficiently.',
  whoWeAreImage: '/images/about/about-who-we-are.jpg',

  missionEyebrow: 'Our Mission',
  missionTitle: 'Making Restaurant Management Simpler, Smarter & More Accessible',
  mission:
    'Our mission is to make restaurant management simpler, smarter, and more accessible through technology. We aim to reduce manual work, improve operational efficiency, and empower restaurant owners with tools that make everyday business management easier.',
  missionPoints: ['Reduce Manual Paperwork', 'Speed Up Kitchen & Billing Flow', 'Simplify Daily Closing Reports'],
  missionImage: '/images/about/about-mission-visual.jpg',

  visionEyebrow: 'Our Vision',
  visionTitle: 'A Trusted Technology Partner for Food Businesses',
  vision:
    'Our vision is to become a trusted technology partner for restaurants and food businesses by delivering innovative, user-friendly, and scalable management solutions. We aspire to support businesses in their digital transformation and help them grow with confidence.',
  visionImage: '/images/about/about-vision-analytics.jpg',

  whyChooseEyebrow: 'Why Choose Aajaika?',
  whyChooseTitle: 'Designed for Speed, Accuracy & Control',
  whyChooseDesc: 'Every capability in Aajaika is focused on helping restaurant and hotel teams work faster with fewer errors.',
  whyChooseList: [
    { title: 'Smart GST Billing', desc: 'Simplify billing and manage transactions efficiently with tax-ready invoices and 80mm thermal receipts.' },
    { title: 'Inventory Management', desc: 'Track stock, monitor inventory, and manage products, suppliers, and daily kitchen purchases effectively.' },
    { title: 'Business Analytics', desc: 'Understand business performance through meaningful reports across Cash, UPI, Card, and item-wise sales.' },
    { title: 'Multi-User Access', desc: 'Manage employees with controlled role-based access for cashiers, captains, kitchen staff, and admins.' },
    { title: 'Expense Tracking', desc: 'Monitor business expenses, vendor payouts, and daily cash flow to maintain better financial visibility.' },
    { title: 'Easy Accessibility', desc: 'Manage supported business operations conveniently across Windows Desktop POS and Web App.' },
  ],

  modulesEyebrow: 'Explore Our Software Modules',
  modulesTitle: 'Everything Your Restaurant Needs in One Platform',
  modulesDesc: 'Explore the core modules inside Aajaika with real application views across billing, KOT, inventory, and reporting.',
  modulesList: [
    { title: 'GST Billing', tag: 'POS & Invoices', desc: 'Fast table and counter billing with automatic GST tax slabs, discounts, and 80mm thermal print.', image: '/images/about/mod-gst-billing.jpg' },
    { title: 'Inventory Management', tag: 'Stock & Purchase', desc: 'Monitor raw materials, purchase bills, vendor balances, and low-stock alerts in real time.', image: '/images/about/mod-inventory.jpg' },
    { title: 'Customer Management', tag: 'Tables & Guests', desc: 'Coordinate dining tables, guest profiles, order history, and faster repeat service.', image: '/images/about/mod-customer.jpg' },
    { title: 'Expense Tracking', tag: 'Payments & Ledger', desc: 'Track daily operational expenses, UPI QR settlements, and mode-wise cash reconciliation.', image: '/images/about/mod-expense.jpg' },
    { title: 'Barcode & QR Billing', tag: 'KOT & Self-Order', desc: 'Instant kitchen order tickets (KOT), contactless table QR ordering, and quick barcode scanning.', image: '/images/about/mod-barcode-qr.jpg' },
    { title: 'Business Reports', tag: 'Live Overview', desc: 'Real-time sales counters, bill request queues, and exportable daily & monthly summaries.', image: '/images/about/mod-reports.jpg' },
    { title: 'Multi-User Access', tag: 'Staff & Roles', desc: 'Assign role-based permissions for managers, cashiers, and captains with activity clarity.', image: '/images/about/about-step-support.png' },
    { title: 'Automatic Backup', tag: 'Menu & Data Safety', desc: 'Keep your menu catalogue, invoices, and operational records safely backed up and recoverable.', image: '/images/about/mod-backup.jpg' },
  ],

  valuesEyebrow: 'Our Core Values',
  valuesTitle: 'Principles That Guide Every Release',
  valuesDesc: 'Six core values behind every feature, screen, and support interaction at Aajaika.',
  valuesList: [
    { title: 'Simplicity', desc: 'Technology that is easy to understand and use for every counter and kitchen team member.' },
    { title: 'Innovation', desc: 'Continuously improving our solutions to match real-world hospitality workflows.' },
    { title: 'Reliability', desc: 'Providing dependable business management tools built for busy daily service hours.' },
    { title: 'Customer Focus', desc: 'Understanding and addressing customer needs with practical, responsive onboarding.' },
    { title: 'Efficiency', desc: 'Reducing manual work and saving valuable time across KOT, billing, and closing reports.' },
    { title: 'Growth', desc: 'Supporting businesses in their digital journey from a single outlet to multiple branches.' },
  ],

  serveEyebrow: 'Who We Serve',
  serveTitle: 'Built for Every Food Business',
  serveDesc: 'Adaptable workflows tailored for dining halls, quick-service cafes, hotel restaurants, takeaway counters, and food service businesses.',
  serveList: [
    { title: 'Restaurants', desc: 'Coordinate floor tables, instant KOT routing, QR self-ordering, and fast GST billing without bottlenecks.', image: '/images/about/about-serve-restaurants.png' },
    { title: 'Cafes', desc: 'Keep peak-hour queues moving with quick item search, modifier notes, and rapid thermal receipts.', image: '/images/about/about-serve-cafes.png' },
    { title: 'Hotels with Food & Dining Operations', desc: 'Unify dining hall service, room-linked dining bills, kitchen stock control, and daily tax reports.', image: '/images/about/about-serve-hotels.png' },
    { title: 'Takeaway Businesses', desc: 'Handle high-volume counter orders, parcel tokens, UPI QR payments, and instant bill printing.', image: '/images/about/about-serve-takeaway.jpg' },
    { title: 'Mess & Food Service Businesses', desc: 'Manage daily meal plans, bulk menu items, expense tracking, and multi-branch reporting effortlessly.', image: '/images/about/about-serve-mess.jpg' },
  ],

  commitmentEyebrow: 'Our Commitment',
  commitmentTitle: 'Committed to Your Business Growth',
  commitment:
    'We are committed to delivering practical, reliable, and user-friendly technology that helps restaurant owners manage their businesses with greater convenience and confidence. We continuously work towards improving our software, functionality, and customer experience.',
  commitmentPoints: ['Menu & Tax Setup', 'Printer & QR Readiness', 'Responsive Support'],
  commitmentImage: '/images/about/about-commitment-growth.jpg',

  customSections: [],
};

const SECTIONS = [
  { id: 'hero', label: '1. Hero & Who We Are' },
  { id: 'mission', label: '2. Mission & Vision' },
  { id: 'why', label: '3. Why Choose & Modules' },
  { id: 'values', label: '4. Values, Serve & Commitment' },
];

function ImageField({ label, value, onChange, onUpload, uploading }) {
  return (
    <div className="space-y-1.5">
      <label className="block font-bold uppercase text-[#64748B]">{label}</label>
      <div className="flex gap-2">
        <input
          value={value || ''}
          onChange={(e) => onChange(e.target.value)}
          placeholder="/images/about/..."
          className="flex-1 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-xs text-[#0F172A] focus:border-[#6366F1] focus:bg-white focus:outline-none"
        />
        <label className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-[#C7D2FE] bg-[#EEF2FF] px-3 py-2 text-xs font-semibold text-[#4338CA] hover:bg-[#E0E7FF] cursor-pointer">
          <Upload className="h-3.5 w-3.5" />
          {uploading ? 'Uploading...' : 'Upload Image'}
          <input type="file" accept="image/*" disabled={uploading} onChange={onUpload} className="hidden" />
        </label>
      </div>
      {value && (
        <div className="flex items-center justify-center overflow-hidden rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-2 h-28">
          <img src={value} alt={label} className="h-full w-auto max-w-full object-contain" />
        </div>
      )}
    </div>
  );
}

function AboutPageCmsInner() {
  const [activeSection, setActiveSection] = useState('hero');
  const [previewMode, setPreviewMode] = useState(() =>
    typeof window !== 'undefined' && window.innerWidth < 768 ? 'mobile' : 'desktop'
  );
  const [data, setData] = useState(DEFAULT_ABOUT);
  const [saving, setSaving] = useState(false);
  const [uploadingKey, setUploadingKey] = useState(null);
  const [desktopZoom, setDesktopZoom] = useState(0.42);
  const { addToast } = useToast();
  const { refresh } = useSiteContent();
  const previewContainerRef = useRef(null);

  useEffect(() => {
    const el = previewContainerRef.current;
    if (!el) return undefined;
    const updateZoom = () => {
      const avail = el.clientWidth - 28;
      if (avail > 0) {
        setDesktopZoom(Math.min(0.55, Math.max(0.28, avail / 1280)));
      }
    };
    updateZoom();
    const ro = new ResizeObserver(updateZoom);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const selectSection = (secId) => {
    setActiveSection(secId);
    const container = previewContainerRef.current;
    if (!container) return;
    const ratios = { hero: 0, mission: 0.25, why: 0.48, values: 0.78, custom: 0.92 };
    const targetTop = Math.round((container.scrollHeight - container.clientHeight) * (ratios[secId] ?? 0));
    container.scrollTo({ top: targetTop, behavior: 'smooth' });
  };

  useEffect(() => {
    adminApi
      .getPage('about')
      .then((res) => {
        let parsed = {};
        try {
          parsed = JSON.parse(res.payloadJson || '{}');
        } catch {
          parsed = {};
        }
        setData({
          ...DEFAULT_ABOUT,
          ...parsed,
          missionPoints: Array.isArray(parsed.missionPoints) && parsed.missionPoints.length > 0 ? parsed.missionPoints : DEFAULT_ABOUT.missionPoints,
          commitmentPoints: Array.isArray(parsed.commitmentPoints) && parsed.commitmentPoints.length > 0 ? parsed.commitmentPoints : DEFAULT_ABOUT.commitmentPoints,
          whyChooseList: Array.isArray(parsed.whyChooseList) && parsed.whyChooseList.length > 0 ? parsed.whyChooseList : DEFAULT_ABOUT.whyChooseList,
          modulesList: Array.isArray(parsed.modulesList) && parsed.modulesList.length > 0 ? parsed.modulesList : DEFAULT_ABOUT.modulesList,
          valuesList: Array.isArray(parsed.valuesList) && parsed.valuesList.length > 0 ? parsed.valuesList : DEFAULT_ABOUT.valuesList,
          serveList: Array.isArray(parsed.serveList) && parsed.serveList.length > 0 ? parsed.serveList : DEFAULT_ABOUT.serveList,
        });
      })
      .catch(() => {
        setData(DEFAULT_ABOUT);
      });
  }, []);

  const update = (key, val) => setData((prev) => ({ ...prev, [key]: val }));

  const uploadTo = async (key, e, listKey = null, idx = null) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingKey(key);
    try {
      const res = await adminApi.uploadImage(file);
      if (listKey !== null && idx !== null) {
        updateListItem(listKey, idx, 'image', res.url);
      } else {
        update(key, res.url);
      }
      addToast('Image uploaded');
    } catch (err) {
      addToast(err.message || 'Upload failed', 'error');
    } finally {
      setUploadingKey(null);
      e.target.value = '';
    }
  };

  const updateListItem = (listKey, idx, field, val) => {
    setData((prev) => ({
      ...prev,
      [listKey]: (prev[listKey] || []).map((item, i) => (i === idx ? { ...item, [field]: val } : item)),
    }));
  };

  const addListItem = (listKey, template) => {
    setData((prev) => ({
      ...prev,
      [listKey]: [...(prev[listKey] || []), template],
    }));
  };

  const removeListItem = (listKey, idx) => {
    setData((prev) => ({
      ...prev,
      [listKey]: (prev[listKey] || []).filter((_, i) => i !== idx),
    }));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await adminApi.upsertPage('about', {
        title: `${data.heroTitle} ${data.heroTitleAccent}`.trim(),
        subtitle: data.heroSubtitle,
        payloadJson: JSON.stringify(data),
      });
      await refresh();
      addToast('About Us page published to live website');
    } catch (err) {
      addToast(err.message || 'Failed to save About Us page', 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#C7D2FE] bg-gradient-to-r from-[#EEF2FF] to-[#F8FAFC] p-5">
        <div>
          <h2 className="text-lg font-extrabold text-[#0F172A]">About Us Page CMS &amp; Live Preview</h2>
          <p className="text-xs text-[#64748B]">
            Edit every About Us section, card, and image on the left and preview live on the right
          </p>
        </div>
        <button
          type="button"
          onClick={handleSave}
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#4338CA] to-[#6366F1] px-5 py-2.5 text-xs font-bold text-white shadow-md hover:brightness-110 disabled:opacity-60 cursor-pointer"
        >
          <Save className="h-4 w-4" />
          {saving ? 'Publishing...' : 'Save & Publish Live'}
        </button>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* LEFT: Section Editor */}
        <form
          onSubmit={handleSave}
          className="xl:col-span-6 rounded-2xl border border-[#E2E8F0] bg-white shadow-2xs overflow-hidden"
        >
          <div className="flex flex-wrap items-center justify-between gap-1.5 border-b border-[#E2E8F0] bg-[#F8FAFC] p-3">
            <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-1.5">
              {SECTIONS.map((sec) => (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => selectSection(sec.id)}
                  className={`rounded-xl px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
                    activeSection === sec.id
                      ? 'bg-[#4338CA] text-white shadow-xs'
                      : 'bg-white border border-[#E2E8F0] text-[#475569] hover:bg-[#EEF2FF]'
                  }`}
                >
                  {sec.label}
                </button>
              ))}
              {(data.customSections || []).length > 0 && (
                <button
                  type="button"
                  onClick={() => selectSection('custom')}
                  className={`rounded-xl px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
                    activeSection === 'custom'
                      ? 'bg-[#4338CA] text-white shadow-xs'
                      : 'bg-white border border-[#E2E8F0] text-[#475569] hover:bg-[#EEF2FF]'
                  }`}
                >
                  5. Custom ({(data.customSections || []).length})
                </button>
              )}
            </div>
            <button
              type="button"
              onClick={() => {
                addListItem('customSections', { id: `sec-${Date.now()}`, eyebrow: 'New Section', heading: 'Section Heading', subtitle: '' });
                setActiveSection('custom');
              }}
              className="inline-flex items-center gap-1 rounded-xl border border-[#C7D2FE] bg-[#EEF2FF] px-3 py-1.5 text-xs font-bold text-[#4338CA] hover:bg-[#E0E7FF] cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" /> Add Section
            </button>
          </div>

          <div className="p-5 space-y-5 text-xs max-h-[74vh] overflow-y-auto bg-[#FFFDF9]">
            {activeSection === 'hero' && (
              <>
                <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-2xs space-y-3.5">
                  <div className="flex items-center gap-2 border-b border-[#E2E8F0] pb-2">
                    <Info className="h-4 w-4 text-[#6366F1]" />
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#4338CA]">About Hero</span>
                  </div>
                  <div>
                    <label className="block font-bold uppercase text-[#64748B] mb-1">Eyebrow Tag</label>
                    <input value={data.eyebrow || ''} onChange={(e) => update('eyebrow', e.target.value)} className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm" />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block font-bold uppercase text-[#64748B] mb-1">Hero Heading (Part 1)</label>
                      <input value={data.heroTitle || ''} onChange={(e) => update('heroTitle', e.target.value)} className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm font-semibold" />
                    </div>
                    <div>
                      <label className="block font-bold uppercase text-[#64748B] mb-1">Highlighted Heading (Part 2)</label>
                      <input value={data.heroTitleAccent || ''} onChange={(e) => update('heroTitleAccent', e.target.value)} className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm font-semibold text-[#6366F1]" />
                    </div>
                  </div>
                  <div>
                    <label className="block font-bold uppercase text-[#64748B] mb-1">Hero Subtitle</label>
                    <textarea rows={3} value={data.heroSubtitle || ''} onChange={(e) => update('heroSubtitle', e.target.value)} className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm" />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block font-bold uppercase text-[#64748B] mb-1">Primary Button</label>
                      <input value={data.primaryCta || ''} onChange={(e) => update('primaryCta', e.target.value)} className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm" />
                    </div>
                    <div>
                      <label className="block font-bold uppercase text-[#64748B] mb-1">Secondary Button</label>
                      <input value={data.secondaryCta || ''} onChange={(e) => update('secondaryCta', e.target.value)} className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm" />
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-2xs space-y-3.5">
                  <div className="flex items-center gap-2 border-b border-[#E2E8F0] pb-2">
                    <Layers className="h-4 w-4 text-[#6366F1]" />
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#4338CA]">Who We Are</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block font-bold uppercase text-[#64748B] mb-1">Eyebrow</label>
                      <input value={data.whoWeAreEyebrow || ''} onChange={(e) => update('whoWeAreEyebrow', e.target.value)} className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm" />
                    </div>
                    <div>
                      <label className="block font-bold uppercase text-[#64748B] mb-1">Heading</label>
                      <input value={data.whoWeAreTitle || ''} onChange={(e) => update('whoWeAreTitle', e.target.value)} className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm" />
                    </div>
                  </div>
                  <div>
                    <label className="block font-bold uppercase text-[#64748B] mb-1">Description</label>
                    <textarea rows={4} value={data.whoWeAre || ''} onChange={(e) => update('whoWeAre', e.target.value)} className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm leading-relaxed" />
                  </div>
                  <ImageField
                    label="Who We Are Image"
                    value={data.whoWeAreImage}
                    onChange={(v) => update('whoWeAreImage', v)}
                    uploading={uploadingKey === 'whoWeAreImage'}
                    onUpload={(e) => uploadTo('whoWeAreImage', e)}
                  />
                </div>
              </>
            )}

            {activeSection === 'mission' && (
              <>
                <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-2xs space-y-3.5">
                  <div className="flex items-center gap-2 border-b border-[#E2E8F0] pb-2">
                    <Compass className="h-4 w-4 text-[#6366F1]" />
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#4338CA]">Our Mission</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block font-bold uppercase text-[#64748B] mb-1">Eyebrow</label>
                      <input value={data.missionEyebrow || ''} onChange={(e) => update('missionEyebrow', e.target.value)} className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm" />
                    </div>
                    <div>
                      <label className="block font-bold uppercase text-[#64748B] mb-1">Heading</label>
                      <input value={data.missionTitle || ''} onChange={(e) => update('missionTitle', e.target.value)} className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm" />
                    </div>
                  </div>
                  <div>
                    <label className="block font-bold uppercase text-[#64748B] mb-1">Mission Statement</label>
                    <textarea rows={3} value={data.mission || ''} onChange={(e) => update('mission', e.target.value)} className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm" />
                  </div>
                  <HighlightsEditor label="Mission Key Points" items={data.missionPoints || []} onChange={(next) => update('missionPoints', next)} />
                  <ImageField
                    label="Mission Image"
                    value={data.missionImage}
                    onChange={(v) => update('missionImage', v)}
                    uploading={uploadingKey === 'missionImage'}
                    onUpload={(e) => uploadTo('missionImage', e)}
                  />
                </div>

                <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-2xs space-y-3.5">
                  <p className="font-bold text-[#4338CA] uppercase tracking-wider border-b border-[#E2E8F0] pb-2">Our Vision</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block font-bold uppercase text-[#64748B] mb-1">Eyebrow</label>
                      <input value={data.visionEyebrow || ''} onChange={(e) => update('visionEyebrow', e.target.value)} className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm" />
                    </div>
                    <div>
                      <label className="block font-bold uppercase text-[#64748B] mb-1">Heading</label>
                      <input value={data.visionTitle || ''} onChange={(e) => update('visionTitle', e.target.value)} className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm" />
                    </div>
                  </div>
                  <div>
                    <label className="block font-bold uppercase text-[#64748B] mb-1">Vision Statement</label>
                    <textarea rows={3} value={data.vision || ''} onChange={(e) => update('vision', e.target.value)} className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm" />
                  </div>
                  <ImageField
                    label="Vision Image"
                    value={data.visionImage}
                    onChange={(v) => update('visionImage', v)}
                    uploading={uploadingKey === 'visionImage'}
                    onUpload={(e) => uploadTo('visionImage', e)}
                  />
                </div>
              </>
            )}

            {activeSection === 'why' && (
              <>
                {/* Why Choose Aajaika */}
                <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-2xs space-y-3">
                  <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-2">
                    <div className="flex items-center gap-2">
                      <Award className="h-4 w-4 text-[#6366F1]" />
                      <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#4338CA]">
                        Why Choose Aajaika? ({(data.whyChooseList || []).length})
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => addListItem('whyChooseList', { title: 'New Benefit', desc: '' })}
                      className="inline-flex items-center gap-1 rounded-lg border border-[#C7D2FE] bg-[#EEF2FF] px-2.5 py-1 text-[11px] font-bold text-[#4338CA] hover:bg-[#E0E7FF] cursor-pointer"
                    >
                      <Plus className="h-3.5 w-3.5" /> Add Item
                    </button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input value={data.whyChooseEyebrow || ''} onChange={(e) => update('whyChooseEyebrow', e.target.value)} placeholder="Eyebrow" className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-xs font-semibold" />
                    <input value={data.whyChooseTitle || ''} onChange={(e) => update('whyChooseTitle', e.target.value)} placeholder="Heading" className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-xs font-bold" />
                  </div>
                  <textarea rows={2} value={data.whyChooseDesc || ''} onChange={(e) => update('whyChooseDesc', e.target.value)} placeholder="Subtitle" className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-xs" />

                  <div className="space-y-2.5">
                    {(data.whyChooseList || []).map((item, idx) => (
                      <div key={idx} className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3 space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <span className="rounded-full bg-[#4338CA] px-2 py-0.5 text-[10px] font-bold text-white">
                            0{idx + 1}
                          </span>
                          <button type="button" onClick={() => removeListItem('whyChooseList', idx)} className="rounded-lg p-1 text-red-600 hover:bg-red-50 cursor-pointer">
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <input value={item.title || ''} onChange={(e) => updateListItem('whyChooseList', idx, 'title', e.target.value)} placeholder="Title" className="w-full rounded-lg border border-[#E2E8F0] bg-white px-3 py-1.5 text-xs font-bold" />
                        <textarea rows={2} value={item.desc || ''} onChange={(e) => updateListItem('whyChooseList', idx, 'desc', e.target.value)} placeholder="Description" className="w-full rounded-lg border border-[#E2E8F0] bg-white px-3 py-1.5 text-xs" />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Explore Our Software Modules */}
                <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-2xs space-y-3">
                  <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-2">
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#4338CA]">
                      Explore Our Software Modules ({(data.modulesList || []).length})
                    </span>
                    <button
                      type="button"
                      onClick={() => addListItem('modulesList', { title: 'New Module', tag: 'Module', desc: '', image: '' })}
                      className="inline-flex items-center gap-1 rounded-lg border border-[#C7D2FE] bg-[#EEF2FF] px-2.5 py-1 text-[11px] font-bold text-[#4338CA] hover:bg-[#E0E7FF] cursor-pointer"
                    >
                      <Plus className="h-3.5 w-3.5" /> Add Module
                    </button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input value={data.modulesEyebrow || ''} onChange={(e) => update('modulesEyebrow', e.target.value)} placeholder="Eyebrow" className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-xs font-semibold" />
                    <input value={data.modulesTitle || ''} onChange={(e) => update('modulesTitle', e.target.value)} placeholder="Heading" className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-xs font-bold" />
                  </div>
                  <textarea rows={2} value={data.modulesDesc || ''} onChange={(e) => update('modulesDesc', e.target.value)} placeholder="Subtitle" className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-xs" />

                  <div className="space-y-3">
                    {(data.modulesList || []).map((mod, idx) => (
                      <div key={idx} className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3 space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <span className="rounded-full bg-[#4338CA] px-2 py-0.5 text-[10px] font-bold text-white">
                            Module {idx + 1}
                          </span>
                          <div className="flex items-center gap-2">
                            <input value={mod.tag || ''} onChange={(e) => updateListItem('modulesList', idx, 'tag', e.target.value)} placeholder="Tag" className="w-32 rounded-lg border border-[#E2E8F0] bg-white px-2.5 py-1 text-xs font-semibold" />
                            <button type="button" onClick={() => removeListItem('modulesList', idx)} className="rounded-lg p-1 text-red-600 hover:bg-red-50 cursor-pointer">
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                        <input value={mod.title || ''} onChange={(e) => updateListItem('modulesList', idx, 'title', e.target.value)} placeholder="Module Title" className="w-full rounded-lg border border-[#E2E8F0] bg-white px-3 py-1.5 text-xs font-bold" />
                        <textarea rows={2} value={mod.desc || ''} onChange={(e) => updateListItem('modulesList', idx, 'desc', e.target.value)} placeholder="Description" className="w-full rounded-lg border border-[#E2E8F0] bg-white px-3 py-1.5 text-xs" />
                        <ImageField
                          label="Module Image"
                          value={mod.image}
                          onChange={(v) => updateListItem('modulesList', idx, 'image', v)}
                          uploading={uploadingKey === `mod-${idx}`}
                          onUpload={(e) => uploadTo(`mod-${idx}`, e, 'modulesList', idx)}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}

            {activeSection === 'values' && (
              <>
                {/* Our Core Values */}
                <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-2xs space-y-3">
                  <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-2">
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#4338CA]">
                      Our Core Values ({(data.valuesList || []).length})
                    </span>
                    <button
                      type="button"
                      onClick={() => addListItem('valuesList', { title: 'New Value', desc: '' })}
                      className="inline-flex items-center gap-1 rounded-lg border border-[#C7D2FE] bg-[#EEF2FF] px-2.5 py-1 text-[11px] font-bold text-[#4338CA] hover:bg-[#E0E7FF] cursor-pointer"
                    >
                      <Plus className="h-3.5 w-3.5" /> Add Value
                    </button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input value={data.valuesEyebrow || ''} onChange={(e) => update('valuesEyebrow', e.target.value)} placeholder="Eyebrow" className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-xs font-semibold" />
                    <input value={data.valuesTitle || ''} onChange={(e) => update('valuesTitle', e.target.value)} placeholder="Heading" className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-xs font-bold" />
                  </div>
                  <textarea rows={2} value={data.valuesDesc || ''} onChange={(e) => update('valuesDesc', e.target.value)} placeholder="Subtitle" className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-xs" />
                  <div className="space-y-2.5">
                    {(data.valuesList || []).map((val, idx) => (
                      <div key={idx} className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3 space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="rounded-full bg-[#4338CA] px-2 py-0.5 text-[10px] font-bold text-white">0{idx + 1}</span>
                          <button type="button" onClick={() => removeListItem('valuesList', idx)} className="rounded-lg p-1 text-red-600 hover:bg-red-50 cursor-pointer">
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <input value={val.title || ''} onChange={(e) => updateListItem('valuesList', idx, 'title', e.target.value)} placeholder="Value Title" className="w-full rounded-lg border border-[#E2E8F0] bg-white px-3 py-1.5 text-xs font-bold" />
                        <textarea rows={2} value={val.desc || ''} onChange={(e) => updateListItem('valuesList', idx, 'desc', e.target.value)} placeholder="Description" className="w-full rounded-lg border border-[#E2E8F0] bg-white px-3 py-1.5 text-xs" />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Who We Serve */}
                <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-2xs space-y-3">
                  <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-2">
                    <div className="flex items-center gap-2">
                      <Building2 className="h-4 w-4 text-[#6366F1]" />
                      <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#4338CA]">
                        Who We Serve ({(data.serveList || []).length})
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => addListItem('serveList', { title: 'New Business Type', desc: '', image: '' })}
                      className="inline-flex items-center gap-1 rounded-lg border border-[#C7D2FE] bg-[#EEF2FF] px-2.5 py-1 text-[11px] font-bold text-[#4338CA] hover:bg-[#E0E7FF] cursor-pointer"
                    >
                      <Plus className="h-3.5 w-3.5" /> Add Business
                    </button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input value={data.serveEyebrow || ''} onChange={(e) => update('serveEyebrow', e.target.value)} placeholder="Eyebrow" className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-xs font-semibold" />
                    <input value={data.serveTitle || ''} onChange={(e) => update('serveTitle', e.target.value)} placeholder="Heading" className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-xs font-bold" />
                  </div>
                  <textarea rows={2} value={data.serveDesc || ''} onChange={(e) => update('serveDesc', e.target.value)} placeholder="Subtitle" className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-xs" />
                  <div className="space-y-3">
                    {(data.serveList || []).map((biz, idx) => (
                      <div key={idx} className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3 space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="rounded-full bg-[#4338CA] px-2 py-0.5 text-[10px] font-bold text-white">Business #{idx + 1}</span>
                          <button type="button" onClick={() => removeListItem('serveList', idx)} className="rounded-lg p-1 text-red-600 hover:bg-red-50 cursor-pointer">
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <input value={biz.title || ''} onChange={(e) => updateListItem('serveList', idx, 'title', e.target.value)} placeholder="Business Title" className="w-full rounded-lg border border-[#E2E8F0] bg-white px-3 py-1.5 text-xs font-bold" />
                        <textarea rows={2} value={biz.desc || ''} onChange={(e) => updateListItem('serveList', idx, 'desc', e.target.value)} placeholder="Description" className="w-full rounded-lg border border-[#E2E8F0] bg-white px-3 py-1.5 text-xs" />
                        <ImageField
                          label="Business Image"
                          value={biz.image}
                          onChange={(v) => updateListItem('serveList', idx, 'image', v)}
                          uploading={uploadingKey === `serve-${idx}`}
                          onUpload={(e) => uploadTo(`serve-${idx}`, e, 'serveList', idx)}
                        />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Our Commitment */}
                <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-2xs space-y-3.5">
                  <div className="flex items-center gap-2 border-b border-[#E2E8F0] pb-2">
                    <HeartHandshake className="h-4 w-4 text-[#6366F1]" />
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#4338CA]">Our Commitment</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input value={data.commitmentEyebrow || ''} onChange={(e) => update('commitmentEyebrow', e.target.value)} placeholder="Eyebrow" className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-xs font-semibold" />
                    <input value={data.commitmentTitle || ''} onChange={(e) => update('commitmentTitle', e.target.value)} placeholder="Heading" className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-xs font-bold" />
                  </div>
                  <textarea rows={3} value={data.commitment || ''} onChange={(e) => update('commitment', e.target.value)} className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm" />
                  <HighlightsEditor label="Commitment Highlights" items={data.commitmentPoints || []} onChange={(next) => update('commitmentPoints', next)} />
                  <ImageField
                    label="Commitment Image"
                    value={data.commitmentImage}
                    onChange={(v) => update('commitmentImage', v)}
                    uploading={uploadingKey === 'commitmentImage'}
                    onUpload={(e) => uploadTo('commitmentImage', e)}
                  />
                </div>
              </>
            )}

            {activeSection === 'custom' && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <p className="font-bold text-[#4338CA] uppercase tracking-wider">Custom Sections</p>
                  <button
                    type="button"
                    onClick={() => addListItem('customSections', { id: `sec-${Date.now()}`, eyebrow: 'New Section', heading: 'Section Heading', subtitle: '' })}
                    className="inline-flex items-center gap-1 rounded-lg border border-[#C7D2FE] bg-[#EEF2FF] px-2.5 py-1 text-[11px] font-bold text-[#4338CA] hover:bg-[#E0E7FF] cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" /> Add Section
                  </button>
                </div>
                {(data.customSections || []).map((sec, idx) => (
                  <div key={sec.id} className="rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-2xs space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="rounded-full bg-[#4338CA] px-2.5 py-0.5 text-[10px] font-bold text-white">Section #{idx + 1}</span>
                      <button type="button" onClick={() => removeListItem('customSections', idx)} className="rounded-lg p-1 text-red-600 hover:bg-red-50 cursor-pointer">
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <input value={sec.eyebrow || ''} onChange={(e) => updateListItem('customSections', idx, 'eyebrow', e.target.value)} placeholder="Eyebrow" className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 text-xs font-semibold" />
                    <input value={sec.heading || ''} onChange={(e) => updateListItem('customSections', idx, 'heading', e.target.value)} placeholder="Heading" className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 text-sm font-bold" />
                    <textarea rows={3} value={sec.subtitle || ''} onChange={(e) => updateListItem('customSections', idx, 'subtitle', e.target.value)} placeholder="Description" className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 text-xs" />
                  </div>
                ))}
              </div>
            )}
          </div>
        </form>

        {/* RIGHT: Live Preview */}
        <div className="xl:col-span-6 xl:sticky xl:top-20 rounded-2xl border border-[#E7E5E4] bg-white shadow-sm overflow-hidden">
          <div className="flex items-center justify-between border-b border-[#E7E5E4] bg-[#FFFBF5] px-4 py-2.5">
            <div className="flex items-center gap-2 text-xs font-bold text-[#7C2D12]">
              <Eye className="h-4 w-4 text-[#B45309]" />
              <span>Live Website Preview (Before Publish)</span>
            </div>
            <div className="flex items-center gap-1 rounded-lg border border-[#E7E5E4] bg-white p-0.5">
              <button
                type="button"
                onClick={() => setPreviewMode('desktop')}
                className={`rounded-md p-1.5 cursor-pointer ${previewMode === 'desktop' ? 'bg-[#7C2D12] text-white' : 'text-[#78716C]'}`}
                title="Desktop preview"
              >
                <Monitor className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setPreviewMode('mobile')}
                className={`rounded-md p-1.5 cursor-pointer ${previewMode === 'mobile' ? 'bg-[#7C2D12] text-white' : 'text-[#78716C]'}`}
                title="Mobile preview"
              >
                <Smartphone className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div
            ref={previewContainerRef}
            className="bg-[#E0E7FF] p-3 h-[74vh] overflow-y-auto overflow-x-hidden scroll-smooth flex justify-center items-start"
          >
            {previewMode === 'desktop' ? (
              <div className="w-full overflow-hidden rounded-xl border border-[#E7E5E4] bg-[#FFFBF5] shadow-md">
                <div style={{ width: '1280px', zoom: desktopZoom }}>
                  <PreviewErrorBoundary>
                    <About previewAboutData={data} />
                  </PreviewErrorBoundary>
                </div>
              </div>
            ) : (
              <div className="w-[375px] max-w-full overflow-hidden rounded-xl border border-[#E7E5E4] bg-[#FFFBF5] shadow-md">
                <PreviewErrorBoundary>
                  <About previewAboutData={data} />
                </PreviewErrorBoundary>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AboutPageCms() {
  return (
    <PreviewErrorBoundary>
      <AboutPageCmsInner />
    </PreviewErrorBoundary>
  );
}
