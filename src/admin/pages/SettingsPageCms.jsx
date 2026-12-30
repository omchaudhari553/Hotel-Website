import { useEffect, useState } from 'react';
import {
  Save,
  Upload,
  Settings,
  Mail,
  Globe,
  Search,
  AlertTriangle,
  CheckCircle2,
  MessageCircle,
  Palette,
} from 'lucide-react';
import { adminApi } from '../services/adminApi';
import { useToast } from '../components/ToastContext';
import { useSiteContent } from '../../context/SiteContentContext';

const DEFAULT_SETTINGS = {
  brandName: 'Aajaika',
  brandTagline: 'Complete Hotel & Restaurant Management Software',
  logoUrl: '/images/aajaika-logo.png',
  webAppUrl: 'https://app.aajaika.com',

  supportEmail: 'support@aajaika.com',
  salesEmail: 'sales@aajaika.com',
  whatsappNumber: '+91 86258 19177',
  instagramUrl: 'https://www.instagram.com/',
  supportHours: 'Monday – Saturday, 10:00 AM – 7:00 PM',

  seoTitle: 'Aajaika — Hotel & Restaurant Management Software',
  seoDescription:
    'Manage your hotel and restaurant operations with Aajaika. Smart billing, inventory, sales, customer records, and reporting on Windows desktop and web.',

  footerAbout:
    'All-in-one hotel and restaurant management software for tables, KOT, GST billing, QR ordering, inventory, and daily reports.',
  footerCopyright: '© 2026 Aajaika. All rights reserved.',
  footerBadge: 'Desktop & Web Suite',

  maintenanceMode: false,
  maintenanceMessage: 'We are performing scheduled maintenance. Please check back shortly.',
};

export default function SettingsPageCms() {
  const [data, setData] = useState(DEFAULT_SETTINGS);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const { addToast } = useToast();
  const { refresh } = useSiteContent();

  useEffect(() => {
    adminApi
      .getPage('settings')
      .then((res) => {
        let parsed = {};
        try {
          parsed = JSON.parse(res.payloadJson || '{}');
        } catch {
          parsed = {};
        }
        setData({
          ...DEFAULT_SETTINGS,
          ...parsed,
          brandName: parsed.brandName || res.title || DEFAULT_SETTINGS.brandName,
          brandTagline: parsed.brandTagline || res.subtitle || DEFAULT_SETTINGS.brandTagline,
        });
      })
      .catch(() => {
        setData(DEFAULT_SETTINGS);
      });
  }, []);

  const update = (key, val) => setData((prev) => ({ ...prev, [key]: val }));

  const handleLogoUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const res = await adminApi.uploadImage(file);
      update('logoUrl', res.url);
      addToast('Logo uploaded');
    } catch (err) {
      addToast(err.message || 'Upload failed', 'error');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await adminApi.upsertPage('settings', {
        title: data.brandName,
        subtitle: data.brandTagline,
        payloadJson: JSON.stringify(data),
      });
      await refresh();
      addToast('Brand & website settings saved');
    } catch (err) {
      addToast(err.message || 'Failed to save settings', 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSave} className="space-y-6">
      {/* Top Banner */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#C7D2FE] bg-gradient-to-r from-[#EEF2FF] to-[#F8FAFC] p-5">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#4338CA] to-[#6366F1] text-white shadow-sm">
            <Settings className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-lg font-extrabold text-[#0F172A]">General Brand, SEO &amp; Footer Settings</h2>
            <p className="text-xs text-[#64748B]">
              Configure your brand identity, logo, support channels, SEO metadata, and maintenance status
            </p>
          </div>
        </div>
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#4338CA] to-[#6366F1] px-5 py-2.5 text-xs font-bold text-white shadow-md hover:brightness-110 disabled:opacity-60 cursor-pointer"
        >
          <Save className="h-4 w-4" />
          {saving ? 'Saving...' : 'Save & Publish Settings'}
        </button>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Left Settings Cards */}
        <div className="xl:col-span-7 space-y-5 text-xs">
          {/* 1. Brand Identity */}
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-2xs space-y-4">
            <div className="flex items-center gap-2 border-b border-[#E2E8F0] pb-2.5">
              <Palette className="h-4 w-4 text-[#6366F1]" />
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#4338CA]">
                Brand Identity &amp; Logo
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block font-bold uppercase text-[#64748B] mb-1">Brand Name *</label>
                <input
                  required
                  value={data.brandName}
                  onChange={(e) => update('brandName', e.target.value)}
                  className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2 text-sm font-semibold text-[#0F172A] focus:border-[#6366F1] focus:bg-white focus:outline-none"
                />
              </div>
              <div>
                <label className="block font-bold uppercase text-[#64748B] mb-1">Web App URL</label>
                <input
                  value={data.webAppUrl}
                  onChange={(e) => update('webAppUrl', e.target.value)}
                  placeholder="https://app.aajaika.com"
                  className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2 text-sm text-[#0F172A] focus:border-[#6366F1] focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block font-bold uppercase text-[#64748B] mb-1">Brand Tagline</label>
              <input
                value={data.brandTagline}
                onChange={(e) => update('brandTagline', e.target.value)}
                className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2 text-sm text-[#0F172A] focus:border-[#6366F1] focus:bg-white focus:outline-none"
              />
            </div>

            <div className="space-y-2">
              <label className="block font-bold uppercase text-[#64748B]">Brand Logo (URL or Upload)</label>
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#E2E8F0] bg-[#1E1B4B] p-1.5">
                  {data.logoUrl ? (
                    <img src={data.logoUrl} alt="Logo" className="h-full w-full object-contain" />
                  ) : (
                    <span className="text-[10px] text-white/60">Logo</span>
                  )}
                </div>
                <input
                  value={data.logoUrl}
                  onChange={(e) => update('logoUrl', e.target.value)}
                  className="flex-1 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-xs text-[#0F172A] focus:border-[#6366F1] focus:bg-white focus:outline-none"
                />
                <label className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-[#C7D2FE] bg-[#EEF2FF] px-3.5 py-2 text-xs font-semibold text-[#4338CA] hover:bg-[#E0E7FF] cursor-pointer">
                  <Upload className="h-3.5 w-3.5" />
                  {uploading ? 'Uploading...' : 'Upload'}
                  <input type="file" accept="image/*" disabled={uploading} onChange={handleLogoUpload} className="hidden" />
                </label>
              </div>
            </div>
          </div>

          {/* 2. Support & Communication */}
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-2xs space-y-4">
            <div className="flex items-center gap-2 border-b border-[#E2E8F0] pb-2.5">
              <Mail className="h-4 w-4 text-[#6366F1]" />
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#4338CA]">
                Support, Sales &amp; WhatsApp
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block font-bold uppercase text-[#64748B] mb-1">Support Email</label>
                <input
                  type="email"
                  value={data.supportEmail}
                  onChange={(e) => update('supportEmail', e.target.value)}
                  className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2 text-sm text-[#0F172A] focus:border-[#6366F1] focus:bg-white focus:outline-none"
                />
              </div>
              <div>
                <label className="block font-bold uppercase text-[#64748B] mb-1">Sales Email</label>
                <input
                  type="email"
                  value={data.salesEmail}
                  onChange={(e) => update('salesEmail', e.target.value)}
                  className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2 text-sm text-[#0F172A] focus:border-[#6366F1] focus:bg-white focus:outline-none"
                />
              </div>
              <div>
                <label className="block font-bold uppercase text-[#64748B] mb-1">WhatsApp Number</label>
                <input
                  value={data.whatsappNumber}
                  onChange={(e) => update('whatsappNumber', e.target.value)}
                  className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2 text-sm text-[#0F172A] focus:border-[#6366F1] focus:bg-white focus:outline-none"
                />
              </div>
              <div>
                <label className="block font-bold uppercase text-[#64748B] mb-1">Support Working Hours</label>
                <input
                  value={data.supportHours}
                  onChange={(e) => update('supportHours', e.target.value)}
                  className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2 text-sm text-[#0F172A] focus:border-[#6366F1] focus:bg-white focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* 3. SEO & Footer */}
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-2xs space-y-4">
            <div className="flex items-center gap-2 border-b border-[#E2E8F0] pb-2.5">
              <Search className="h-4 w-4 text-[#6366F1]" />
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#4338CA]">
                SEO &amp; Footer Content
              </h3>
            </div>

            <div>
              <label className="block font-bold uppercase text-[#64748B] mb-1">Default SEO Title</label>
              <input
                value={data.seoTitle}
                onChange={(e) => update('seoTitle', e.target.value)}
                className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2 text-sm text-[#0F172A] focus:border-[#6366F1] focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label className="block font-bold uppercase text-[#64748B] mb-1">Default SEO Meta Description</label>
              <textarea
                rows={2}
                value={data.seoDescription}
                onChange={(e) => update('seoDescription', e.target.value)}
                className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2 text-sm text-[#0F172A] focus:border-[#6366F1] focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label className="block font-bold uppercase text-[#64748B] mb-1">Footer Summary Text</label>
              <textarea
                rows={2}
                value={data.footerAbout}
                onChange={(e) => update('footerAbout', e.target.value)}
                className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2 text-sm text-[#0F172A] focus:border-[#6366F1] focus:bg-white focus:outline-none"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block font-bold uppercase text-[#64748B] mb-1">Footer Copyright</label>
                <input
                  value={data.footerCopyright}
                  onChange={(e) => update('footerCopyright', e.target.value)}
                  className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2 text-sm text-[#0F172A] focus:border-[#6366F1] focus:bg-white focus:outline-none"
                />
              </div>
              <div>
                <label className="block font-bold uppercase text-[#64748B] mb-1">Instagram Profile URL</label>
                <input
                  value={data.instagramUrl || ''}
                  onChange={(e) => update('instagramUrl', e.target.value)}
                  placeholder="https://www.instagram.com/..."
                  className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2 text-sm text-[#0F172A] focus:border-[#6366F1] focus:bg-white focus:outline-none"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Maintenance + Live Brand Preview */}
        <div className="xl:col-span-5 space-y-5 xl:sticky xl:top-20">
          {/* Maintenance Mode Card */}
          <div className={`rounded-2xl border p-5 shadow-2xs space-y-3 transition ${
            data.maintenanceMode
              ? 'border-amber-300 bg-amber-50/70'
              : 'border-[#E2E8F0] bg-white'
          }`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                {data.maintenanceMode ? (
                  <AlertTriangle className="h-5 w-5 text-amber-600" />
                ) : (
                  <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                )}
                <div>
                  <h3 className="text-sm font-extrabold text-[#0F172A]">Maintenance Mode</h3>
                  <p className="text-[11px] text-[#64748B]">
                    {data.maintenanceMode ? 'Website is in maintenance notice mode' : 'Website is live and public'}
                  </p>
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={Boolean(data.maintenanceMode)}
                  onChange={(e) => update('maintenanceMode', e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-stone-200 rounded-full peer peer-checked:bg-[#6366F1] after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full" />
              </label>
            </div>

            {data.maintenanceMode && (
              <div>
                <label className="block text-[11px] font-bold uppercase text-[#64748B] mb-1">
                  Maintenance Notice Message
                </label>
                <textarea
                  rows={2}
                  value={data.maintenanceMessage}
                  onChange={(e) => update('maintenanceMessage', e.target.value)}
                  className="w-full rounded-xl border border-amber-200 bg-white px-3 py-2 text-xs text-[#0F172A]"
                />
              </div>
            )}
          </div>

          {/* Live Brand, Search & Footer Preview */}
          <div className="rounded-2xl border border-[#E2E8F0] bg-white shadow-sm overflow-hidden">
            <div className="flex items-center gap-2 border-b border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2.5 text-xs font-bold text-[#4338CA]">
              <Globe className="h-4 w-4 text-[#6366F1]" />
              <span>Live Brand, Google SEO &amp; Footer Preview</span>
            </div>

            <div className="p-4 space-y-4 bg-[#E0E7FF]">
              {/* Google SEO Snippet Preview */}
              <div className="rounded-xl border border-[#E2E8F0] bg-white p-4 space-y-1">
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">Google Search Preview</p>
                <p className="text-sm font-semibold text-[#1A0DAB] truncate">{data.seoTitle}</p>
                <p className="text-[11px] text-[#006621]">https://aajaika.com</p>
                <p className="text-xs text-[#545454] line-clamp-2">{data.seoDescription}</p>
              </div>

              {/* Footer Brand Preview */}
              <div className="rounded-xl bg-gradient-to-b from-[#431407] to-[#2B0C04] p-5 text-white space-y-3 shadow-md">
                <div className="flex items-center gap-2.5">
                  {data.logoUrl && (
                    <img src={data.logoUrl} alt={data.brandName} className="h-8 w-8 object-contain" />
                  )}
                  <div>
                    <p className="text-sm font-extrabold">{data.brandName}</p>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#F59E0B]">Hotel &amp; Restro Suite</p>
                  </div>
                </div>
                <p className="text-[11px] text-white/75 leading-relaxed">{data.footerAbout}</p>
                <div className="flex items-center gap-2.5 pt-1">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#25D366] text-white">
                    <MessageCircle className="h-4 w-4" />
                  </span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#2563EB] text-white">
                    <Mail className="h-4 w-4" />
                  </span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white text-[10px] font-bold">
                    IG
                  </span>
                </div>
                <div className="border-t border-white/10 pt-2.5 flex flex-wrap items-center justify-between gap-2 text-[10px] text-white/65">
                  <span>{data.footerCopyright}</span>
                  <span>Privacy Policy | Terms and Conditions</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </form>
  );
}
