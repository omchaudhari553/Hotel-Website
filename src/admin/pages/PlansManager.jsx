import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, Save, Star, CreditCard, Check, Building2, Layers, Crown, ShieldCheck } from 'lucide-react';
import { adminApi } from '../services/adminApi';
import { useToast } from '../components/ToastContext';
import AdminModal from '../components/AdminModal';
import HighlightsEditor from '../components/HighlightsEditor';

const planIcons = {
  trial: ShieldCheck,
  single_hotel: Building2,
  branch_plan: Layers,
  unlimited_branch: Crown,
};

const emptyForm = {
  planCode: '',
  name: '',
  monthlyPrice: '',
  yearlyPrice: '',
  monthlyPeriod: '/month',
  yearlyPeriod: '/year',
  tagline: '',
  recommended: false,
  ctaLabel: 'Start 7-Day Free Trial',
  highlights: [''],
  scope: '',
  limitsText: '',
  taxText: 'GST applicable as per billing rules',
  displayOrder: 1,
  active: true,
};

export default function PlansManager() {
  const [items, setItems] = useState([]);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const { addToast } = useToast();

  const load = () => {
    adminApi.listPlans().then(setItems).catch((err) => addToast(err.message, 'error'));
  };

  useEffect(load, []);

  const openNew = () => {
    setEditing('new');
    setForm({ ...emptyForm, displayOrder: items.length + 1 });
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
      planCode: item.planCode || '',
      name: item.name || '',
      monthlyPrice: (item.monthlyPrice || '').replace(/^\?/, '₹'),
      yearlyPrice: (item.yearlyPrice || '').replace(/^\?/, '₹'),
      monthlyPeriod: item.monthlyPeriod || '/month',
      yearlyPeriod: item.yearlyPeriod || '/year',
      tagline: item.tagline || '',
      recommended: Boolean(item.recommended),
      ctaLabel: item.ctaLabel || '',
      highlights: highlights.length > 0 ? highlights : [''],
      scope: item.scope || '',
      limitsText: item.limitsText || '',
      taxText: item.taxText || '',
      displayOrder: item.displayOrder ?? 1,
      active: Boolean(item.active),
    });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    const autoCode =
      form.planCode.trim() ||
      form.name
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '_')
        .replace(/(^_|_$)/g, '');
    const payload = {
      planCode: autoCode,
      name: form.name.trim(),
      monthlyPrice: form.monthlyPrice.trim(),
      yearlyPrice: form.yearlyPrice.trim(),
      monthlyPeriod: form.monthlyPeriod.trim() || '/month',
      yearlyPeriod: form.yearlyPeriod.trim() || '/year',
      tagline: form.tagline.trim(),
      recommended: Boolean(form.recommended),
      ctaLabel: form.ctaLabel.trim() || 'Start 7-Day Free Trial',
      highlightsJson: JSON.stringify(
        (form.highlights || []).map((s) => s.trim()).filter(Boolean)
      ),
      scope: form.scope.trim() || 'Hotel & Restaurant',
      limitsText: form.limitsText.trim() || 'Standard limits',
      taxText: form.taxText.trim() || 'GST applicable as per billing rules',
      displayOrder: Number(form.displayOrder) || 1,
      active: Boolean(form.active),
    };
    try {
      if (editing === 'new') {
        await adminApi.createPlan(payload);
        addToast('Pricing plan created');
      } else {
        await adminApi.updatePlan(editing, payload);
        addToast('Pricing plan updated');
      }
      setEditing(null);
      load();
    } catch (err) {
      addToast(err.message, 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Delete plan "${name}"?`)) return;
    try {
      await adminApi.deletePlan(id);
      addToast('Plan deleted');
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
            <CreditCard className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-lg font-extrabold text-[#0F172A]">Pricing Plans</h2>
            <p className="text-xs text-[#64748B]">
              Control subscription tiers, monthly/yearly pricing, highlights, and recommended badge
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={openNew}
          className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#4338CA] to-[#6366F1] px-4 py-2.5 text-xs font-bold text-white shadow-md hover:brightness-110 cursor-pointer"
        >
          <Plus className="h-4 w-4" /> Add Plan
        </button>
      </div>

      <div className="grid grid-cols-2 xl:grid-cols-4 gap-2.5 sm:gap-5 items-stretch">
        {items.map((p) => {
          let highlights = [];
          try {
            highlights = JSON.parse(p.highlightsJson || '[]');
          } catch {
            highlights = [];
          }
          const formatPrice = (val) => (val ? String(val).replace(/^\?/, '₹') : '—');
          const PlanIcon = planIcons[p.planCode] || CreditCard;

          return (
            <div
              key={p.id}
              className={`group relative overflow-hidden rounded-2xl border bg-white p-2.5 sm:p-5 flex flex-col justify-between gap-2.5 sm:gap-4 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg ${p.recommended
                ? 'border-[#8B5CF6] ring-2 ring-[#8B5CF6]/25 bg-gradient-to-b from-[#F5F3FF] to-white shadow-md'
                : 'border-[#E2E8F0] shadow-2xs hover:border-[#A5B4FC]'
                }`}
            >
              {/* Top Accent Bar */}
              <div
                className={`absolute inset-x-0 top-0 h-1.5 ${p.recommended
                  ? 'bg-gradient-to-r from-[#4338CA] via-[#8B5CF6] to-[#7C3AED]'
                  : 'bg-gradient-to-r from-[#E0E7FF] via-[#C7D2FE] to-[#E0E7FF]'
                  }`}
              />

              <div className="space-y-2.5 sm:space-y-3.5 pt-1">
                <div className="flex items-start justify-between gap-1.5 sm:gap-2">
                  <div className="flex h-8 w-8 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#EEF2FF] to-[#E0E7FF] border border-[#C7D2FE] text-[#4338CA]">
                    <PlanIcon className="h-4 w-4 sm:h-5 sm:w-5" />
                  </div>
                  <div className="flex flex-wrap items-center justify-end gap-1">
                    {p.recommended && (
                      <span className="inline-flex items-center gap-0.5 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#D97706] px-1.5 sm:px-2.5 py-0.5 text-[9px] sm:text-[10px] font-extrabold text-white shadow-2xs">
                        <Star className="h-2.5 w-2.5 fill-white text-white" /> <span className="hidden sm:inline">Recommended</span><span className="sm:hidden">Top</span>
                      </span>
                    )}
                    <span className={`rounded-full px-1.5 sm:px-2.5 py-0.5 text-[9px] sm:text-[10px] font-bold ${p.active ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-stone-100 text-stone-500'}`}>
                      {p.active ? 'ACTIVE' : 'HIDDEN'}
                    </span>
                  </div>
                </div>

                <div>
                  <h3 className="text-xs sm:text-base font-extrabold text-[#0F172A] leading-snug line-clamp-1">{p.name}</h3>
                  <p className="text-[11px] sm:text-xs text-[#64748B] mt-0.5 sm:mt-1 line-clamp-2 min-h-[1.75rem] sm:min-h-[2rem]">{p.tagline}</p>
                </div>

                <div className="grid grid-cols-2 divide-x divide-[#C7D2FE]/70 rounded-xl border border-[#C7D2FE]/80 bg-gradient-to-r from-[#EEF2FF]/70 via-[#F8FAFC] to-[#EEF2FF]/50 py-1.5 sm:py-2 px-1 sm:px-1.5 text-center">
                  <div className="px-1 sm:px-2 min-w-0">
                    <p className="text-[8px] sm:text-[9px] font-bold uppercase tracking-wider text-[#6366F1]">Monthly</p>
                    <div className="mt-0.5 flex flex-col sm:flex-row items-center justify-center sm:gap-1">
                      <span className="text-xs sm:text-sm font-extrabold text-[#4338CA]">{formatPrice(p.monthlyPrice)}</span>
                      <span className="text-[9px] sm:text-[10px] font-medium text-[#64748B] truncate max-w-full">{p.monthlyPeriod}</span>
                    </div>
                  </div>
                  <div className="px-1 sm:px-2 min-w-0">
                    <p className="text-[8px] sm:text-[9px] font-bold uppercase tracking-wider text-[#64748B]">Yearly</p>
                    <div className="mt-0.5 flex flex-col sm:flex-row items-center justify-center sm:gap-1">
                      <span className="text-xs sm:text-sm font-extrabold text-[#0F172A]">{formatPrice(p.yearlyPrice)}</span>
                      <span className="text-[9px] sm:text-[10px] font-medium text-[#64748B] truncate max-w-full">{p.yearlyPeriod}</span>
                    </div>
                  </div>
                </div>

                {highlights.length > 0 && (
                  <ul className="space-y-1 sm:space-y-1.5 text-[10px] sm:text-[11px] text-[#475569]">
                    {highlights.slice(0, 4).map((h, idx) => (
                      <li key={idx} className="flex items-center gap-1 sm:gap-1.5">
                        <Check className="h-3 w-3 sm:h-3.5 sm:w-3.5 shrink-0 text-[#10B981]" />
                        <span className="truncate">{h}</span>
                      </li>
                    ))}
                    {highlights.length > 4 && (
                      <li className="text-[9px] sm:text-[10px] font-bold text-[#6366F1] pl-4 sm:pl-5">
                        +{highlights.length - 4} more features
                      </li>
                    )}
                  </ul>
                )}
              </div>

              <div className="flex items-center justify-between gap-1 border-t border-[#E2E8F0] pt-2.5 sm:pt-3 text-xs">
                <span className="hidden sm:inline font-mono text-[11px] text-[#64748B] truncate">
                  #{p.displayOrder} · {p.planCode}
                </span>
                <div className="flex w-full sm:w-auto items-center justify-between sm:justify-end shrink-0 gap-1.5">
                  <button
                    type="button"
                    onClick={() => openEdit(p)}
                    className="inline-flex flex-1 sm:flex-initial items-center justify-center gap-1 rounded-xl border border-[#C7D2FE] bg-[#EEF2FF] px-2.5 sm:px-3 py-1.5 text-[11px] sm:text-xs font-bold text-[#4338CA] hover:bg-[#E0E7FF] transition cursor-pointer"
                  >
                    <Pencil className="h-3 w-3" /> Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(p.id, p.name)}
                    className="rounded-xl border border-red-100 bg-red-50/70 p-1.5 text-red-600 hover:bg-red-100 transition cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {editing !== null && (
        <AdminModal
          title={editing === 'new' ? 'Add Pricing Plan' : 'Edit Pricing Plan'}
          maxWidth="max-w-lg"
          onClose={() => setEditing(null)}
          onSubmit={handleSave}
          footer={
            <>
              <button type="button" onClick={() => setEditing(null)} className="rounded-xl border border-[#E2E8F0] bg-white px-4 py-2 text-xs font-semibold text-[#475569] hover:bg-[#F8FAFC] cursor-pointer">
                Cancel
              </button>
              <button type="submit" disabled={saving} className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#4338CA] to-[#6366F1] px-5 py-2 text-xs font-semibold text-white shadow-sm hover:brightness-110 disabled:opacity-60 cursor-pointer">
                <Save className="h-3.5 w-3.5" /> {saving ? 'Saving...' : 'Save Plan'}
              </button>
            </>
          }
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs">
            <div className="sm:col-span-2">
              <label className="block font-bold uppercase text-[#64748B] mb-1">Plan Name *</label>
              <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. Single Hotel" className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2 text-sm font-semibold text-[#0F172A] focus:border-[#6366F1] focus:bg-white focus:outline-none" />
            </div>
            <div>
              <label className="block font-bold uppercase text-[#64748B] mb-1">Monthly Price *</label>
              <input required value={form.monthlyPrice} onChange={(e) => setForm({ ...form, monthlyPrice: e.target.value })} placeholder="₹999" className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2 text-sm font-semibold text-[#4338CA] focus:border-[#6366F1] focus:bg-white focus:outline-none" />
            </div>
            <div>
              <label className="block font-bold uppercase text-[#64748B] mb-1">Yearly Price *</label>
              <input required value={form.yearlyPrice} onChange={(e) => setForm({ ...form, yearlyPrice: e.target.value })} placeholder="₹9,999" className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2 text-sm font-semibold text-[#0F172A] focus:border-[#6366F1] focus:bg-white focus:outline-none" />
            </div>
            <div className="sm:col-span-2">
              <label className="block font-bold uppercase text-[#64748B] mb-1">Tagline *</label>
              <input required value={form.tagline} onChange={(e) => setForm({ ...form, tagline: e.target.value })} placeholder="Short plan description..." className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2 text-sm text-[#0F172A] focus:border-[#6366F1] focus:bg-white focus:outline-none" />
            </div>
            <div className="sm:col-span-2 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3.5">
              <HighlightsEditor
                label="Plan Features / Highlights"
                items={form.highlights || []}
                onChange={(next) => setForm({ ...form, highlights: next })}
                placeholder="e.g. Full Hotel POS, Tables & KOT"
              />
            </div>
            <label className="flex items-center gap-2 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2.5 font-semibold text-[#0F172A] cursor-pointer">
              <input type="checkbox" checked={form.recommended} onChange={(e) => setForm({ ...form, recommended: e.target.checked })} />
              Recommended Plan
            </label>
            <label className="flex items-center gap-2 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2.5 font-semibold text-[#0F172A] cursor-pointer">
              <input type="checkbox" checked={form.active} onChange={(e) => setForm({ ...form, active: e.target.checked })} />
              Active (visible on site)
            </label>
          </div>
        </AdminModal>
      )}
    </div>
  );
}
