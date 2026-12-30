import { useState } from 'react';
import { Search, ArrowRight, HelpCircle } from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import PageContainer from '../components/layout/PageContainer';
import FAQItem from '../components/common/FAQItem';
import Button from '../components/common/Button';
import { faqCategories } from '../data/faqs';
import { useSiteContent } from '../context/SiteContentContext';

export default function FAQ() {
  const { faqs } = useSiteContent();
  useDocumentTitle(
    'Frequently Asked Questions',
    'Answers to common questions about Aajaika Desktop, Web App, installation, printers, pricing, and support.'
  );

  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');

  const filtered = faqs.filter((item) => {
    const matchesCategory = category === 'All' || item.category === category;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      item.question.toLowerCase().includes(q) ||
      item.answer.toLowerCase().includes(q);
    return matchesCategory && matchesQuery;
  });

  return (
    <div className="bg-[#FBF7F0] pb-16 sm:pb-24">
      {/* Warm Editorial Hero Band */}
      <section className="relative overflow-hidden border-b border-[#E6DDD0] bg-[#FFFBF5] py-14 sm:py-18">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-45"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(180, 83, 9, 0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(180, 83, 9, 0.045) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-full bg-[radial-gradient(ellipse_75%_65%_at_50%_0%,rgba(245,158,11,0.16),transparent_70%)]"
        />

        <PageContainer className="relative">
          <div className="mx-auto max-w-2xl text-center space-y-4">
            <div className="inline-flex items-center justify-center gap-2.5">
              <span aria-hidden="true" className="h-[2px] w-6 rounded-full bg-[#B45309]" />
              <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] text-[#B45309]">
                Help &amp; FAQ Center
              </span>
              <span aria-hidden="true" className="h-[2px] w-6 rounded-full bg-[#B45309]" />
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#1C1917] font-display leading-[1.1]">
              Frequently asked{' '}
              <span className="bg-gradient-to-r from-[#7C2D12] via-[#B45309] to-[#EA580C] bg-clip-text text-transparent">
                questions
              </span>
            </h1>
            <p className="text-sm sm:text-base text-[#57534E] leading-relaxed">
              Find clear answers about Aajaika Desktop, the Web App, supported Windows versions,
              thermal printers, and onboarding.
            </p>
          </div>

          {/* Search & Filter */}
          <div className="mx-auto mt-8 max-w-3xl space-y-4">
            <div className="relative">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9A3412]" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search questions (e.g., Windows, printer, web app, demo)..."
                aria-label="Search frequently asked questions"
                className="w-full rounded-2xl border border-[#E6DDD0] bg-[#FFFFFF] pl-11 pr-4 py-3.5 text-sm text-[#1C1917] placeholder-[#A8A29E] shadow-sm focus:border-[#B45309] focus:ring-2 focus:ring-[#F59E0B]/20 focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap justify-center gap-2">
              {faqCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`rounded-full px-4 py-1.5 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    category === cat
                      ? 'bg-gradient-to-r from-[#431407] to-[#7C2D12] text-[#FFFFFF] shadow-xs'
                      : 'bg-[#FFFFFF] text-[#57534E] border border-[#E6DDD0] hover:border-[#FDBA74] hover:text-[#7C2D12]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </PageContainer>
      </section>

      <PageContainer className="pt-10 sm:pt-12">
        {/* FAQ Accordion List */}
        <div className="mx-auto max-w-4xl space-y-3">
          {filtered.length > 0 ? (
            filtered.map((item, idx) => (
              <FAQItem
                key={item.id}
                index={idx}
                category={item.category}
                question={item.question}
                answer={item.answer}
                defaultOpen={idx === 0 && !query && category === 'All'}
              />
            ))
          ) : (
            <div className="rounded-[18px] border border-[#E6DDD0] bg-[#FFFFFF] p-10 text-center text-sm text-[#57534E] shadow-xs">
              No matching questions found. Try clearing your search or contact our team directly.
            </div>
          )}
        </div>

        {/* Espresso CTA Footer */}
        <div className="mx-auto mt-12 max-w-4xl relative overflow-hidden rounded-[22px] bg-gradient-to-r from-[#2B160C] via-[#431407] to-[#2B160C] p-7 sm:p-8 text-white border border-[#F59E0B]/35 shadow-[0_20px_48px_-16px_rgba(43,22,12,0.45)] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
          <div className="flex items-start gap-3.5">
            <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F59E0B]/20 border border-[#F59E0B]/35 text-[#FCD34D]">
              <HelpCircle className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white font-display">
                Still have questions?
              </h2>
              <p className="text-xs sm:text-sm text-[#D6C7B8]">
                Talk with our team for a guided demo or property-specific answers.
              </p>
            </div>
          </div>
          <Button to="/contact" variant="gold" size="md" className="shrink-0">
            Contact Us
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </PageContainer>
    </div>
  );
}
