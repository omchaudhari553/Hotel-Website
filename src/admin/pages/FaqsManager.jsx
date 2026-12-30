import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, Save, HelpCircle, Search } from 'lucide-react';
import { adminApi } from '../services/adminApi';
import { useToast } from '../components/ToastContext';
import AdminModal from '../components/AdminModal';

const emptyForm = {
  category: 'General',
  question: '',
  answer: '',
  displayOrder: 1,
  active: true,
};

export default function FaqsManager() {
  const [items, setItems] = useState([]);
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [query, setQuery] = useState('');
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const { addToast } = useToast();

  const load = () => {
    adminApi.listFaqs().then(setItems).catch((err) => addToast(err.message, 'error'));
  };

  useEffect(load, []);

  const categories = ['All', ...Array.from(new Set(items.map((f) => f.category).filter(Boolean)))];
  const filtered = items.filter((f) => {
    const matchCat = categoryFilter === 'All' || f.category === categoryFilter;
    const q = query.trim().toLowerCase();
    const matchQuery =
      !q ||
      (f.question || '').toLowerCase().includes(q) ||
      (f.answer || '').toLowerCase().includes(q);
    return matchCat && matchQuery;
  });

  const openNew = () => {
    setEditing('new');
    setForm({ ...emptyForm, displayOrder: items.length + 1 });
  };

  const openEdit = (item) => {
    setEditing(item.id);
    setForm({
      category: item.category || 'General',
      question: item.question || '',
      answer: item.answer || '',
      displayOrder: item.displayOrder ?? 1,
      active: Boolean(item.active),
    });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    const payload = {
      category: form.category.trim(),
      question: form.question.trim(),
      answer: form.answer.trim(),
      displayOrder: Number(form.displayOrder) || 1,
      active: Boolean(form.active),
    };
    try {
      if (editing === 'new') {
        await adminApi.createFaq(payload);
        addToast('FAQ created');
      } else {
        await adminApi.updateFaq(editing, payload);
        addToast('FAQ updated');
      }
      setEditing(null);
      load();
    } catch (err) {
      addToast(err.message, 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this FAQ entry?')) return;
    try {
      await adminApi.deleteFaq(id);
      addToast('FAQ deleted');
      load();
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  return (
    <div className="space-y-5">
      {/* Header Banner */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#C7D2FE] bg-gradient-to-r from-[#EEF2FF] to-[#F8FAFC] p-5">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#4338CA] to-[#6366F1] text-white shadow-sm">
            <HelpCircle className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-lg font-extrabold text-[#0F172A]">FAQ Management</h2>
            <p className="text-xs text-[#64748B]">
              Manage questions &amp; answers displayed on Home and FAQ pages
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={openNew}
          className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#4338CA] to-[#6366F1] px-4 py-2.5 text-xs font-bold text-white shadow-md hover:brightness-110 cursor-pointer"
        >
          <Plus className="h-4 w-4" /> Add FAQ
        </button>
      </div>

      {/* Category Filter & Search */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E2E8F0] bg-white px-4 py-3 shadow-2xs">
        <div className="flex flex-wrap gap-1.5">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoryFilter(cat)}
              className={`rounded-xl px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
                categoryFilter === cat
                  ? 'bg-gradient-to-r from-[#4338CA] to-[#6366F1] text-white shadow-xs'
                  : 'bg-[#F8FAFC] border border-[#E2E8F0] text-[#475569] hover:bg-[#EEF2FF]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[#94A3B8]" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search questions..."
            className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] pl-8 pr-3 py-1.5 text-xs text-[#0F172A] focus:border-[#6366F1] focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      {/* FAQ Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((f, idx) => (
          <div
            key={f.id}
            className="group relative flex flex-col justify-between gap-4 overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-2xs transition hover:border-[#A5B4FC] hover:shadow-md"
          >
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#4338CA] text-[10px] font-extrabold text-white">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="rounded-full border border-[#C7D2FE] bg-[#EEF2FF] px-2.5 py-0.5 text-[10px] font-bold text-[#4F46E5]">
                    {f.category}
                  </span>
                </div>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                    f.active ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-stone-100 text-stone-500'
                  }`}
                >
                  {f.active ? 'ACTIVE' : 'HIDDEN'}
                </span>
              </div>

              <h3 className="text-sm font-extrabold text-[#0F172A] leading-snug group-hover:text-[#4338CA] transition-colors">
                {f.question}
              </h3>
              <p className="text-xs text-[#475569] leading-relaxed">{f.answer}</p>
            </div>

            <div className="flex items-center justify-between border-t border-[#E2E8F0] pt-3 text-xs">
              <span className="text-[11px] font-semibold text-[#64748B]">Order #{f.displayOrder}</span>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => openEdit(f)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#C7D2FE] bg-[#EEF2FF] px-3 py-1.5 text-xs font-bold text-[#4338CA] hover:bg-[#E0E7FF] transition cursor-pointer"
                >
                  <Pencil className="h-3 w-3" /> Edit
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(f.id)}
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
          title={editing === 'new' ? 'Add FAQ' : 'Edit FAQ'}
          maxWidth="max-w-lg"
          onClose={() => setEditing(null)}
          onSubmit={handleSave}
          footer={
            <>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="rounded-xl border border-[#E2E8F0] bg-white px-4 py-2 text-xs font-semibold text-[#475569] hover:bg-[#F8FAFC] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#4338CA] to-[#6366F1] px-5 py-2 text-xs font-semibold text-white shadow-sm hover:brightness-110 disabled:opacity-60 cursor-pointer"
              >
                <Save className="h-3.5 w-3.5" /> {saving ? 'Saving...' : 'Save FAQ'}
              </button>
            </>
          }
        >
          <div className="space-y-3.5 text-xs">
            <div>
              <label className="block font-bold uppercase text-[#64748B] mb-1">Category *</label>
              <input
                required
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm focus:border-[#6366F1] focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label className="block font-bold uppercase text-[#64748B] mb-1">Question *</label>
              <input
                required
                value={form.question}
                onChange={(e) => setForm({ ...form, question: e.target.value })}
                className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm font-semibold focus:border-[#6366F1] focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label className="block font-bold uppercase text-[#64748B] mb-1">Answer *</label>
              <textarea
                required
                rows={4}
                value={form.answer}
                onChange={(e) => setForm({ ...form, answer: e.target.value })}
                className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm leading-relaxed focus:border-[#6366F1] focus:bg-white focus:outline-none"
              />
            </div>
            <label className="flex items-center gap-2 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2.5 font-semibold text-[#0F172A] cursor-pointer">
              <input
                type="checkbox"
                checked={form.active}
                onChange={(e) => setForm({ ...form, active: e.target.checked })}
              />
              Active (visible on website)
            </label>
          </div>
        </AdminModal>
      )}
    </div>
  );
}
