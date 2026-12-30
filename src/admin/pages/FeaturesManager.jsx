import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, Save, Upload, Layers } from 'lucide-react';
import { adminApi } from '../services/adminApi';
import { useToast } from '../components/ToastContext';
import AdminModal from '../components/AdminModal';
import HighlightsEditor from '../components/HighlightsEditor';

const emptyForm = {
  slug: '',
  title: '',
  category: 'Operations & Billing',
  icon: 'Building2',
  shortDesc: '',
  highlights: [''],
  previewTag: '',
  imageUrl: '',
  stageOrder: 1,
  active: true,
};

export default function FeaturesManager() {
  const [items, setItems] = useState([]);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const { addToast } = useToast();

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const res = await adminApi.uploadImage(file);
      setForm((prev) => ({ ...prev, imageUrl: res.url }));
      addToast('Image uploaded');
    } catch (err) {
      addToast(err.message || 'Upload failed', 'error');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const load = () => {
    adminApi.listFeatures().then(setItems).catch((err) => addToast(err.message, 'error'));
  };

  useEffect(load, []);

  const openNew = () => {
    setEditing('new');
    setForm({ ...emptyForm, stageOrder: items.length + 1 });
  };

  const openEdit = (item) => {
    let highlights = [];
    try {
      highlights = JSON.parse(item.highlightsJson || '[]');
    } catch {
      highlights = [];
    }
    setEditing(item.id);
    setForm({
      slug: item.slug || '',
      title: item.title || '',
      category: item.category || 'Operations & Billing',
      icon: item.icon || 'Building2',
      shortDesc: item.shortDesc || '',
      highlights: highlights.length > 0 ? highlights : [''],
      previewTag: item.previewTag || '',
      imageUrl: item.imageUrl || '',
      stageOrder: item.stageOrder ?? 1,
      active: Boolean(item.active),
    });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    const autoSlug =
      form.slug.trim() ||
      form.title
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');
    const payload = {
      slug: autoSlug,
      title: form.title.trim(),
      category: form.category.trim(),
      icon: form.icon.trim() || 'Building2',
      shortDesc: form.shortDesc.trim(),
      highlightsJson: JSON.stringify(
        (form.highlights || []).map((s) => s.trim()).filter(Boolean)
      ),
      previewTag: form.previewTag.trim() || form.title.trim(),
      imageUrl: form.imageUrl.trim(),
      stageOrder: Number(form.stageOrder) || 1,
      active: Boolean(form.active),
    };
    try {
      if (editing === 'new') {
        await adminApi.createFeature(payload);
        addToast('Feature module created');
      } else {
        await adminApi.updateFeature(editing, payload);
        addToast('Feature module updated');
      }
      setEditing(null);
      load();
    } catch (err) {
      addToast(err.message, 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id, title) => {
    if (!window.confirm(`Delete feature "${title}"?`)) return;
    try {
      await adminApi.deleteFeature(id);
      addToast('Feature deleted');
      load();
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#C7D2FE] bg-gradient-to-r from-[#EEF2FF] to-[#F8FAFC] p-5">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#4338CA] to-[#6366F1] text-white shadow-sm">
            <Layers className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-lg font-extrabold text-[#0F172A]">Feature Modules</h2>
            <p className="text-xs text-[#64748B]">
              Manage hotel &amp; restaurant modules displayed on Home and Features pages
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={openNew}
          className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#4338CA] to-[#6366F1] px-4 py-2.5 text-xs font-bold text-white shadow-md hover:brightness-110 cursor-pointer"
        >
          <Plus className="h-4 w-4" /> Add Feature
        </button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-5 items-stretch">
        {items.map((item) => (
          <div
            key={item.id}
            className="group relative overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white p-2.5 sm:p-4 shadow-2xs flex flex-col justify-between gap-2.5 sm:gap-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#A5B4FC] hover:shadow-lg"
          >
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#E0E7FF] via-[#C7D2FE] to-[#E0E7FF] group-hover:from-[#4338CA] group-hover:via-[#8B5CF6] group-hover:to-[#7C3AED] transition-all" />

            <div className="space-y-2 sm:space-y-3 pt-1">
              {item.imageUrl && (
                <div className="relative overflow-hidden rounded-xl border border-[#E2E8F0] bg-gradient-to-b from-[#F8FAFC] to-white aspect-[16/10] p-1.5 sm:p-2 flex items-center justify-center">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                  <span className="absolute left-1.5 top-1.5 sm:left-2.5 sm:top-2.5 flex h-5 w-5 sm:h-6 sm:w-6 items-center justify-center rounded-lg bg-[#4338CA] text-[9px] sm:text-[10px] font-extrabold text-white shadow-xs">
                    {String(item.stageOrder).padStart(2, '0')}
                  </span>
                  <span
                    className={`absolute right-1.5 top-1.5 sm:right-2.5 sm:top-2.5 rounded-full px-1.5 sm:px-2 py-0.5 text-[9px] sm:text-[10px] font-bold ${
                      item.active ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-stone-100 text-stone-500'
                    }`}
                  >
                    {item.active ? 'ACTIVE' : 'HIDDEN'}
                  </span>
                </div>
              )}

              <div>
                <span className="inline-block rounded-full border border-[#C7D2FE] bg-[#EEF2FF] px-2 sm:px-2.5 py-0.5 text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-[#6366F1] truncate max-w-full">
                  {item.category}
                </span>
                <h3 className="text-xs sm:text-sm font-extrabold text-[#0F172A] mt-1 sm:mt-1.5 leading-snug line-clamp-2 group-hover:text-[#4338CA] transition-colors">
                  {item.title}
                </h3>
                <p className="text-[11px] sm:text-xs text-[#475569] mt-1 sm:mt-1.5 line-clamp-2 leading-relaxed">
                  {item.shortDesc}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between gap-1 border-t border-[#E2E8F0] pt-2.5 sm:pt-3 text-xs">
              <span className="hidden sm:inline font-mono text-[11px] text-[#64748B] truncate">{item.slug}</span>
              <div className="flex w-full sm:w-auto items-center justify-between sm:justify-end shrink-0 gap-1.5">
                <button
                  type="button"
                  onClick={() => openEdit(item)}
                  className="inline-flex flex-1 sm:flex-initial items-center justify-center gap-1 rounded-xl border border-[#C7D2FE] bg-[#EEF2FF] px-2.5 sm:px-3 py-1.5 text-[11px] sm:text-xs font-bold text-[#4338CA] hover:bg-[#E0E7FF] transition cursor-pointer"
                >
                  <Pencil className="h-3 w-3" /> Edit
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(item.id, item.title)}
                  className="rounded-xl border border-red-100 bg-red-50/70 p-1.5 text-red-600 hover:bg-red-100 transition cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {editing !== null && (
        <AdminModal
          title={editing === 'new' ? 'Add Feature Module' : 'Edit Feature Module'}
          maxWidth="max-w-lg"
          onClose={() => setEditing(null)}
          onSubmit={handleSave}
          footer={
            <>
              <button type="button" onClick={() => setEditing(null)} className="rounded-xl border border-[#E2E8F0] bg-white px-4 py-2 text-xs font-semibold text-[#475569] hover:bg-[#F8FAFC] cursor-pointer">
                Cancel
              </button>
              <button type="submit" disabled={saving} className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#4338CA] to-[#6366F1] px-5 py-2 text-xs font-semibold text-white shadow-sm hover:brightness-110 disabled:opacity-60 cursor-pointer">
                <Save className="h-3.5 w-3.5" /> {saving ? 'Saving...' : 'Save Feature'}
              </button>
            </>
          }
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs">
            <div>
              <label className="block font-bold uppercase text-[#64748B] mb-1">Title *</label>
              <input required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm font-semibold text-[#0F172A] focus:border-[#6366F1] focus:bg-white focus:outline-none" />
            </div>
            <div>
              <label className="block font-bold uppercase text-[#64748B] mb-1">Category *</label>
              <input required value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm text-[#0F172A] focus:border-[#6366F1] focus:bg-white focus:outline-none" />
            </div>
            <div className="sm:col-span-2 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3 space-y-2">
              <label className="block font-bold uppercase text-[#64748B]">Image URL or Upload</label>
              <div className="flex gap-2">
                <input
                  value={form.imageUrl}
                  onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
                  placeholder="/images/features/table-management.png"
                  className="flex-1 rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 text-xs text-[#0F172A] focus:border-[#6366F1] focus:outline-none"
                />
                <label className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-[#C7D2FE] bg-[#EEF2FF] px-3 py-2 text-xs font-semibold text-[#4338CA] hover:bg-[#E0E7FF] cursor-pointer">
                  <Upload className="h-3.5 w-3.5" />
                  {uploading ? 'Uploading...' : 'Upload'}
                  <input
                    type="file"
                    accept="image/*"
                    disabled={uploading}
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                </label>
              </div>
              {form.imageUrl && (
                <div className="flex items-center justify-center overflow-hidden rounded-xl border border-[#E2E8F0] bg-white p-2 h-28">
                  <img src={form.imageUrl} alt="Preview" className="h-full w-auto max-w-full object-contain" />
                </div>
              )}
            </div>
            <div className="sm:col-span-2">
              <label className="block font-bold uppercase text-[#64748B] mb-1">Short Description *</label>
              <textarea required rows={3} value={form.shortDesc} onChange={(e) => setForm({ ...form, shortDesc: e.target.value })} className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm leading-relaxed text-[#0F172A] focus:border-[#6366F1] focus:bg-white focus:outline-none" />
            </div>
            <div className="sm:col-span-2 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3">
              <HighlightsEditor
                label="Feature Highlights"
                items={form.highlights || []}
                onChange={(next) => setForm({ ...form, highlights: next })}
                placeholder="e.g. Instant KOT generation for dine-in and takeaway"
              />
            </div>
            <label className="flex items-center gap-2 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2.5 font-semibold text-[#0F172A] sm:col-span-2 cursor-pointer">
              <input type="checkbox" checked={form.active} onChange={(e) => setForm({ ...form, active: e.target.checked })} />
              Active (visible on website)
            </label>
          </div>
        </AdminModal>
      )}
    </div>
  );
}
