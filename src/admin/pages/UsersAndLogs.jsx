import { useEffect, useState } from 'react';
import { Trash2, Shield, Activity, Power, Users, Globe, Mail } from 'lucide-react';
import { adminApi } from '../services/adminApi';
import { useToast } from '../components/ToastContext';

const ROLE_BADGE = {
  SUPER_ADMIN: 'border-amber-300 bg-gradient-to-r from-[#EEF2FF] to-[#E0E7FF] text-[#4338CA]',
  ADMIN: 'border-sky-200 bg-sky-50 text-sky-800',
  EDITOR: 'border-stone-200 bg-stone-100 text-stone-700',
};

export default function UsersAndLogs() {
  const [users, setUsers] = useState([]);
  const [logs, setLogs] = useState([]);
  const [events, setEvents] = useState([]);
  const { addToast } = useToast();

  const load = () => {
    adminApi.listUsers().then(setUsers).catch((err) => addToast(err.message, 'error'));
    adminApi.listAuditLogs().then(setLogs).catch(() => {});
    adminApi.listEvents().then((ev) => setEvents((ev || []).slice(0, 50))).catch(() => {});
  };

  useEffect(load, []);

  const handleToggle = async (id) => {
    try {
      await adminApi.toggleUserActive(id);
      addToast('User status updated');
      load();
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this admin user?')) return;
    try {
      await adminApi.deleteUser(id);
      addToast('User deleted');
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
            <Users className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-lg font-extrabold text-[#0F172A]">Admin Users &amp; Activity Logs</h2>
            <p className="text-xs text-[#64748B]">
              Role-based access control, audit trail, and visitor page events
            </p>
          </div>
        </div>
      </div>

      {/* Authorized Admins */}
      <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3.5 mb-4">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#EEF2FF] text-[#6366F1]">
              <Shield className="h-4 w-4" />
            </div>
            <h3 className="text-sm font-extrabold text-[#0F172A]">Authorized Admins</h3>
          </div>
          <span className="rounded-full bg-[#EEF2FF] border border-[#C7D2FE] px-2.5 py-0.5 text-[11px] font-bold text-[#4338CA]">
            {users.length} {users.length === 1 ? 'account' : 'accounts'}
          </span>
        </div>

        <div className="space-y-2.5">
          {users.map((u) => {
            const initials = (u.fullName || 'A')
              .split(' ')
              .map((p) => p[0])
              .slice(0, 2)
              .join('')
              .toUpperCase();
            const roleClass = ROLE_BADGE[u.role] || ROLE_BADGE.EDITOR;

            return (
              <div
                key={u.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3 text-xs transition hover:border-[#A5B4FC]"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#4338CA] to-[#D97706] text-[11px] font-extrabold text-white shadow-2xs">
                    {initials}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm text-[#0F172A]">{u.fullName}</span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[9px] font-bold ${
                          u.active
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : 'bg-red-50 text-red-600 border border-red-200'
                        }`}
                      >
                        {u.active ? 'ACTIVE' : 'DISABLED'}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#64748B] flex items-center gap-1 mt-0.5">
                      <Mail className="h-3 w-3 text-[#6366F1]" /> {u.email}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className={`rounded-full border px-3 py-1 text-[10px] font-extrabold ${roleClass}`}>
                    {u.role}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleToggle(u.id)}
                    title={u.active ? 'Disable user' : 'Enable user'}
                    className="rounded-xl border border-[#E2E8F0] bg-white p-2 text-[#475569] hover:border-transparent hover:bg-gradient-to-br hover:from-[#4F46E5] hover:to-[#7C3AED] hover:text-white hover:shadow-md hover:shadow-indigo-500/25 transition-all duration-200 cursor-pointer"
                  >
                    <Power className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(u.id)}
                    title="Delete user"
                    className="rounded-xl border border-red-200 bg-red-50 p-2 text-red-600 hover:border-transparent hover:bg-gradient-to-br hover:from-[#F43F5E] hover:to-[#E11D48] hover:text-white hover:shadow-md hover:shadow-rose-500/30 transition-all duration-200 cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Audit Logs & Page Events */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3.5 mb-4">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#EEF2FF] text-[#6366F1]">
                <Activity className="h-4 w-4" />
              </div>
              <h3 className="text-sm font-extrabold text-[#0F172A]">Audit Activity History</h3>
            </div>
            <span className="text-[11px] font-semibold text-[#64748B]">{logs.length} entries</span>
          </div>

          <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
            {logs.length === 0 ? (
              <p className="text-xs text-[#64748B] py-8 text-center">No audit logs yet.</p>
            ) : (
              logs.map((l) => (
                <div
                  key={l.id}
                  className="flex items-start justify-between gap-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] px-3.5 py-2.5 text-xs"
                >
                  <div className="space-y-0.5 min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="rounded-md bg-[#4338CA]/10 px-2 py-0.5 text-[10px] font-extrabold text-[#4338CA]">
                        {l.action}
                      </span>
                      <span className="rounded-md bg-[#E0E7FF] px-1.5 py-0.5 text-[10px] font-bold text-[#64748B]">
                        {l.targetType}
                      </span>
                    </div>
                    <p className="text-[#475569] leading-relaxed">{l.details}</p>
                  </div>
                  <span className="shrink-0 text-[11px] font-semibold text-[#64748B]">{l.actorEmail}</span>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3.5 mb-4">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#EEF2FF] text-[#6366F1]">
                <Globe className="h-4 w-4" />
              </div>
              <h3 className="text-sm font-extrabold text-[#0F172A]">Recent Website Page Events</h3>
            </div>
            <span className="text-[11px] font-semibold text-[#64748B]">Latest {events.length}</span>
          </div>

          <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
            {events.length === 0 ? (
              <p className="text-xs text-[#64748B] py-8 text-center">No visitor events yet.</p>
            ) : (
              events.map((ev) => (
                <div
                  key={ev.id}
                  className="flex items-center justify-between gap-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] px-3.5 py-2.5 text-xs"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="rounded-md bg-emerald-50 border border-emerald-200 px-2 py-0.5 text-[10px] font-extrabold text-emerald-700">
                      {ev.eventType}
                    </span>
                    <span className="font-mono text-[11px] font-semibold text-[#0F172A] truncate">
                      {ev.pagePath}
                    </span>
                  </div>
                  <span className="shrink-0 text-[11px] text-[#64748B]">
                    {ev.createdAt ? new Date(ev.createdAt).toLocaleString() : ''}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
