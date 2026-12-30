import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, Save, CheckCircle2, DownloadCloud, Monitor, Calendar, HardDrive, Link as LinkIcon } from 'lucide-react';
import { adminApi } from '../services/adminApi';
import { useToast } from '../components/ToastContext';
import AdminModal from '../components/AdminModal';

const emptyForm = {
  platform: 'windows',
  productName: 'Aajaika Desktop',
  version: '',
  installerFileName: '',
  downloadUrl: '',
  fileSize: '',
  sha256: '',
  releaseDate: new Date().toISOString().slice(0, 10),
  releaseNotes: '',
  latest: true,
};

export default function ReleasesManager() {
  const [items, setItems] = useState([]);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const { addToast } = useToast();

  const load = () => {
    adminApi.listReleases().then(setItems).catch((err) => addToast(err.message, 'error'));
  };

  useEffect(load, []);

  const openNew = () => {
    setEditing('new');
    setForm(emptyForm);
  };

  const openEdit = (r) => {
    setEditing(r.id);
    setForm({
      platform: r.platform || 'windows',
      productName: r.productName || 'Aajaika Desktop',
      version: r.version || '',
      installerFileName: r.installerFileName || '',
      downloadUrl: r.downloadUrl || '',
      fileSize: r.fileSize || '',
      sha256: r.sha256 || '',
      releaseDate: r.releaseDate || new Date().toISOString().slice(0, 10),
      releaseNotes: r.releaseNotes || '',
      latest: Boolean(r.latest),
    });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    const derivedFileName =
      form.installerFileName.trim() ||
      form.downloadUrl.trim().split('/').pop() ||
      `Aajaika-Setup-${form.version.trim()}.exe`;
    const safeSha =
      form.sha256.trim().length === 64
        ? form.sha256.trim()
        : '0'.repeat(64);
    try {
      if (editing === 'new') {
        await adminApi.publishRelease({
          ...form,
          productName: form.productName.trim() || 'Aajaika Desktop',
          installerFileName: derivedFileName,
          sha256: safeSha,
          latest: Boolean(form.latest),
        });
        addToast(`Published v${form.version}`);
      } else {
        await adminApi.updateRelease(editing, {
          productName: form.productName.trim() || 'Aajaika Desktop',
          version: form.version,
          installerFileName: derivedFileName,
          downloadUrl: form.downloadUrl,
          fileSize: form.fileSize,
          sha256: safeSha,
          releaseDate: form.releaseDate,
          releaseNotes: form.releaseNotes,
          latest: Boolean(form.latest),
        });
        addToast(`Updated v${form.version}`);
      }
      setEditing(null);
      load();
    } catch (err) {
      addToast(err.message, 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id, version) => {
    if (!window.confirm(`Delete release v${version}?`)) return;
    try {
      await adminApi.deleteRelease(id);
      addToast('Release deleted');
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
            <DownloadCloud className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-lg font-extrabold text-[#0F172A]">Releases &amp; Desktop Installers</h2>
            <p className="text-xs text-[#64748B]">
              Publish Windows/macOS/Linux installers and update the Download page
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={openNew}
          className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#4338CA] to-[#6366F1] px-4 py-2.5 text-xs font-bold text-white shadow-md hover:brightness-110 cursor-pointer"
        >
          <Plus className="h-4 w-4" /> Publish Release
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 items-stretch">
        {items.map((r) => (
          <div
            key={r.id}
            className={`group relative flex flex-col justify-between gap-4 overflow-hidden rounded-2xl border bg-white p-5 transition-all duration-200 hover:shadow-md ${
              r.latest ? 'border-[#A5B4FC] shadow-sm' : 'border-[#E2E8F0] shadow-2xs'
            }`}
          >
            <div
              className={`absolute inset-x-0 top-0 h-1 ${
                r.latest
                  ? 'bg-gradient-to-r from-[#4338CA] via-[#8B5CF6] to-[#10B981]'
                  : 'bg-gradient-to-r from-[#E0E7FF] via-[#C7D2FE] to-[#E0E7FF]'
              }`}
            />

            <div className="space-y-3.5 pt-1">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3 min-w-0">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#C7D2FE] bg-[#EEF2FF] text-[#4338CA]">
                    <Monitor className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-base font-extrabold text-[#0F172A]">
                        {r.productName} v{r.version}
                      </span>
                      <span className="rounded-full bg-[#EEF2FF] border border-[#C7D2FE] px-2.5 py-0.5 text-[10px] font-bold uppercase text-[#4F46E5]">
                        {r.platform}
                      </span>
                      {r.latest && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-[10px] font-bold text-emerald-700">
                          <CheckCircle2 className="h-3 w-3" /> Latest Build
                        </span>
                      )}
                    </div>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-[#64748B] mt-1.5">
                      <span className="inline-flex items-center gap-1 font-mono font-semibold text-[#475569]">
                        {r.installerFileName}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <HardDrive className="h-3 w-3 text-[#6366F1]" /> {r.fileSize}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3 w-3 text-[#6366F1]" /> {r.releaseDate}
                      </span>
                      {r.downloadUrl && (
                        <a
                          href={r.downloadUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 font-semibold text-[#6366F1] hover:underline"
                        >
                          <LinkIcon className="h-3 w-3" /> Installer Link
                        </a>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex shrink-0 gap-1.5">
                  <button
                    type="button"
                    onClick={() => openEdit(r)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#C7D2FE] bg-[#EEF2FF] px-3 py-1.5 text-xs font-bold text-[#4338CA] hover:bg-[#E0E7FF] transition cursor-pointer"
                  >
                    <Pencil className="h-3.5 w-3.5" /> Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(r.id, r.version)}
                    className="rounded-xl border border-red-100 bg-red-50/70 p-1.5 text-red-600 hover:bg-red-100 transition cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {r.releaseNotes && (
                <div className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3.5 text-xs text-[#475569] whitespace-pre-line leading-relaxed">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#6366F1] mb-1">
                    Release Notes
                  </p>
                  {r.releaseNotes}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {editing !== null && (
        <AdminModal
          title={editing === 'new' ? 'Publish New Release' : 'Edit Release'}
          maxWidth="max-w-lg"
          onClose={() => setEditing(null)}
          onSubmit={handleSave}
          footer={
            <>
              <button type="button" onClick={() => setEditing(null)} className="rounded-xl border border-[#E2E8F0] bg-white px-4 py-2 text-xs font-semibold text-[#475569] hover:bg-[#F8FAFC] cursor-pointer">
                Cancel
              </button>
              <button type="submit" disabled={saving} className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#4338CA] to-[#6366F1] px-5 py-2 text-xs font-semibold text-white shadow-sm hover:brightness-110 disabled:opacity-60 cursor-pointer">
                <Save className="h-3.5 w-3.5" /> {saving ? 'Saving...' : 'Save Release'}
              </button>
            </>
          }
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs">
            <div>
              <label className="block font-bold uppercase text-[#64748B] mb-1">Platform *</label>
              <select disabled={editing !== 'new'} value={form.platform} onChange={(e) => setForm({ ...form, platform: e.target.value })} className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm text-[#0F172A] disabled:bg-stone-100 focus:border-[#6366F1] focus:outline-none">
                <option value="windows">windows</option>
                <option value="macos">macos</option>
                <option value="linux">linux</option>
              </select>
            </div>
            <div>
              <label className="block font-bold uppercase text-[#64748B] mb-1">Version *</label>
              <input required value={form.version} onChange={(e) => setForm({ ...form, version: e.target.value })} placeholder="2.5.0" className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm font-semibold text-[#0F172A] focus:border-[#6366F1] focus:bg-white focus:outline-none" />
            </div>
            <div>
              <label className="block font-bold uppercase text-[#64748B] mb-1">Release Date *</label>
              <input required type="date" value={form.releaseDate} onChange={(e) => setForm({ ...form, releaseDate: e.target.value })} className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm text-[#0F172A] focus:border-[#6366F1] focus:bg-white focus:outline-none" />
            </div>
            <div>
              <label className="block font-bold uppercase text-[#64748B] mb-1">File Size *</label>
              <input required value={form.fileSize} onChange={(e) => setForm({ ...form, fileSize: e.target.value })} placeholder="86.1 MB" className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm text-[#0F172A] focus:border-[#6366F1] focus:bg-white focus:outline-none" />
            </div>
            <div className="sm:col-span-2">
              <label className="block font-bold uppercase text-[#64748B] mb-1">Download URL *</label>
              <input required value={form.downloadUrl} onChange={(e) => setForm({ ...form, downloadUrl: e.target.value })} placeholder="https://downloads.aajaika.com/windows/Aajaika-Setup-2.5.0.exe" className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm text-[#0F172A] focus:border-[#6366F1] focus:bg-white focus:outline-none" />
            </div>
            <div className="sm:col-span-2">
              <label className="block font-bold uppercase text-[#64748B] mb-1">Release Notes *</label>
              <textarea required rows={4} value={form.releaseNotes} onChange={(e) => setForm({ ...form, releaseNotes: e.target.value })} className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm leading-relaxed text-[#0F172A] focus:border-[#6366F1] focus:bg-white focus:outline-none" />
            </div>
            <label className="flex items-center gap-2 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2.5 font-semibold text-[#0F172A] sm:col-span-2 cursor-pointer">
              <input type="checkbox" checked={form.latest} onChange={(e) => setForm({ ...form, latest: e.target.checked })} />
              Mark as Latest Release for this platform
            </label>
          </div>
        </AdminModal>
      )}
    </div>
  );
}
