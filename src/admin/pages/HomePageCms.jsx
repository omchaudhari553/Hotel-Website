import { Component, useEffect, useRef, useState } from 'react';
import { Save, Eye, Monitor, Smartphone, Plus, Trash2, LayoutTemplate, Layers, HelpCircle } from 'lucide-react';
import { adminApi } from '../services/adminApi';
import { useToast } from '../components/ToastContext';
import { useSiteContent } from '../../context/SiteContentContext';
import HighlightsEditor from '../components/HighlightsEditor';
import Home from '../../pages/Home';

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

const DEFAULT_WORKFLOW_STEPS = [
  {
    step: '01',
    tag: 'Floor & QR',
    title: 'Select Table or QR Order',
    desc: 'Pick an available dining table, start a takeaway bill, or accept direct contactless guest orders via table QR.',
    moduleName: 'Tables & QR Ordering',
  },
  {
    step: '02',
    tag: 'Kitchen Sync',
    title: 'Send KOT to Kitchen',
    desc: 'Add menu items with variants and dispatch an instant Kitchen Order Ticket to prep counters.',
    moduleName: 'KOT Module',
  },
  {
    step: '03',
    tag: 'GST Billing',
    title: 'Generate Bill & Print',
    desc: 'Convert served KOTs into an itemised GST invoice and print 80mm thermal or A4 receipts.',
    moduleName: 'Billing / Invoices',
  },
  {
    step: '04',
    tag: 'Settlement',
    title: 'Collect & Track Reports',
    desc: 'Settle via Cash, Card, or UPI QR and monitor live sales, stock, and GST reports.',
    moduleName: 'Payments & Reports',
  },
];

const DEFAULT_HOME = {
  eyebrow: 'Hotel & Restaurant Management Software',
  heroTitle: 'One Platform.',
  heroTitleAccent: 'Complete Business Control.',
  heroSubtitle:
    'Manage your hotel and restaurant operations with Aajaika. Bring your day-to-day business workflows together with tools designed to simplify management and help you stay in control.',
  primaryCta: 'Download Aajaika',
  secondaryCta: 'Explore Features',
  demoCta: 'Request a Demo',
  platformNote: 'Windows 10/11 Desktop & Modern Browsers',
  trustItems: [
    'Windows Desktop & Web Access',
    'Built for Hotels, Restaurants & Cafés',
    'Thermal & Standard Invoice Printing',
    'Guided Onboarding & Technical Support',
  ],

  capabilitiesEyebrow: 'Core Capabilities',
  capabilitiesHeading: 'Everything needed to run daily hospitality operations',
  capabilitiesSubtitle:
    'Built for front-desk teams, restaurant counters, and business owners who need clarity without complexity.',
  previewEyebrow: 'Product Preview',
  previewHeading: 'Explore the Aajaika workspace',
  previewSubtitle:
    'Switch between modules below to inspect how billing, inventory, customer records, and daily reports are structured.',

  deployEyebrow: 'Flexible Deployment',
  deployHeading: 'Choose Windows Desktop, Web App, or both',
  deploySubtitle:
    'Run Aajaika on dedicated billing counters with local printer support or access your workspace from any supported browser.',
  desktopTitle: 'Aajaika Desktop',
  desktopDesc: 'Dedicated Windows application tailored for reception desks, POS counters, and fast keyboard-driven billing.',
  webAppTitle: 'Aajaika Web App',
  webAppDesc: 'Access sales summaries, inventory status, and customer records from any browser without local installation.',
  workflowEyebrow: 'Hotel Workflow',
  workflowHeading: 'From table order to GST settlement in four steps',
  workflowSubtitle:
    'Built around the real daily flow of your hotel and restaurant—from taking an order to printing the bill and reconciling payments.',
  workflowSteps: DEFAULT_WORKFLOW_STEPS,

  faqEyebrow: 'FAQ',
  faqHeading: 'Common questions about Aajaika',
  faqSubtitle: 'Quick answers on desktop installation, web access, hardware support, and onboarding.',
  faqHelpTitle: 'Need a detailed answer?',
  faqHelpDesc: 'Browse all 12 frequently asked questions or reach out to our team for setup and printer guidance.',
  ctaHeading: 'Ready to simplify your hotel & restaurant?',
  ctaSubtitle: 'Manage KOT, GST billing, QR ordering, inventory, and daily reports from one smart platform.',
  ctaHighlights: ['28 Days Free Trial', 'No Credit Card Required', 'GST Ready', 'Free Setup Support'],
  ctaPrimary: 'Request a Demo',
  ctaSecondary: 'Download Desktop',
  ctaTertiary: 'Contact Sales',
  customSections: [],
};

const SECTIONS = [
  { id: 'hero', label: '1. Hero & Trust' },
  { id: 'capabilities', label: '2. Capabilities & Preview' },
  { id: 'deployment', label: '3. Deployment & Workflow' },
  { id: 'cta', label: '4. FAQ & Bottom CTA' },
];

function HomePageCmsInner() {
  const [activeSection, setActiveSection] = useState('hero');
  const [previewMode, setPreviewMode] = useState(() =>
    typeof window !== 'undefined' && window.innerWidth < 768 ? 'mobile' : 'desktop'
  );
  const [data, setData] = useState(DEFAULT_HOME);
  const [capabilityCards, setCapabilityCards] = useState([]);
  const [saving, setSaving] = useState(false);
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
    const ratios = { hero: 0, capabilities: 0.2, deployment: 0.52, cta: 0.8 };
    const targetTop = Math.round((container.scrollHeight - container.clientHeight) * (ratios[secId] ?? 0));
    container.scrollTo({ top: targetTop, behavior: 'smooth' });
  };

  useEffect(() => {
    adminApi
      .getPage('home')
      .then((res) => {
        let parsed = {};
        try {
          parsed = JSON.parse(res.payloadJson || '{}');
        } catch {
          parsed = {};
        }
        let title1 = parsed.heroTitle || DEFAULT_HOME.heroTitle;
        const title2 = parsed.heroTitleAccent || DEFAULT_HOME.heroTitleAccent;
        if (title2 && title1.endsWith(title2) && title1.length > title2.length) {
          title1 = title1.slice(0, title1.length - title2.length).trim();
        }
        setData({
          ...DEFAULT_HOME,
          ...parsed,
          heroTitle: title1 || DEFAULT_HOME.heroTitle,
          heroTitleAccent: title2,
          trustItems:
            Array.isArray(parsed.trustItems) && parsed.trustItems.length > 0
              ? parsed.trustItems
              : DEFAULT_HOME.trustItems,
          ctaHighlights:
            Array.isArray(parsed.ctaHighlights) && parsed.ctaHighlights.length > 0
              ? parsed.ctaHighlights
              : DEFAULT_HOME.ctaHighlights,
          workflowSteps:
            Array.isArray(parsed.workflowSteps) && parsed.workflowSteps.length > 0
              ? parsed.workflowSteps
              : DEFAULT_WORKFLOW_STEPS,
        });
      })
      .catch(() => {
        setData(DEFAULT_HOME);
      });

    adminApi
      .listFeatures()
      .then((list) => {
        setCapabilityCards((list || []).slice(0, 8));
      })
      .catch(() => {});
  }, []);

  const update = (key, val) => setData((prev) => ({ ...prev, [key]: val }));

  const updateCard = (index, field, val) => {
    setCapabilityCards((prev) =>
      prev.map((c, idx) => (idx === index ? { ...c, [field]: val } : c))
    );
  };

  const addCapabilityCard = () => {
    setCapabilityCards((prev) => [
      ...prev,
      {
        id: `new-${Date.now()}`,
        isNew: true,
        slug: `feature-${Date.now()}`,
        title: 'New Capability',
        category: 'Operations & Billing',
        icon: 'Building2',
        previewTag: 'Module',
        shortDesc: '',
        highlightsJson: '[]',
        imageUrl: '',
        stageOrder: prev.length + 1,
        active: true,
      },
    ]);
  };

  const removeCapabilityCard = async (index) => {
    const card = capabilityCards[index];
    if (!card) return;
    if (!card.isNew && card.id) {
      if (!window.confirm(`Delete "${card.title}"?`)) return;
      try {
        await adminApi.deleteFeature(card.id);
        addToast('Card deleted');
      } catch (err) {
        addToast(err.message || 'Delete failed', 'error');
        return;
      }
    }
    setCapabilityCards((prev) => prev.filter((_, idx) => idx !== index));
  };

  const updateStep = (index, field, val) => {
    setData((prev) => ({
      ...prev,
      workflowSteps: (prev.workflowSteps || DEFAULT_WORKFLOW_STEPS).map((s, idx) =>
        idx === index ? { ...s, [field]: val } : s
      ),
    }));
  };

  const addWorkflowStep = () => {
    setData((prev) => {
      const current = prev.workflowSteps || DEFAULT_WORKFLOW_STEPS;
      const num = String(current.length + 1).padStart(2, '0');
      return {
        ...prev,
        workflowSteps: [
          ...current,
          { step: num, tag: 'Step', title: 'New Step', desc: '', moduleName: 'Module' },
        ],
      };
    });
  };

  const removeWorkflowStep = (index) => {
    setData((prev) => ({
      ...prev,
      workflowSteps: (prev.workflowSteps || DEFAULT_WORKFLOW_STEPS).filter((_, idx) => idx !== index),
    }));
  };

  const addCustomSection = () => {
    const newSec = {
      id: `sec-${Date.now()}`,
      eyebrow: 'New Section',
      heading: 'Custom Section Heading',
      subtitle: 'Write your section description here...',
    };
    setData((prev) => ({
      ...prev,
      customSections: [...(prev.customSections || []), newSec],
    }));
    setActiveSection('custom');
  };

  const updateCustomSection = (index, field, val) => {
    setData((prev) => ({
      ...prev,
      customSections: (prev.customSections || []).map((s, idx) =>
        idx === index ? { ...s, [field]: val } : s
      ),
    }));
  };

  const removeCustomSection = (index) => {
    setData((prev) => ({
      ...prev,
      customSections: (prev.customSections || []).filter((_, idx) => idx !== index),
    }));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await adminApi.upsertPage('home', {
        title: `${data.heroTitle} ${data.heroTitleAccent}`.trim(),
        subtitle: data.heroSubtitle,
        payloadJson: JSON.stringify(data),
      });

      if (capabilityCards.length > 0) {
        await Promise.all(
          capabilityCards.map((c, idx) => {
            if (c.isNew) {
              const autoSlug = (c.title || `feature-${idx + 1}`)
                .toLowerCase()
                .replace(/[^a-z0-9]+/g, '-')
                .replace(/(^-|-$)/g, '');
              return adminApi.createFeature({
                slug: `${autoSlug}-${Date.now().toString().slice(-4)}`,
                title: c.title || 'New Capability',
                category: c.category || 'Operations & Billing',
                icon: c.icon || 'Building2',
                shortDesc: c.shortDesc || '',
                highlightsJson: c.highlightsJson || '[]',
                previewTag: c.previewTag || 'Module',
                imageUrl: c.imageUrl || '',
                stageOrder: c.stageOrder || idx + 1,
                active: true,
              });
            }
            return adminApi.updateFeature(c.id, {
              title: c.title,
              previewTag: c.previewTag,
              shortDesc: c.shortDesc,
              imageUrl: c.imageUrl,
              stageOrder: c.stageOrder,
              active: c.active,
            });
          })
        );
      }

      const freshFeatures = await adminApi.listFeatures();
      setCapabilityCards(freshFeatures || []);
      await refresh();
      addToast('Home page & all sections published to live website');
    } catch (err) {
      addToast(err.message || 'Failed to save Home page', 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#C7D2FE] bg-gradient-to-r from-[#EEF2FF] to-[#F8FAFC] p-5">
        <div>
          <h2 className="text-lg font-extrabold text-[#0F172A]">Home Page CMS &amp; Live Preview</h2>
          <p className="text-xs text-[#64748B]">
            Edit every Home Page section &amp; card on the left and see the Live Preview before publishing on the right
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

      {/* Split Screen */}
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
                  onClick={() => selectSection('cta')}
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
              onClick={addCustomSection}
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
                    <LayoutTemplate className="h-4 w-4 text-[#6366F1]" />
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#4338CA]">
                      Hero Headline &amp; Copy
                    </span>
                  </div>
                  <div>
                    <label className="block font-bold uppercase text-[#64748B] mb-1">Eyebrow Tag</label>
                    <input value={data.eyebrow} onChange={(e) => update('eyebrow', e.target.value)} className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2 text-sm text-[#0F172A] focus:border-[#6366F1] focus:bg-white focus:outline-none" />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block font-bold uppercase text-[#64748B] mb-1">Hero Heading (Part 1)</label>
                      <input value={data.heroTitle} onChange={(e) => update('heroTitle', e.target.value)} className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2 text-sm font-semibold text-[#0F172A] focus:border-[#6366F1] focus:bg-white focus:outline-none" />
                    </div>
                    <div>
                      <label className="block font-bold uppercase text-[#64748B] mb-1">Highlighted Heading (Part 2)</label>
                      <input value={data.heroTitleAccent} onChange={(e) => update('heroTitleAccent', e.target.value)} className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2 text-sm font-semibold text-[#6366F1] focus:border-[#6366F1] focus:bg-white focus:outline-none" />
                    </div>
                  </div>
                  <div>
                    <label className="block font-bold uppercase text-[#64748B] mb-1">Hero Subtitle</label>
                    <textarea rows={3} value={data.heroSubtitle} onChange={(e) => update('heroSubtitle', e.target.value)} className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2 text-sm text-[#0F172A] focus:border-[#6366F1] focus:bg-white focus:outline-none" />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="block font-bold uppercase text-[#64748B] mb-1">Primary Button</label>
                      <input value={data.primaryCta} onChange={(e) => update('primaryCta', e.target.value)} className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm text-[#0F172A] focus:border-[#6366F1] focus:bg-white focus:outline-none" />
                    </div>
                    <div>
                      <label className="block font-bold uppercase text-[#64748B] mb-1">Secondary Button</label>
                      <input value={data.secondaryCta} onChange={(e) => update('secondaryCta', e.target.value)} className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm text-[#0F172A] focus:border-[#6366F1] focus:bg-white focus:outline-none" />
                    </div>
                    <div>
                      <label className="block font-bold uppercase text-[#64748B] mb-1">Demo Link</label>
                      <input value={data.demoCta} onChange={(e) => update('demoCta', e.target.value)} className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm text-[#0F172A] focus:border-[#6366F1] focus:bg-white focus:outline-none" />
                    </div>
                  </div>
                  <div>
                    <label className="block font-bold uppercase text-[#64748B] mb-1">Platform Availability Note</label>
                    <input value={data.platformNote} onChange={(e) => update('platformNote', e.target.value)} className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2 text-sm text-[#0F172A] focus:border-[#6366F1] focus:bg-white focus:outline-none" />
                  </div>
                </div>

                <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-2xs">
                  <HighlightsEditor
                    label="Trust Bar Highlights"
                    items={data.trustItems || []}
                    onChange={(next) => update('trustItems', next)}
                    placeholder="e.g. Windows Desktop & Web Access"
                  />
                </div>
              </>
            )}

            {activeSection === 'capabilities' && (
              <>
                <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-2xs space-y-3">
                  <div className="flex items-center gap-2 border-b border-[#E2E8F0] pb-2">
                    <Layers className="h-4 w-4 text-[#6366F1]" />
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#4338CA]">
                      Core Capabilities Heading
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block font-bold uppercase text-[#64748B] mb-1">Eyebrow</label>
                      <input value={data.capabilitiesEyebrow} onChange={(e) => update('capabilitiesEyebrow', e.target.value)} className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm text-[#0F172A] focus:border-[#6366F1] focus:bg-white focus:outline-none" />
                    </div>
                    <div>
                      <label className="block font-bold uppercase text-[#64748B] mb-1">Heading</label>
                      <input value={data.capabilitiesHeading} onChange={(e) => update('capabilitiesHeading', e.target.value)} className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm text-[#0F172A] focus:border-[#6366F1] focus:bg-white focus:outline-none" />
                    </div>
                  </div>
                  <div>
                    <label className="block font-bold uppercase text-[#64748B] mb-1">Subtitle</label>
                    <textarea rows={2} value={data.capabilitiesSubtitle} onChange={(e) => update('capabilitiesSubtitle', e.target.value)} className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm text-[#0F172A] focus:border-[#6366F1] focus:bg-white focus:outline-none" />
                  </div>
                </div>

                <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-2xs space-y-3">
                  <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-2">
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#4338CA]">
                      Core Capabilities Cards ({capabilityCards.length})
                    </span>
                    <button
                      type="button"
                      onClick={addCapabilityCard}
                      className="inline-flex items-center gap-1 rounded-lg border border-[#C7D2FE] bg-[#EEF2FF] px-2.5 py-1 text-[11px] font-bold text-[#4338CA] hover:bg-[#E0E7FF] cursor-pointer"
                    >
                      <Plus className="h-3.5 w-3.5" /> Add Card
                    </button>
                  </div>

                  <div className="space-y-3">
                    {capabilityCards.map((card, idx) => (
                      <div key={card.id} className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3.5 space-y-2.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="rounded-full bg-[#4338CA] px-2.5 py-0.5 text-[10px] font-extrabold text-white">
                            Card {String(idx + 1).padStart(2, '0')}
                          </span>
                          <div className="flex items-center gap-2">
                            <input
                              value={card.previewTag || ''}
                              onChange={(e) => updateCard(idx, 'previewTag', e.target.value)}
                              placeholder="Tag (e.g. Tables)"
                              className="w-36 rounded-lg border border-[#E2E8F0] bg-white px-2.5 py-1 text-xs font-semibold text-[#0F172A] focus:border-[#6366F1] focus:outline-none"
                            />
                            <button
                              type="button"
                              onClick={() => removeCapabilityCard(idx)}
                              title="Delete card"
                              className="rounded-lg p-1 text-red-600 hover:bg-red-50 cursor-pointer"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>

                        <input
                          value={card.title || ''}
                          onChange={(e) => updateCard(idx, 'title', e.target.value)}
                          placeholder="Card Title"
                          className="w-full rounded-lg border border-[#E2E8F0] bg-white px-3 py-1.5 text-xs font-bold text-[#0F172A] focus:border-[#6366F1] focus:outline-none"
                        />

                        <textarea
                          rows={4}
                          value={card.shortDesc || ''}
                          onChange={(e) => updateCard(idx, 'shortDesc', e.target.value)}
                          placeholder="Card Description"
                          className="w-full rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 text-xs leading-relaxed text-[#475569] focus:border-[#6366F1] focus:outline-none"
                        />
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-2xs space-y-3">
                  <p className="font-bold text-[#4338CA] uppercase tracking-wider border-b border-[#E2E8F0] pb-2">
                    Product Preview Section
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block font-bold uppercase text-[#64748B] mb-1">Eyebrow</label>
                      <input value={data.previewEyebrow} onChange={(e) => update('previewEyebrow', e.target.value)} className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm text-[#0F172A] focus:border-[#6366F1] focus:bg-white focus:outline-none" />
                    </div>
                    <div>
                      <label className="block font-bold uppercase text-[#64748B] mb-1">Heading</label>
                      <input value={data.previewHeading} onChange={(e) => update('previewHeading', e.target.value)} className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm text-[#0F172A] focus:border-[#6366F1] focus:bg-white focus:outline-none" />
                    </div>
                  </div>
                  <div>
                    <label className="block font-bold uppercase text-[#64748B] mb-1">Subtitle</label>
                    <textarea rows={2} value={data.previewSubtitle} onChange={(e) => update('previewSubtitle', e.target.value)} className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm text-[#0F172A] focus:border-[#6366F1] focus:bg-white focus:outline-none" />
                  </div>
                </div>
              </>
            )}

            {activeSection === 'deployment' && (
              <>
                <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-2xs space-y-3">
                  <div className="flex items-center gap-2 border-b border-[#E2E8F0] pb-2">
                    <Monitor className="h-4 w-4 text-[#6366F1]" />
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#4338CA]">
                      Flexible Deployment Section
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block font-bold uppercase text-[#64748B] mb-1">Eyebrow</label>
                      <input value={data.deployEyebrow || ''} onChange={(e) => update('deployEyebrow', e.target.value)} className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm text-[#0F172A] focus:border-[#6366F1] focus:bg-white focus:outline-none" />
                    </div>
                    <div>
                      <label className="block font-bold uppercase text-[#64748B] mb-1">Heading</label>
                      <input value={data.deployHeading || ''} onChange={(e) => update('deployHeading', e.target.value)} className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm text-[#0F172A] focus:border-[#6366F1] focus:bg-white focus:outline-none" />
                    </div>
                  </div>
                  <div>
                    <label className="block font-bold uppercase text-[#64748B] mb-1">Subtitle</label>
                    <textarea rows={2} value={data.deploySubtitle || ''} onChange={(e) => update('deploySubtitle', e.target.value)} className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm text-[#0F172A] focus:border-[#6366F1] focus:bg-white focus:outline-none" />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3 space-y-2">
                      <label className="block font-bold uppercase text-[#64748B]">Desktop Card</label>
                      <input value={data.desktopTitle || ''} onChange={(e) => update('desktopTitle', e.target.value)} className="w-full rounded-lg border border-[#E2E8F0] bg-white px-2.5 py-1.5 text-xs font-bold text-[#0F172A]" />
                      <textarea rows={2} value={data.desktopDesc || ''} onChange={(e) => update('desktopDesc', e.target.value)} className="w-full rounded-lg border border-[#E2E8F0] bg-white px-2.5 py-1.5 text-xs text-[#475569]" />
                    </div>
                    <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3 space-y-2">
                      <label className="block font-bold uppercase text-[#64748B]">Web App Card</label>
                      <input value={data.webAppTitle || ''} onChange={(e) => update('webAppTitle', e.target.value)} className="w-full rounded-lg border border-[#E2E8F0] bg-white px-2.5 py-1.5 text-xs font-bold text-[#0F172A]" />
                      <textarea rows={2} value={data.webAppDesc || ''} onChange={(e) => update('webAppDesc', e.target.value)} className="w-full rounded-lg border border-[#E2E8F0] bg-white px-2.5 py-1.5 text-xs text-[#475569]" />
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-2xs space-y-3">
                  <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-2">
                    <div className="flex items-center gap-2">
                      <Layers className="h-4 w-4 text-[#6366F1]" />
                      <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#4338CA]">
                        Hotel Workflow Section
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={addWorkflowStep}
                      className="inline-flex items-center gap-1 rounded-lg border border-[#C7D2FE] bg-[#EEF2FF] px-2.5 py-1 text-[11px] font-bold text-[#4338CA] hover:bg-[#E0E7FF] cursor-pointer"
                    >
                      <Plus className="h-3.5 w-3.5" /> Add Step
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block font-bold uppercase text-[#64748B] mb-1">Eyebrow</label>
                      <input value={data.workflowEyebrow || ''} onChange={(e) => update('workflowEyebrow', e.target.value)} className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm text-[#0F172A] focus:border-[#6366F1] focus:bg-white focus:outline-none" />
                    </div>
                    <div>
                      <label className="block font-bold uppercase text-[#64748B] mb-1">Heading</label>
                      <input value={data.workflowHeading || ''} onChange={(e) => update('workflowHeading', e.target.value)} className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm text-[#0F172A] focus:border-[#6366F1] focus:bg-white focus:outline-none" />
                    </div>
                  </div>
                  <div>
                    <label className="block font-bold uppercase text-[#64748B] mb-1">Subtitle</label>
                    <textarea rows={2} value={data.workflowSubtitle || ''} onChange={(e) => update('workflowSubtitle', e.target.value)} className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm text-[#0F172A] focus:border-[#6366F1] focus:bg-white focus:outline-none" />
                  </div>

                  <div className="space-y-2.5 pt-1">
                    {(Array.isArray(data.workflowSteps) ? data.workflowSteps : DEFAULT_WORKFLOW_STEPS).map((step, idx) => (
                      <div key={idx} className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3 space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <span className="rounded-full bg-[#4338CA] px-2 py-0.5 text-[10px] font-bold text-white">
                            Step {String(idx + 1).padStart(2, '0')}
                          </span>
                          <button
                            type="button"
                            onClick={() => removeWorkflowStep(idx)}
                            className="rounded-lg p-1 text-red-600 hover:bg-red-50 cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          <input
                            value={step?.tag || ''}
                            onChange={(e) => updateStep(idx, 'tag', e.target.value)}
                            placeholder="Tag"
                            className="rounded-lg border border-[#E2E8F0] bg-white px-2.5 py-1.5 text-xs font-semibold text-[#6366F1]"
                          />
                          <input
                            value={step?.title || ''}
                            onChange={(e) => updateStep(idx, 'title', e.target.value)}
                            placeholder="Step Title"
                            className="rounded-lg border border-[#E2E8F0] bg-white px-2.5 py-1.5 text-xs font-bold text-[#0F172A]"
                          />
                        </div>
                        <textarea
                          rows={3}
                          value={step?.desc || ''}
                          onChange={(e) => updateStep(idx, 'desc', e.target.value)}
                          className="w-full rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 text-xs leading-relaxed text-[#475569] focus:border-[#6366F1] focus:outline-none"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}

            {activeSection === 'cta' && (
              <>
                <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-2xs space-y-3">
                  <div className="flex items-center gap-2 border-b border-[#E2E8F0] pb-2">
                    <HelpCircle className="h-4 w-4 text-[#6366F1]" />
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#4338CA]">
                      FAQ Section
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block font-bold uppercase text-[#64748B] mb-1">FAQ Eyebrow</label>
                      <input value={data.faqEyebrow} onChange={(e) => update('faqEyebrow', e.target.value)} className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm text-[#0F172A] focus:border-[#6366F1] focus:bg-white focus:outline-none" />
                    </div>
                    <div>
                      <label className="block font-bold uppercase text-[#64748B] mb-1">FAQ Heading</label>
                      <input value={data.faqHeading} onChange={(e) => update('faqHeading', e.target.value)} className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm text-[#0F172A] focus:border-[#6366F1] focus:bg-white focus:outline-none" />
                    </div>
                  </div>
                  <div>
                    <label className="block font-bold uppercase text-[#64748B] mb-1">FAQ Subtitle</label>
                    <input value={data.faqSubtitle} onChange={(e) => update('faqSubtitle', e.target.value)} className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm text-[#0F172A] focus:border-[#6366F1] focus:bg-white focus:outline-none" />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block font-bold uppercase text-[#64748B] mb-1">Help Card Title</label>
                      <input value={data.faqHelpTitle} onChange={(e) => update('faqHelpTitle', e.target.value)} className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm text-[#0F172A] focus:border-[#6366F1] focus:bg-white focus:outline-none" />
                    </div>
                    <div>
                      <label className="block font-bold uppercase text-[#64748B] mb-1">Help Card Description</label>
                      <input value={data.faqHelpDesc} onChange={(e) => update('faqHelpDesc', e.target.value)} className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm text-[#0F172A] focus:border-[#6366F1] focus:bg-white focus:outline-none" />
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-2xs space-y-3.5">
                  <p className="font-bold text-[#4338CA] uppercase tracking-wider border-b border-[#E2E8F0] pb-2">
                    Bottom CTA Banner
                  </p>
                  <div>
                    <label className="block font-bold uppercase text-[#64748B] mb-1">CTA Heading</label>
                    <input value={data.ctaHeading} onChange={(e) => update('ctaHeading', e.target.value)} className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm text-[#0F172A] focus:border-[#6366F1] focus:bg-white focus:outline-none" />
                  </div>
                  <div>
                    <label className="block font-bold uppercase text-[#64748B] mb-1">CTA Subtitle</label>
                    <textarea rows={2} value={data.ctaSubtitle} onChange={(e) => update('ctaSubtitle', e.target.value)} className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm text-[#0F172A] focus:border-[#6366F1] focus:bg-white focus:outline-none" />
                  </div>
                  <HighlightsEditor
                    label="Trial & Support Highlights"
                    items={data.ctaHighlights || []}
                    onChange={(next) => update('ctaHighlights', next)}
                    placeholder="e.g. 28 Days Free Trial"
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="block font-bold uppercase text-[#64748B] mb-1">Button 1</label>
                      <input value={data.ctaPrimary} onChange={(e) => update('ctaPrimary', e.target.value)} className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm text-[#0F172A]" />
                    </div>
                    <div>
                      <label className="block font-bold uppercase text-[#64748B] mb-1">Button 2</label>
                      <input value={data.ctaSecondary} onChange={(e) => update('ctaSecondary', e.target.value)} className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm text-[#0F172A]" />
                    </div>
                    <div>
                      <label className="block font-bold uppercase text-[#64748B] mb-1">Button 3</label>
                      <input value={data.ctaTertiary} onChange={(e) => update('ctaTertiary', e.target.value)} className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm text-[#0F172A]" />
                    </div>
                  </div>
                </div>
              </>
            )}

            {activeSection === 'custom' && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <p className="font-bold text-[#4338CA] uppercase tracking-wider">Custom Home Sections</p>
                  <button
                    type="button"
                    onClick={addCustomSection}
                    className="inline-flex items-center gap-1 rounded-lg border border-[#C7D2FE] bg-[#EEF2FF] px-2.5 py-1 text-[11px] font-bold text-[#4338CA] hover:bg-[#E0E7FF] cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" /> Add Section
                  </button>
                </div>
                {(data.customSections || []).map((sec, idx) => (
                  <div key={sec.id} className="rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-2xs space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="rounded-full bg-[#4338CA] px-2.5 py-0.5 text-[10px] font-bold text-white">
                        Section #{idx + 1}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeCustomSection(idx)}
                        className="rounded-lg p-1 text-red-600 hover:bg-red-50 cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <input
                      value={sec.eyebrow}
                      onChange={(e) => updateCustomSection(idx, 'eyebrow', e.target.value)}
                      placeholder="Eyebrow"
                      className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 text-xs font-semibold"
                    />
                    <input
                      value={sec.heading}
                      onChange={(e) => updateCustomSection(idx, 'heading', e.target.value)}
                      placeholder="Section Heading"
                      className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 text-sm font-bold"
                    />
                    <textarea
                      rows={2}
                      value={sec.subtitle}
                      onChange={(e) => updateCustomSection(idx, 'subtitle', e.target.value)}
                      placeholder="Section Description"
                      className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 text-xs"
                    />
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
                    <Home previewHomeData={data} previewFeatures={capabilityCards} />
                  </PreviewErrorBoundary>
                </div>
              </div>
            ) : (
              <div className="w-[375px] max-w-full overflow-hidden rounded-xl border border-[#E7E5E4] bg-[#FFFBF5] shadow-md">
                <PreviewErrorBoundary>
                  <Home previewHomeData={data} previewFeatures={capabilityCards} />
                </PreviewErrorBoundary>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function HomePageCms() {
  return (
    <PreviewErrorBoundary>
      <HomePageCmsInner />
    </PreviewErrorBoundary>
  );
}
