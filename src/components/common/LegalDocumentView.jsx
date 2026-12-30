import { useState } from 'react';
import { ChevronDown, ChevronUp, Shield, FileText, Scale, PhoneCall } from 'lucide-react';
import PageContainer from '../layout/PageContainer';

export default function LegalDocumentView({ doc }) {
  const [openIdx, setOpenIdx] = useState(0);
  const sections = Array.isArray(doc?.sections) ? doc.sections : [];

  return (
    <div className="bg-[#FFFBF5] py-12 sm:py-16">
      <PageContainer className="max-w-4xl">
        <div className="rounded-3xl border border-[#E7E5E4] bg-white shadow-xl overflow-hidden">
          {/* Header */}
          <div className="border-b border-[#E7E5E4] bg-gradient-to-br from-[#FFF7ED] via-[#FFFBF5] to-white p-6 sm:p-8 space-y-3">
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-[#B45309]">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FED7AA] bg-[#FFF7ED] px-3 py-1">
                <Shield className="h-3.5 w-3.5" /> Version {doc.version || '1.0.0'}
              </span>
              <span className="rounded-full border border-[#E7E5E4] bg-white px-3 py-1 text-[#57534E]">
                Effective: {doc.effectiveDate || '2026-01-01'}
              </span>
              <span className="rounded-full border border-[#E7E5E4] bg-white px-3 py-1 text-[#57534E]">
                Updated: {doc.lastUpdatedDate || '2026-12-23'}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1C1917] font-display">
              {doc.title}
            </h1>
            <p className="text-xs sm:text-sm text-[#57534E]">
              Operated by <strong>{doc.companyName || 'Ajalkar Infotech India Pvt. Ltd.'}</strong> ·{' '}
              {doc.jurisdiction || 'Pune, Maharashtra, India'}
            </p>
          </div>

          {/* Accordion Sections */}
          <div className="p-6 sm:p-8 space-y-3">
            {sections.map((sec, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div
                  key={idx}
                  className={`rounded-2xl border transition ${
                    isOpen ? 'border-[#FDBA74] bg-[#FFFDF9] shadow-xs' : 'border-[#E7E5E4] bg-white'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${
                          isOpen ? 'bg-[#7C2D12] text-white' : 'bg-[#FFF7ED] text-[#B45309]'
                        }`}
                      >
                        {idx % 2 === 0 ? <FileText className="h-4 w-4" /> : <Scale className="h-4 w-4" />}
                      </span>
                      <span className="text-sm sm:text-base font-bold text-[#1C1917]">
                        {sec.heading}
                      </span>
                    </div>
                    {isOpen ? (
                      <ChevronUp className="h-4 w-4 shrink-0 text-[#7C2D12]" />
                    ) : (
                      <ChevronDown className="h-4 w-4 shrink-0 text-[#78716C]" />
                    )}
                  </button>

                  {isOpen && (
                    <div className="border-t border-[#E7E5E4] px-5 py-4 space-y-2 text-xs sm:text-sm text-[#57534E] leading-relaxed">
                      {(sec.body || '').split('\n').map((raw, lIdx) => {
                        const line = raw.trim();
                        if (!line) return null;
                        if (line.startsWith('### ')) {
                          return (
                            <h3 key={lIdx} className="pt-2 text-sm font-extrabold text-[#1C1917]">
                              {line.slice(4)}
                            </h3>
                          );
                        }
                        if (line.startsWith('• ') || line.startsWith('- ')) {
                          return (
                            <div key={lIdx} className="flex items-start gap-2 pl-2">
                              <span className="font-bold text-[#B45309]">•</span>
                              <span>{line.slice(2)}</span>
                            </div>
                          );
                        }
                        return <p key={lIdx}>{line}</p>;
                      })}
                    </div>
                  )}
                </div>
              );
            })}

            {/* Support Footer */}
            <div className="mt-6 rounded-2xl border border-[#FED7AA] bg-[#FFF7ED]/70 p-5 space-y-2">
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#7C2D12]">
                <PhoneCall className="h-4 w-4 text-[#B45309]" />
                <span>Official Company Support &amp; Inquiries</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#57534E]">
                <p><strong>Company:</strong> {doc.companyName || 'Ajalkar Infotech India Pvt. Ltd.'}</p>
                <p><strong>Privacy Email:</strong> {doc.privacyEmail || 'privacy@ajalkarpos.com'}</p>
                <p><strong>Jurisdiction:</strong> {doc.jurisdiction || 'Pune, Maharashtra, India'}</p>
                <p><strong>Support Email:</strong> {doc.supportEmail || 'support@ajalkarpos.com'}</p>
              </div>
            </div>
          </div>
        </div>
      </PageContainer>
    </div>
  );
}
