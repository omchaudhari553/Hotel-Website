import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, Save, Upload, PlayCircle, Clock } from 'lucide-react';
import { adminApi } from '../services/adminApi';
import { useToast } from '../components/ToastContext';
import AdminModal from '../components/AdminModal';

const emptyForm = {
  slug: '',
  title: '',
  duration: '01:30',
  summary: '',
  screenTitle: '',
  screenshotUrl: '',
  metricsJson: '[]',
  rowsJson: '[]',
  displayOrder: 1,
  active: true,
};

export default function DemoManager() {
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
      setForm((prev) => ({ ...prev, screenshotUrl: res.url }));
      addToast('Screenshot uploaded');
    } catch (err) {
      addToast(err.message || 'Upload failed', 'error');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const load = () => {
    adminApi.listDemoChapters().then(setItems).catch((err) => addToast(err.message, 'error'));
  };

  useEffect(load, []);

  const openNew = () => {
    setEditing('new');
    setForm({ ...emptyForm, displayOrder: items.length + 1 });
  };

  const openEdit = (item) => {
    setEditing(item.id);
    setForm({
      slug: item.slug || '',
      title: item.title || '',
      duration: item.duration || '',
      summary: item.summary || '',
      screenTitle: item.screenTitle || '',
      screenshotUrl: item.screenshotUrl || '',
      metricsJson: item.metricsJson || '[]',
      rowsJson: item.rowsJson || '[]',
      displayOrder: item.displayOrder ?? 1,
      active: Boolean(item.active),
    });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      JSON.parse(form.metricsJson || '[]');
      JSON.parse(form.rowsJson || '[]');
    } catch {
      addToast('Metrics JSON and Rows JSON must be valid JSON arrays', 'error');
      return;
    }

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
      duration: form.duration.trim() || '01:30',
      summary: form.summary.trim(),
      screenTitle: form.screenTitle.trim() || form.title.trim(),
      screenshotUrl: form.screenshotUrl.trim(),
      metricsJson: form.metricsJson.trim() || '[]',
      rowsJson: form.rowsJson.trim() || '[]',
      displayOrder: Number(form.displayOrder) || 1,
      active: Boolean(form.active),
    };
    try {
      if (editing === 'new') {
        await adminApi.createDemoChapter(payload);
        addToast('Demo chapter created');
      } else {
        await adminApi.updateDemoChapter(editing, payload);
        addToast('Demo chapter updated');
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
    if (!window.confirm(`Delete demo chapter "${title}"?`)) return;
    try {
      await adminApi.deleteDemoChapter(id);
      addToast('Demo chapter deleted');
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
            <PlayCircle className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-lg font-extrabold text-[#0F172A]">Interactive Demo Chapters</h2>
            <p className="text-xs text-[#64748B]">
              Manage walkthrough chapters and screenshots on the Demo page
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={openNew}
          className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#4338CA] to-[#6366F1] px-4 py-2.5 text-xs font-bold text-white shadow-md hover:brightness-110 cursor-pointer"
        >
          <Plus className="h-4 w-4" /> Add Chapter
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {items.map((c, idx) => (
          <div
            key={c.id}
            className="group relative overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-2xs flex flex-col justify-between gap-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#A5B4FC] hover:shadow-lg"
          >
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#E0E7FF] via-[#C7D2FE] to-[#E0E7FF] group-hover:from-[#4338CA] group-hover:via-[#8B5CF6] group-hover:to-[#7C3AED] transition-all" />

            <div className="space-y-3.5 pt-1">
              {c.screenshotUrl && (
                <div className="relative overflow-hidden rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] aspect-[16/9]">
                  <img
                    src={c.screenshotUrl}
                    alt={c.title}
                    className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <span className="absolute left-3 top-3 flex h-6 w-6 items-center justify-center rounded-lg bg-[#4338CA] text-[10px] font-extrabold text-white shadow-sm">
                    {String(c.displayOrder || idx + 1).padStart(2, '0')}
                  </span>
                  <div className="absolute right-3 top-3 flex items-center gap-1.5">
                    {c.duration && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-white/95 border border-[#C7D2FE] px-2.5 py-0.5 text-[10px] font-bold text-[#4338CA] shadow-2xs">
                        <Clock className="h-2.5 w-2.5 text-[#6366F1]" /> {c.duration}
                      </span>
                    )}
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold shadow-2xs ${
                        c.active ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-stone-100 text-stone-500'
                      }`}
                    >
                      {c.active ? 'ACTIVE' : 'HIDDEN'}
                    </span>
                  </div>
                </div>
              )}

              <div>
                <h3 className="text-base font-extrabold text-[#0F172A] group-hover:text-[#4338CA] transition-colors">
                  {c.title}
                </h3>
                <p className="text-xs text-[#475569] mt-1.5 line-clamp-2 leading-relaxed">{c.summary}</p>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-[#E2E8F0] pt-3 text-xs">
              <span className="font-mono text-[11px] text-[#64748B]">{c.slug}</span>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => openEdit(c)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#C7D2FE] bg-[#EEF2FF] px-3 py-1.5 font-bold text-[#4338CA] hover:bg-[#E0E7FF] transition cursor-pointer"
                >
                  <Pencil className="h-3 w-3" /> Edit
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(c.id, c.title)}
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
          title={editing === 'new' ? 'Add Demo Chapter' : 'Edit Demo Chapter'}
          maxWidth="max-w-lg"
          onClose={() => setEditing(null)}
          onSubmit={handleSave}
          footer={
            <>
              <button type="button" onClick={() => setEditing(null)} className="rounded-xl border border-[#E2E8F0] bg-white px-4 py-2 text-xs font-semibold text-[#475569] hover:bg-[#F8FAFC] cursor-pointer">
                Cancel
              </button>
              <button type="submit" disabled={saving} className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#4338CA] to-[#6366F1] px-5 py-2 text-xs font-semibold text-white shadow-sm hover:brightness-110 disabled:opacity-60 cursor-pointer">
                <Save className="h-3.5 w-3.5" /> {saving ? 'Saving...' : 'Save Chapter'}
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
              <label className="block font-bold uppercase text-[#64748B] mb-1">Duration</label>
              <input value={form.duration} onChange={(e) => setForm({ ...form, duration: e.target.value })} placeholder="01:45" className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm text-[#0F172A] focus:border-[#6366F1] focus:bg-white focus:outline-none" />
            </div>
            <div className="sm:col-span-2 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3 space-y-2">
              <label className="block font-bold uppercase text-[#64748B]">Screenshot URL or Upload</label>
              <div className="flex gap-2">
                <input
                  value={form.screenshotUrl}
                  onChange={(e) => setForm({ ...form, screenshotUrl: e.target.value })}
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
              {form.screenshotUrl && (
                <div className="flex items-center justify-center overflow-hidden rounded-xl border border-[#E2E8F0] bg-white p-2 h-28">
                  <img src={form.screenshotUrl} alt="Preview" className="h-full w-auto max-w-full object-contain" />
                </div>
              )}
            </div>
            <div className="sm:col-span-2">
              <label className="block font-bold uppercase text-[#64748B] mb-1">Summary *</label>
              <textarea required rows={3} value={form.summary} onChange={(e) => setForm({ ...form, summary: e.target.value })} className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm leading-relaxed text-[#0F172A] focus:border-[#6366F1] focus:bg-white focus:outline-none" />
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
