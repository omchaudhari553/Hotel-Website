import { useEffect, useState } from 'react';
import { Save, Scale, Plus, Trash2, Eye, Monitor, Smartphone } from 'lucide-react';
import { adminApi } from '../services/adminApi';
import { useToast } from '../components/ToastContext';
import { useSiteContent } from '../../context/SiteContentContext';
import {
  DEFAULT_PRIVACY_DOC,
  DEFAULT_TERMS_DOC,
  DEFAULT_LICENSE_DELETION_DOC,
} from '../../data/legalDocuments';
import LegalDocumentView from '../../components/common/LegalDocumentView';

const DOC_TABS = [
  { key: 'privacy', label: 'Privacy Policy', defaults: DEFAULT_PRIVACY_DOC },
  { key: 'terms', label: 'Terms & Conditions', defaults: DEFAULT_TERMS_DOC },
  { key: 'license', label: 'License & Data Deletion', defaults: DEFAULT_LICENSE_DELETION_DOC },
];

export default function LegalPageCms() {
  const [activeKey, setActiveKey] = useState('privacy');
  const [doc, setDoc] = useState(DEFAULT_PRIVACY_DOC);
  const [saving, setSaving] = useState(false);
  const [previewMode, setPreviewMode] = useState(() =>
    typeof window !== 'undefined' && window.innerWidth < 768 ? 'mobile' : 'desktop'
  );
  const { addToast } = useToast();
  const { refresh } = useSiteContent();

  const currentTab = DOC_TABS.find((t) => t.key === activeKey) || DOC_TABS[0];

  useEffect(() => {
    const fallback = currentTab.defaults;
    adminApi
      .getPage(activeKey)
      .then((res) => {
        let parsed = {};
        try {
          parsed = JSON.parse(res.payloadJson || '{}');
        } catch {
          parsed = {};
        }
        setDoc({
          ...fallback,
          ...parsed,
          title:
            Array.isArray(parsed.sections) && parsed.sections.length > 0
              ? res.title || parsed.title || fallback.title
              : fallback.title,
          sections:
            Array.isArray(parsed.sections) && parsed.sections.length > 0
              ? parsed.sections
              : fallback.sections,
        });
      })
      .catch(() => {
        setDoc(fallback);
      });
  }, [activeKey]);

  const update = (field, val) => setDoc((prev) => ({ ...prev, [field]: val }));

  const updateSection = (idx, field, val) => {
    setDoc((prev) => ({
      ...prev,
      sections: (prev.sections || []).map((s, i) => (i === idx ? { ...s, [field]: val } : s)),
    }));
  };

  const addSection = () => {
    setDoc((prev) => ({
      ...prev,
      sections: [
        ...(prev.sections || []),
        { heading: `${(prev.sections || []).length + 1}. New Clause`, body: '' },
      ],
    }));
  };

  const removeSection = (idx) => {
    setDoc((prev) => ({
      ...prev,
      sections: (prev.sections || []).filter((_, i) => i !== idx),
    }));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await adminApi.upsertPage(activeKey, {
        title: doc.title,
        subtitle: `${doc.companyName} · v${doc.version}`,
        payloadJson: JSON.stringify(doc),
      });
      await refresh();
      addToast(`Published ${currentTab.label} to live website`);
    } catch (err) {
      addToast(err.message || 'Failed to save legal page', 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-5">
      {/* Header Banner */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#C7D2FE] bg-gradient-to-r from-[#EEF2FF] to-[#F8FAFC] p-5">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#4338CA] to-[#6366F1] text-white shadow-sm">
            <Scale className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-lg font-extrabold text-[#0F172A]">Legal Pages CMS &amp; Live Preview</h2>
            <p className="text-xs text-[#64748B]">
              Manage Privacy Policy, Terms &amp; Conditions, and Software License / Data Deletion Policy
            </p>
          </div>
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

      {/* Document Tabs */}
      <div className="grid grid-cols-3 sm:flex sm:flex-wrap gap-1.5 sm:gap-2">
        {DOC_TABS.map((t) => (
          <button
            key={t.key}
            type="button"
            onClick={() => setActiveKey(t.key)}
            title={t.label}
            className={`rounded-xl px-2 sm:px-4 py-2 text-[10px] sm:text-xs font-bold truncate transition cursor-pointer ${
              activeKey === t.key
                ? 'bg-gradient-to-r from-[#4338CA] to-[#6366F1] text-white shadow-sm'
                : 'bg-white border border-[#E2E8F0] text-[#475569] hover:bg-[#EEF2FF]'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Split Screen */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* LEFT: Editor */}
        <form
          onSubmit={handleSave}
          className="xl:col-span-6 rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-2xs space-y-5 text-xs max-h-[76vh] overflow-y-auto"
        >
          <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 space-y-3">
            <p className="font-extrabold uppercase tracking-wider text-[#4338CA]">Document Metadata</p>
            <div>
              <label className="block font-bold uppercase text-[#64748B] mb-1">Document Title *</label>
              <input required value={doc.title || ''} onChange={(e) => update('title', e.target.value)} className="w-full rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 text-sm font-semibold" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block font-bold uppercase text-[#64748B] mb-1">Version</label>
                <input value={doc.version || ''} onChange={(e) => update('version', e.target.value)} className="w-full rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 text-xs" />
              </div>
              <div>
                <label className="block font-bold uppercase text-[#64748B] mb-1">Effective Date</label>
                <input value={doc.effectiveDate || ''} onChange={(e) => update('effectiveDate', e.target.value)} className="w-full rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 text-xs" />
              </div>
              <div>
                <label className="block font-bold uppercase text-[#64748B] mb-1">Last Updated</label>
                <input value={doc.lastUpdatedDate || ''} onChange={(e) => update('lastUpdatedDate', e.target.value)} className="w-full rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 text-xs" />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-bold uppercase text-[#64748B] mb-1">Company Name</label>
                <input value={doc.companyName || ''} onChange={(e) => update('companyName', e.target.value)} className="w-full rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 text-xs" />
              </div>
              <div>
                <label className="block font-bold uppercase text-[#64748B] mb-1">Jurisdiction</label>
                <input value={doc.jurisdiction || ''} onChange={(e) => update('jurisdiction', e.target.value)} className="w-full rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 text-xs" />
              </div>
              <div>
                <label className="block font-bold uppercase text-[#64748B] mb-1">Privacy Email</label>
                <input value={doc.privacyEmail || ''} onChange={(e) => update('privacyEmail', e.target.value)} className="w-full rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 text-xs" />
              </div>
              <div>
                <label className="block font-bold uppercase text-[#64748B] mb-1">Support Email</label>
                <input value={doc.supportEmail || ''} onChange={(e) => update('supportEmail', e.target.value)} className="w-full rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 text-xs" />
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <p className="font-extrabold uppercase tracking-wider text-[#4338CA]">
                Clauses &amp; Sections ({(doc.sections || []).length})
              </p>
              <button
                type="button"
                onClick={addSection}
                className="inline-flex items-center gap-1 rounded-lg border border-[#C7D2FE] bg-[#EEF2FF] px-2.5 py-1 text-[11px] font-bold text-[#4338CA] hover:bg-[#E0E7FF] cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" /> Add Section
              </button>
            </div>

            {(doc.sections || []).map((sec, idx) => (
              <div key={idx} className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3.5 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-[#4338CA] px-2.5 py-0.5 text-[10px] font-bold text-white">
                    Section {idx + 1}
                  </span>
                  <button
                    type="button"
                    onClick={() => removeSection(idx)}
                    className="rounded-lg p-1 text-red-600 hover:bg-red-50 cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
                <input
                  value={sec.heading || ''}
                  onChange={(e) => updateSection(idx, 'heading', e.target.value)}
                  placeholder="Section Heading"
                  className="w-full rounded-lg border border-[#E2E8F0] bg-white px-3 py-1.5 text-xs font-bold text-[#0F172A]"
                />
                <textarea
                  rows={5}
                  value={sec.body || ''}
                  onChange={(e) => updateSection(idx, 'body', e.target.value)}
                  placeholder="Section content..."
                  className="w-full rounded-lg border border-[#E2E8F0] bg-white px-3 py-2 text-xs leading-relaxed text-[#475569]"
                />
              </div>
            ))}
          </div>
        </form>

        {/* RIGHT: Live Preview */}
        <div className="xl:col-span-6 xl:sticky xl:top-20 rounded-2xl border border-[#E7E5E4] bg-white shadow-sm overflow-hidden">
          <div className="flex items-center justify-between border-b border-[#E7E5E4] bg-[#FFFBF5] px-4 py-2.5">
            <div className="flex items-center gap-2 text-xs font-bold text-[#7C2D12]">
              <Eye className="h-4 w-4 text-[#B45309]" />
              <span>Live Legal Page Preview (Before Publish)</span>
            </div>
            <div className="flex items-center gap-1 rounded-lg border border-[#E7E5E4] bg-white p-0.5">
              <button
                type="button"
                onClick={() => setPreviewMode('desktop')}
                className={`rounded-md p-1.5 cursor-pointer ${previewMode === 'desktop' ? 'bg-[#7C2D12] text-white' : 'text-[#78716C]'}`}
                title="Desktop Preview"
              >
                <Monitor className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setPreviewMode('mobile')}
                className={`rounded-md p-1.5 cursor-pointer ${previewMode === 'mobile' ? 'bg-[#7C2D12] text-white' : 'text-[#78716C]'}`}
                title="Mobile Preview"
              >
                <Smartphone className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
          <div className="bg-[#E0E7FF] p-3 h-[74vh] overflow-y-auto overflow-x-hidden flex justify-center">
            {previewMode === 'desktop' ? (
              <div style={{ width: '1000px', zoom: 0.52 }} className="rounded-xl overflow-hidden shadow-md">
                <LegalDocumentView doc={doc} />
              </div>
            ) : (
              <div className="w-[375px] max-w-full overflow-hidden rounded-xl border border-[#E7E5E4] bg-white shadow-md h-fit">
                <LegalDocumentView doc={doc} />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
