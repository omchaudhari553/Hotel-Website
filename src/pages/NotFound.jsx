import { ArrowLeft, Home } from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import PageContainer from '../components/layout/PageContainer';
import Button from '../components/common/Button';

export default function NotFound() {
  useDocumentTitle('Page Not Found', 'The requested page could not be found.');

  return (
    <div className="relative overflow-hidden bg-[#FBF7F0] py-20 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[360px] bg-[radial-gradient(ellipse_75%_60%_at_50%_0%,rgba(245,158,11,0.14),transparent_70%)]"
      />
      <PageContainer className="relative max-w-xl">
        <div className="overflow-hidden rounded-[24px] border border-[#E6DDD0] bg-[#FFFFFF] text-center shadow-[0_20px_50px_-18px_rgba(67,20,7,0.14)]">
          <div className="h-1.5 w-full bg-gradient-to-r from-[#7C2D12] via-[#F59E0B] to-[#D97706]" />
          <div className="p-8 sm:p-12 space-y-5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FDBA74] bg-[#FFF7ED] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#9A3412]">
              Error 404
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#1C1917] font-display">
              Page not found
            </h1>
            <p className="text-sm sm:text-base text-[#57534E] leading-relaxed">
              The page you are looking for does not exist or may have been moved. Use the links
              below to return to Aajaika.
            </p>
            <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
              <Button to="/" variant="primary" size="md">
                <Home className="h-4 w-4" />
                Back to Home
              </Button>
              <Button to="/contact" variant="secondary" size="md">
                <ArrowLeft className="h-4 w-4" />
                Contact Us
              </Button>
            </div>
          </div>
        </div>
      </PageContainer>
    </div>
  );
}
