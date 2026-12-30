import { useEffect, useState } from 'react';
import { Save } from 'lucide-react';
import { adminApi } from '../services/adminApi';
import { useToast } from '../components/ToastContext';

const pageConfigs = {
  home: {
    heading: 'Home Page CMS',
    sub: 'Edit Home Hero heading, subtitle, CTA buttons and trust highlights',
    keys: ['home'],
  },
  about: {
    heading: 'About Us Page CMS',
    sub: 'Edit About Us Hero, Who We Are, Mission, Vision & Commitment',
    keys: ['about'],
  },
  'contact-info': {
    heading: 'Contact & Concierge Info CMS',
    sub: 'Edit Phone, Sales/Info Emails, Pune Office Address & Working Hours',
    keys: ['contact-info'],
  },
  legal: {
    heading: 'Legal Pages CMS',
    sub: 'Edit Privacy Policy, Terms of Service & Software License',
    keys: ['privacy', 'terms', 'license'],
  },
  settings: {
    heading: 'General Brand, SEO & Footer Settings',
    sub: 'Edit Brand Name, Logo URL, Support Emails, WhatsApp & Maintenance Mode',
    keys: ['settings'],
  },
};

export default function PagesCms({ sectionKey }) {
  const cfg = pageConfigs[sectionKey] || pageConfigs.home;
  const [activeKey, setActiveKey] = useState(cfg.keys[0]);
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [fields, setFields] = useState({});
  const [saving, setSaving] = useState(false);
  const { addToast } = useToast();

  useEffect(() => {
    setActiveKey(cfg.keys[0]);
  }, [sectionKey]);

  useEffect(() => {
    adminApi
      .getPage(activeKey)
      .then((res) => {
        setTitle(res.title || '');
        setSubtitle(res.subtitle || '');
        try {
          setFields(JSON.parse(res.payloadJson || '{}'));
        } catch {
          setFields({});
        }
      })
      .catch(() => {
        setTitle('');
        setSubtitle('');
        setFields({});
      });
  }, [activeKey]);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await adminApi.upsertPage(activeKey, {
        title,
        subtitle,
        payloadJson: JSON.stringify(fields),
      });
      addToast(`Saved "${activeKey}" content to SQL Server`);
    } catch (err) {
      addToast(err.message, 'error');
    } finally {
      setSaving(false);
    }
  };

  const updateField = (k, val) => setFields((prev) => ({ ...prev, [k]: val }));

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold font-display">{cfg.heading}</h2>
          <p className="text-xs text-[#64748B]">{cfg.sub}</p>
        </div>

        {cfg.keys.length > 1 && (
          <div className="flex gap-2">
            {cfg.keys.map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => setActiveKey(k)}
                className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold uppercase cursor-pointer ${activeKey === k ? 'bg-[#4338CA] text-white' : 'bg-white border border-[#E2E8F0] text-[#475569]'
                  }`}
              >
                {k}
              </button>
            ))}
          </div>
        )}
      </div>

      <form onSubmit={handleSave} className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-2xs space-y-4">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-[#64748B] mb-1">
            Main Heading / Page Title *
          </label>
          <input
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2.5 text-sm text-[#0F172A]"
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-[#64748B] mb-1">
            Subtitle / Description
          </label>
          <textarea
            rows={2}
            value={subtitle}
            onChange={(e) => setSubtitle(e.target.value)}
            className="w-full rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2.5 text-sm text-[#0F172A]"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[#E2E8F0] dark:border-white/10">
          {Object.entries(fields).map(([key, val]) => {
            if (typeof val === 'boolean') {
              return (
                <label key={key} className="flex items-center gap-2 text-sm font-semibold pt-2">
                  <input
                    type="checkbox"
                    checked={val}
                    onChange={(e) => updateField(key, e.target.checked)}
                  />
                  {key}
                </label>
              );
            }
            if (Array.isArray(val)) {
              return (
                <div key={key} className="sm:col-span-2">
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#64748B] mb-1">
                    {key} (comma-separated)
                  </label>
                  <input
                    value={val.join(', ')}
                    onChange={(e) =>
                      updateField(
                        key,
                        e.target.value.split(',').map((s) => s.trim()).filter(Boolean)
                      )
                    }
                    className="w-full rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2 text-sm text-[#0F172A]"
                  />
                </div>
              );
            }
            return (
              <div key={key} className={String(val).length > 80 ? 'sm:col-span-2' : ''}>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#64748B] mb-1">
                  {key}
                </label>
                {String(val).length > 80 ? (
                  <textarea
                    rows={3}
                    value={String(val)}
                    onChange={(e) => updateField(key, e.target.value)}
                    className="w-full rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2 text-sm text-[#0F172A]"
                  />
                ) : (
                  <input
                    value={String(val)}
                    onChange={(e) => updateField(key, e.target.value)}
                    className="w-full rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2 text-sm text-[#0F172A]"
                  />
                )}
              </div>
            );
          })}
        </div>

        <div className="pt-4 flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#4338CA] to-[#6366F1] px-6 py-2.5 text-sm font-semibold text-white shadow-md hover:brightness-110 disabled:opacity-60 cursor-pointer"
          >
            <Save className="h-4 w-4" />
            {saving ? 'Saving...' : 'Save & Publish'}
          </button>
        </div>
      </form>
    </div>
  );
}
