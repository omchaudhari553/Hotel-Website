import { Component, useEffect, useRef, useState } from 'react';
import { Save, Eye, Monitor, Smartphone, Upload, Headphones, Phone, MessageSquare } from 'lucide-react';
import { adminApi } from '../services/adminApi';
import { useToast } from '../components/ToastContext';
import { useSiteContent } from '../../context/SiteContentContext';
import Contact from '../../pages/Contact';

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

const DEFAULT_CONTACT = {
  eyebrow: 'HOTEL SOFTWARE SUITE • GET IN TOUCH',
  heroTitle: "Let's Build Your Property's",
  heroTitleAccent: 'Future',
  heroSubtitle:
    "Connect with our team to schedule a live Aajaika demo, request hotel pricing, or discuss your property's counter setup.",
  leftImage: '/images/about/about-serve-hotels.png',
  rightImage: '/images/about-story.png',

  deskTitle: 'Direct Concierge Desk',
  phone: '+91 86258 19177',
  workingHours: 'Monday – Saturday, 10:00 AM – 7:00 PM',
  salesEmail: 'sales@aajaika.com',
  infoEmail: 'info@aajaika.com',
  address: 'S.no.19/1+8b Hingne Home Colony, near Koliwada Hotel, Karvenagar, Pune, Maharashtra 411052',
  mapQuery: 'Ajalkar Infotech India Private Limited, Hingane Home Colony, Karvenagar, Pune, Maharashtra 411052',
  responseExpectation: 'Typically within 1 business day',

  formTitle: 'Custom Demo & Enquiry Builder',
  formSubtitle: 'Share your hotel details below for a guided walkthrough or tailored quote.',
  formBadge: 'Hotel Property',
};

const SECTIONS = [
  { id: 'hero', label: '1. Hero & Illustrations' },
  { id: 'desk', label: '2. Concierge Desk & Location' },
  { id: 'form', label: '3. Enquiry Builder Header' },
];

function ImageField({ label, value, onChange, onUpload, uploading }) {
  return (
    <div className="space-y-1.5">
      <label className="block font-bold uppercase text-[#64748B]">{label}</label>
      <div className="flex gap-2">
        <input
          value={value || ''}
          onChange={(e) => onChange(e.target.value)}
          className="flex-1 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-xs text-[#0F172A] focus:border-[#6366F1] focus:bg-white focus:outline-none"
        />
        <label className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-[#C7D2FE] bg-[#EEF2FF] px-3 py-2 text-xs font-semibold text-[#4338CA] hover:bg-[#E0E7FF] cursor-pointer">
          <Upload className="h-3.5 w-3.5" />
          {uploading ? 'Uploading...' : 'Upload Image'}
          <input type="file" accept="image/*" disabled={uploading} onChange={onUpload} className="hidden" />
        </label>
      </div>
      {value && (
        <div className="flex items-center justify-center overflow-hidden rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-2 h-24">
          <img src={value} alt={label} className="h-full w-auto max-w-full object-contain" />
        </div>
      )}
    </div>
  );
}

function ContactPageCmsInner() {
  const [activeSection, setActiveSection] = useState('hero');
  const [previewMode, setPreviewMode] = useState(() =>
    typeof window !== 'undefined' && window.innerWidth < 768 ? 'mobile' : 'desktop'
  );
  const [data, setData] = useState(DEFAULT_CONTACT);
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
    const ratios = { hero: 0, desk: 0.45, form: 0.45 };
    const targetTop = Math.round((container.scrollHeight - container.clientHeight) * (ratios[secId] ?? 0));
    container.scrollTo({ top: targetTop, behavior: 'smooth' });
  };

  useEffect(() => {
    adminApi
      .getPage('contact-info')
      .then((res) => {
        let parsed = {};
        try {
          parsed = JSON.parse(res.payloadJson || '{}');
        } catch {
          parsed = {};
        }
        setData({
          ...DEFAULT_CONTACT,
          ...parsed,
          deskTitle: parsed.deskTitle || res.title || DEFAULT_CONTACT.deskTitle,
        });
      })
      .catch(() => {
        setData(DEFAULT_CONTACT);
      });
  }, []);

  const update = (key, val) => setData((prev) => ({ ...prev, [key]: val }));

  const uploadTo = async (key, e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingKey(key);
    try {
      const res = await adminApi.uploadImage(file);
      update(key, res.url);
      addToast('Image uploaded');
    } catch (err) {
      addToast(err.message || 'Upload failed', 'error');
    } finally {
      setUploadingKey(null);
      e.target.value = '';
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await adminApi.upsertPage('contact-info', {
        title: data.deskTitle || 'Direct Concierge Desk',
        subtitle: data.address,
        payloadJson: JSON.stringify(data),
      });
      await refresh();
      addToast('Contact page published to live website');
    } catch (err) {
      addToast(err.message || 'Failed to save Contact page', 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#C7D2FE] bg-gradient-to-r from-[#EEF2FF] to-[#F8FAFC] p-5">
        <div>
          <h2 className="text-lg font-extrabold text-[#0F172A]">Contact Page CMS &amp; Live Preview</h2>
          <p className="text-xs text-[#64748B]">
            Edit Contact Hero, Concierge Desk, Phone, Emails, Address &amp; Enquiry Builder on the left and preview live on the right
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
          <div className="grid grid-cols-3 sm:flex sm:flex-wrap gap-1.5 border-b border-[#E2E8F0] bg-[#F8FAFC] p-2.5 sm:p-3">
            {SECTIONS.map((sec) => (
              <button
                key={sec.id}
                type="button"
                onClick={() => selectSection(sec.id)}
                title={sec.label}
                className={`rounded-xl px-2 sm:px-3 py-1.5 text-[10px] sm:text-xs font-bold truncate transition cursor-pointer ${
                  activeSection === sec.id
                    ? 'bg-[#4338CA] text-white shadow-xs'
                    : 'bg-white border border-[#E2E8F0] text-[#475569] hover:bg-[#EEF2FF]'
                }`}
              >
                {sec.label}
              </button>
            ))}
          </div>

          <div className="p-5 space-y-5 text-xs max-h-[74vh] overflow-y-auto bg-[#FFFDF9]">
            {activeSection === 'hero' && (
              <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-2xs space-y-3.5">
                <div className="flex items-center gap-2 border-b border-[#E2E8F0] pb-2">
                  <Headphones className="h-4 w-4 text-[#6366F1]" />
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#4338CA]">Contact Hero</span>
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
                    <label className="block font-bold uppercase text-[#64748B] mb-1">Highlighted Word (Part 2)</label>
                    <input value={data.heroTitleAccent || ''} onChange={(e) => update('heroTitleAccent', e.target.value)} className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm font-semibold text-[#6366F1]" />
                  </div>
                </div>
                <div>
                  <label className="block font-bold uppercase text-[#64748B] mb-1">Hero Subtitle</label>
                  <textarea rows={3} value={data.heroSubtitle || ''} onChange={(e) => update('heroSubtitle', e.target.value)} className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm" />
                </div>
                <ImageField
                  label="Left Hero Illustration"
                  value={data.leftImage}
                  onChange={(v) => update('leftImage', v)}
                  uploading={uploadingKey === 'leftImage'}
                  onUpload={(e) => uploadTo('leftImage', e)}
                />
                <ImageField
                  label="Right Hero Illustration"
                  value={data.rightImage}
                  onChange={(v) => update('rightImage', v)}
                  uploading={uploadingKey === 'rightImage'}
                  onUpload={(e) => uploadTo('rightImage', e)}
                />
              </div>
            )}

            {activeSection === 'desk' && (
              <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-2xs space-y-3.5">
                <div className="flex items-center gap-2 border-b border-[#E2E8F0] pb-2">
                  <Phone className="h-4 w-4 text-[#6366F1]" />
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#4338CA]">
                    Concierge Desk &amp; Office Info
                  </span>
                </div>
                <div>
                  <label className="block font-bold uppercase text-[#64748B] mb-1">Desk Heading</label>
                  <input value={data.deskTitle || ''} onChange={(e) => update('deskTitle', e.target.value)} className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm font-semibold" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold uppercase text-[#64748B] mb-1">Phone Number</label>
                    <input value={data.phone || ''} onChange={(e) => update('phone', e.target.value)} className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm" />
                  </div>
                  <div>
                    <label className="block font-bold uppercase text-[#64748B] mb-1">Working Hours</label>
                    <input value={data.workingHours || ''} onChange={(e) => update('workingHours', e.target.value)} className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm" />
                  </div>
                  <div>
                    <label className="block font-bold uppercase text-[#64748B] mb-1">Sales Email</label>
                    <input value={data.salesEmail || ''} onChange={(e) => update('salesEmail', e.target.value)} className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm" />
                  </div>
                  <div>
                    <label className="block font-bold uppercase text-[#64748B] mb-1">Info / General Email</label>
                    <input value={data.infoEmail || ''} onChange={(e) => update('infoEmail', e.target.value)} className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm" />
                  </div>
                </div>
                <div>
                  <label className="block font-bold uppercase text-[#64748B] mb-1">Office Address</label>
                  <input value={data.address || ''} onChange={(e) => update('address', e.target.value)} className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm" />
                </div>
                <div>
                  <label className="block font-bold uppercase text-[#64748B] mb-1">Google Maps Pin / Search Query</label>
                  <input
                    value={data.mapQuery || ''}
                    onChange={(e) => update('mapQuery', e.target.value)}
                    placeholder="Ajalkar Infotech India Private Limited, Hingane Home Colony, Karvenagar, Pune, Maharashtra 411052"
                    className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block font-bold uppercase text-[#64748B] mb-1">Response Expectation</label>
                  <input value={data.responseExpectation || ''} onChange={(e) => update('responseExpectation', e.target.value)} className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm" />
                </div>
              </div>
            )}

            {activeSection === 'form' && (
              <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-2xs space-y-3.5">
                <div className="flex items-center gap-2 border-b border-[#E2E8F0] pb-2">
                  <MessageSquare className="h-4 w-4 text-[#6366F1]" />
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#4338CA]">
                    Enquiry Builder Header
                  </span>
                </div>
                <div>
                  <label className="block font-bold uppercase text-[#64748B] mb-1">Form Title</label>
                  <input value={data.formTitle || ''} onChange={(e) => update('formTitle', e.target.value)} className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm font-semibold" />
                </div>
                <div>
                  <label className="block font-bold uppercase text-[#64748B] mb-1">Form Subtitle</label>
                  <textarea rows={2} value={data.formSubtitle || ''} onChange={(e) => update('formSubtitle', e.target.value)} className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm" />
                </div>
                <div>
                  <label className="block font-bold uppercase text-[#64748B] mb-1">Top Right Badge</label>
                  <input value={data.formBadge || ''} onChange={(e) => update('formBadge', e.target.value)} className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm" />
                </div>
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
                    <Contact previewContactData={data} />
                  </PreviewErrorBoundary>
                </div>
              </div>
            ) : (
              <div className="w-[375px] max-w-full overflow-hidden rounded-xl border border-[#E7E5E4] bg-[#FFFBF5] shadow-md">
                <PreviewErrorBoundary>
                  <Contact previewContactData={data} />
                </PreviewErrorBoundary>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ContactPageCms() {
  return (
    <PreviewErrorBoundary>
      <ContactPageCmsInner />
    </PreviewErrorBoundary>
  );
}
