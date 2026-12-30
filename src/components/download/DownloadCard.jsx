import { useState } from 'react';
import { Download, ShieldCheck, Copy, Check, Monitor } from 'lucide-react';
import Button from '../common/Button';

export default function DownloadCard({ release }) {
  const [copied, setCopied] = useState(false);

  const handleCopyChecksum = async () => {
    try {
      await navigator.clipboard.writeText(release.sha256);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback ignored if blocked
    }
  };

  return (
    <div className="rounded-[18px] border border-[#E7E5E4] bg-[#FFFFFF] p-6 sm:p-8 shadow-md">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-[14px] bg-[#431407] text-[#F59E0B] shadow-md">
            <Monitor className="h-7 w-7" />
          </div>
          <div>
            <div className="flex items-center gap-2.5 flex-wrap">
              <h2 className="text-2xl font-bold text-[#1C1917] font-display">
                {release.productName}
              </h2>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#ECFDF5] px-2.5 py-0.5 text-xs font-semibold text-[#059669] border border-[#A7F3D0]">
                <ShieldCheck className="h-3.5 w-3.5" />
                Stable v{release.version}
              </span>
            </div>
            <p className="mt-1 text-sm text-[#57534E]">{release.platform}</p>
          </div>
        </div>

        <Button
          href={release.downloadUrl}
          download={release.installerFileName}
          variant="primary"
          size="lg"
        >
          <Download className="h-5 w-5" />
          Download Installer ({release.fileSize})
        </Button>
      </div>

      {/* Release Metadata Grid */}
      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3 border-t border-[#E7E5E4] pt-6">
        <div className="rounded-[12px] bg-[#FFFBF5] p-4 border border-[#E7E5E4]">
          <p className="text-xs font-medium text-[#78716C]">Version &amp; Build</p>
          <p className="mt-1 text-sm font-bold text-[#1C1917]">v{release.version}</p>
        </div>
        <div className="rounded-[12px] bg-[#FFFBF5] p-4 border border-[#E7E5E4]">
          <p className="text-xs font-medium text-[#78716C]">Release Date</p>
          <p className="mt-1 text-sm font-bold text-[#1C1917]">{release.releaseDate}</p>
        </div>
        <div className="rounded-[12px] bg-[#FFFBF5] p-4 border border-[#E7E5E4]">
          <p className="text-xs font-medium text-[#78716C]">Installer File</p>
          <p className="mt-1 text-sm font-bold text-[#1C1917] truncate">
            {release.installerFileName}
          </p>
        </div>
      </div>

      {/* SHA-256 Checksum */}
      <div className="mt-4 rounded-[12px] bg-[#FFFBF5] p-4 border border-[#E7E5E4] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-medium text-[#78716C]">SHA-256 Checksum</p>
          <p className="mt-1 font-mono text-xs text-[#1C1917] break-all">{release.sha256}</p>
        </div>
        <button
          type="button"
          onClick={handleCopyChecksum}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-[8px] border border-[#E7E5E4] bg-[#FFFFFF] px-3 py-1.5 text-xs font-semibold text-[#1C1917] hover:border-[#FED7AA] hover:bg-[#FFF7ED] hover:text-[#7C2D12] transition cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-[#10B981]" />
              Copied
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              Copy SHA-256
            </>
          )}
        </button>
      </div>
    </div>
  );
}
