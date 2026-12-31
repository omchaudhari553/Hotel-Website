import { useEffect, useState } from 'react';
import { Trash2, Eye, Save, MessageSquare, Mail, Phone, Building2, Calendar, RefreshCw } from 'lucide-react';
import { adminApi } from '../services/adminApi';
import { useToast } from '../components/ToastContext';
import AdminModal from '../components/AdminModal';

const STATUSES = ['', 'NEW', 'IN_REVIEW', 'CONTACTED', 'CLOSED'];

const STATUS_BADGE = {
  NEW: 'border-amber-200 bg-amber-50 text-amber-800',
  IN_REVIEW: 'border-sky-200 bg-sky-50 text-sky-800',
  CONTACTED: 'border-violet-200 bg-violet-50 text-violet-800',
  CLOSED: 'border-emerald-200 bg-emerald-50 text-emerald-800',
};

export default function EnquiriesManager() {
  const [items, setItems] = useState([]);
  const [statusFilter, setStatusFilter] = useState('');
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState(null);
  const [editStatus, setEditStatus] = useState('NEW');
  const [editNotes, setEditNotes] = useState('');
  const [saving, setSaving] = useState(false);
  const { addToast } = useToast();

  const load = async () => {
    setLoading(true);
    try {
      const data = await adminApi.listEnquiries({ status: statusFilter, page, size: 15 });
      setItems(data?.content || []);
      setTotalPages(data?.totalPages || 0);
    } catch (err) {
      addToast(err.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, [statusFilter, page]);

  const openModal = (item) => {
    setSelected(item);
    setEditStatus(item.status || 'NEW');
    setEditNotes(item.adminNotes || '');
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    if (!selected) return;
    setSaving(true);
    try {
      await adminApi.updateEnquiry(selected.id, {
        status: editStatus,
        adminNotes: editNotes,
      });
      addToast(`Enquiry ${selected.referenceId} updated`);
      setSelected(null);
      load();
    } catch (err) {
      addToast(err.message, 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id, refId) => {
    if (!window.confirm(`Delete enquiry ${refId}?`)) return;
    try {
      await adminApi.deleteEnquiry(id);
      addToast('Enquiry deleted');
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
            <MessageSquare className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-lg font-extrabold text-[#0F172A]">Enquiries &amp; Demo Leads</h2>
            <p className="text-xs text-[#64748B]">
              Review contact submissions, update follow-up status, and add internal notes
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={load}
          disabled={loading}
          className="inline-flex items-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2 text-xs font-semibold text-[#4338CA] shadow-2xs hover:bg-[#EEF2FF] cursor-pointer"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
          Refresh
        </button>
      </div>

      {/* Filter Pills */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E2E8F0] bg-white px-4 py-3 shadow-2xs">
        <div className="flex flex-wrap gap-1.5">
          {STATUSES.map((s) => (
            <button
              key={s || 'ALL'}
              type="button"
              onClick={() => {
                setStatusFilter(s);
                setPage(0);
              }}
              className={`rounded-xl px-3.5 py-1.5 text-xs font-bold transition cursor-pointer ${
                statusFilter === s
                  ? 'bg-gradient-to-r from-[#4338CA] to-[#6366F1] text-white shadow-xs'
                  : 'bg-[#F8FAFC] border border-[#E2E8F0] text-[#475569] hover:bg-[#EEF2FF]'
              }`}
            >
              {s ? s.replace('_', ' ') : 'ALL LEADS'}
            </button>
          ))}
        </div>
        <span className="text-xs font-semibold text-[#64748B]">
          Showing {items.length} {items.length === 1 ? 'enquiry' : 'enquiries'}
        </span>
      </div>

      {/* Mobile Card List (zero horizontal scroll) */}
      <div className="md:hidden overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-sm divide-y divide-[#E2E8F0]">
        {items.length === 0 ? (
          <div className="px-4 py-12 text-center text-xs text-[#64748B]">
            <MessageSquare className="mx-auto h-8 w-8 text-[#D6D3D1] mb-2" />
            <p className="font-semibold">No enquiries found for this filter.</p>
          </div>
        ) : (
          items.map((item) => {
            const initials = (item.name || 'A')
              .split(' ')
              .map((p) => p[0])
              .slice(0, 2)
              .join('')
              .toUpperCase();
            const badgeClass = STATUS_BADGE[item.status] || 'border-[#C7D2FE] bg-[#EEF2FF] text-[#4F46E5]';

            return (
              <div key={item.id} className="p-4 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center rounded-lg border border-[#C7D2FE] bg-[#EEF2FF] px-2.5 py-1 font-mono text-[11px] font-bold text-[#4338CA]">
                    {item.referenceId}
                  </span>
                  <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[10px] font-extrabold tracking-wide ${badgeClass}`}>
                    {item.status}
                  </span>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#4338CA] to-[#D97706] text-[11px] font-extrabold text-white shadow-2xs">
                    {initials}
                  </div>
                  <div className="min-w-0 flex-1 space-y-1">
                    <p className="font-bold text-[#0F172A] text-sm truncate">{item.name}</p>
                    <p className="text-[11px] text-[#64748B] flex items-center gap-1.5 break-all">
                      <Mail className="h-3 w-3 shrink-0 text-[#6366F1]" />
                      <span>{item.email}</span>
                    </p>
                    {item.phone && (
                      <p className="text-[11px] text-[#64748B] flex items-center gap-1.5">
                        <Phone className="h-3 w-3 shrink-0 text-[#6366F1]" />
                        <span>{item.phone}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#F8FAFC] px-3 py-2 text-[11px] text-[#475569]">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-[#0F172A]">
                    <Building2 className="h-3.5 w-3.5 text-[#6366F1]" />
                    {item.businessName || '—'}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="rounded-md bg-[#E0E7FF] px-2 py-0.5 text-[10px] font-semibold text-[#4338CA]">
                      {item.enquiryType}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[#64748B]">
                      <Calendar className="h-3 w-3" />
                      {item.createdAt ? new Date(item.createdAt).toLocaleDateString() : ''}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-0.5">
                  <button
                    type="button"
                    onClick={() => openModal(item)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#C7D2FE] bg-[#EEF2FF] px-3 py-2 text-xs font-bold text-[#4338CA] hover:bg-[#E0E7FF] transition cursor-pointer"
                  >
                    <Eye className="h-3.5 w-3.5" /> Manage
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(item.id, item.referenceId)}
                    title="Delete enquiry"
                    className="inline-flex items-center justify-center rounded-xl border border-red-100 bg-red-50/70 px-3 py-2 text-red-600 hover:bg-red-100 transition cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Desktop Enquiries Table */}
      <div className="hidden md:block overflow-x-auto rounded-2xl border border-[#E2E8F0] bg-white shadow-sm">
        <table className="w-full min-w-[760px] text-left text-xs">
          <thead className="border-b border-[#E2E8F0] bg-gradient-to-r from-[#EEF2FF] to-[#F8FAFC] text-[11px] font-extrabold uppercase tracking-wider text-[#4338CA]">
            <tr>
              <th className="px-5 py-3.5">Reference</th>
              <th className="px-5 py-3.5">Contact</th>
              <th className="px-5 py-3.5">Business</th>
              <th className="px-5 py-3.5">Enquiry Type</th>
              <th className="px-5 py-3.5">Status</th>
              <th className="px-5 py-3.5">Date</th>
              <th className="px-5 py-3.5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E2E8F0]">
            {items.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-5 py-12 text-center text-[#64748B]">
                  <MessageSquare className="mx-auto h-8 w-8 text-[#D6D3D1] mb-2" />
                  <p className="font-semibold">No enquiries found for this filter.</p>
                </td>
              </tr>
            ) : (
              items.map((item) => {
                const initials = (item.name || 'A')
                  .split(' ')
                  .map((p) => p[0])
                  .slice(0, 2)
                  .join('')
                  .toUpperCase();
                const badgeClass = STATUS_BADGE[item.status] || 'border-[#C7D2FE] bg-[#EEF2FF] text-[#4F46E5]';

                return (
                  <tr key={item.id} className="transition-colors hover:bg-[#F8FAFC]">
                    <td className="px-5 py-4 whitespace-nowrap">
                      <span className="inline-flex items-center whitespace-nowrap rounded-lg border border-[#C7D2FE] bg-[#EEF2FF] px-2.5 py-1 font-mono text-[11px] font-bold text-[#4338CA]">
                        {item.referenceId}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#4338CA] to-[#D97706] text-[11px] font-extrabold text-white shadow-2xs">
                          {initials}
                        </div>
                        <div>
                          <p className="font-bold text-[#0F172A] text-sm">{item.name}</p>
                          <p className="text-[11px] text-[#64748B] flex flex-wrap items-center gap-2 mt-0.5">
                            <span className="inline-flex items-center gap-1">
                              <Mail className="h-3 w-3 text-[#6366F1]" /> {item.email}
                            </span>
                            {item.phone && (
                              <span className="inline-flex items-center gap-1">
                                <Phone className="h-3 w-3 text-[#6366F1]" /> {item.phone}
                              </span>
                            )}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <p className="font-bold text-[#0F172A] flex items-center gap-1.5">
                        <Building2 className="h-3.5 w-3.5 text-[#6366F1]" />
                        {item.businessName || '—'}
                      </p>
                      <p className="text-[11px] text-[#64748B] mt-0.5">{item.businessType}</p>
                    </td>
                    <td className="px-5 py-4 whitespace-nowrap">
                      <span className="inline-flex items-center whitespace-nowrap rounded-lg bg-[#E0E7FF] px-2.5 py-1 text-[11px] font-semibold text-[#475569]">
                        {item.enquiryType}
                      </span>
                    </td>
                    <td className="px-5 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center whitespace-nowrap rounded-full border px-2.5 py-0.5 text-[10px] font-extrabold tracking-wide ${badgeClass}`}>
                        {item.status}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-[#64748B] whitespace-nowrap">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5 text-[#94A3B8]" />
                        {item.createdAt ? new Date(item.createdAt).toLocaleDateString() : ''}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-right space-x-2 whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => openModal(item)}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-[#C7D2FE] bg-[#EEF2FF] px-3 py-1.5 text-xs font-bold text-[#4338CA] hover:bg-[#E0E7FF] transition cursor-pointer"
                      >
                        <Eye className="h-3.5 w-3.5" /> Manage
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(item.id, item.referenceId)}
                        title="Delete enquiry"
                        className="inline-flex items-center rounded-xl border border-red-100 bg-red-50/70 p-2 text-red-600 hover:bg-red-100 transition cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-end gap-2 text-xs">
          <button
            type="button"
            disabled={page === 0}
            onClick={() => setPage((p) => p - 1)}
            className="rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-1.5 font-semibold disabled:opacity-40 cursor-pointer"
          >
            Previous
          </button>
          <span className="font-semibold text-[#64748B]">
            Page {page + 1} of {totalPages}
          </span>
          <button
            type="button"
            disabled={page + 1 >= totalPages}
            onClick={() => setPage((p) => p + 1)}
            className="rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-1.5 font-semibold disabled:opacity-40 cursor-pointer"
          >
            Next
          </button>
        </div>
      )}

      {selected && (
        <AdminModal
          title={`Enquiry ${selected.referenceId}`}
          subtitle={`${selected.name} · ${selected.email}`}
          maxWidth="max-w-lg"
          onClose={() => setSelected(null)}
          onSubmit={handleUpdate}
          footer={
            <>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="rounded-xl border border-[#E2E8F0] bg-white px-4 py-2 text-xs font-semibold text-[#475569] hover:bg-[#F8FAFC] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#4338CA] to-[#6366F1] px-5 py-2 text-xs font-semibold text-white shadow-sm hover:brightness-110 disabled:opacity-60 cursor-pointer"
              >
                <Save className="h-3.5 w-3.5" /> {saving ? 'Saving...' : 'Save Update'}
              </button>
            </>
          }
        >
          <div className="rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] p-4 text-xs space-y-2">
            <div className="grid grid-cols-2 gap-2">
              <p><strong>Business:</strong> {selected.businessName || '—'} ({selected.businessType})</p>
              <p><strong>Phone:</strong> {selected.phone || '—'}</p>
            </div>
            <p><strong>Enquiry Type:</strong> {selected.enquiryType}</p>
            <div className="border-t border-[#E2E8F0] pt-2">
              <p className="font-bold text-[#4338CA] mb-1">Customer Message:</p>
              <p className="text-[#475569] whitespace-pre-wrap leading-relaxed">{selected.message}</p>
            </div>
          </div>

          <div className="space-y-3">
            <div>
              <label className="block text-xs font-bold uppercase text-[#64748B] mb-1">Status</label>
              <select
                value={editStatus}
                onChange={(e) => setEditStatus(e.target.value)}
                className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm focus:border-[#6366F1] focus:bg-white focus:outline-none"
              >
                {STATUSES.filter(Boolean).map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-[#64748B] mb-1">Admin Notes</label>
              <textarea
                rows={3}
                value={editNotes}
                onChange={(e) => setEditNotes(e.target.value)}
                placeholder="Internal follow-up notes..."
                className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm focus:border-[#6366F1] focus:bg-white focus:outline-none"
              />
            </div>
          </div>
        </AdminModal>
      )}
    </div>
  );
}
