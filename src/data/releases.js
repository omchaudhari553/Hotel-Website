export const desktopRelease = {
  productName: 'Aajaika Desktop',
  platform: 'Windows 10 / Windows 11 (64-bit)',
  version: '2.4.0',
  fileSize: '84.6 MB',
  releaseDate: '2026-11-18',
  installerFileName: 'Aajaika-Setup-2.4.0.exe',
  downloadUrl:
    import.meta.env.VITE_DESKTOP_INSTALLER_URL ||
    'https://downloads.aajaika.com/windows/Aajaika-Setup-2.4.0.exe',
  sha256: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
  systemRequirements: [
    'Windows 10 (version 1909+) or Windows 11, 64-bit',
    '4 GB RAM minimum (8 GB recommended for busy counters)',
    '500 MB free disk space for installation and local cache',
    '1280 × 720 or higher display resolution',
    'Active internet connection for cloud sync and updates',
  ],
  releaseNotes: [
    {
      version: '2.4.0',
      date: '2026-11-18',
      highlights: [
        'Improved thermal receipt formatting for 80mm ESC/POS printers.',
        'Faster barcode item lookup inside the billing desk.',
        'Added date-range filter presets in Sales Management.',
        'Resolved minor focus navigation issues in keyboard-only billing.',
      ],
    },
    {
      version: '2.3.2',
      date: '2026-09-29',
      highlights: [
        'Stability improvements for long-running front-desk sessions.',
        'Refined customer statement export layout.',
      ],
    },
  ],
  installSteps: [
    'Download the signed Windows installer using the Download button above.',
    'Optionally verify the SHA-256 checksum against the published value.',
    'Run Aajaika-Setup-2.4.0.exe and follow the on-screen installation wizard.',
    'Launch Aajaika Desktop from the Start Menu and sign in with your business account.',
  ],
};

export const webAppInfo = {
  productName: 'Aajaika Web App',
  url: import.meta.env.VITE_WEB_APP_URL || 'https://app.aajaika.com',
  supportedBrowsers: 'Latest Chrome, Microsoft Edge, Firefox, or Safari',
  requirements: [
    'Modern desktop or tablet browser with JavaScript enabled',
    'Stable internet connection',
    'Active Aajaika organisation account credentials',
  ],
};

export const contactInfo = {
  supportEmail: import.meta.env.VITE_SUPPORT_EMAIL || 'support@aajaika.com',
  salesEmail: import.meta.env.VITE_SALES_EMAIL || 'sales@aajaika.com',
  whatsappNumber: import.meta.env.VITE_WHATSAPP_NUMBER || '',
  responseExpectation: 'Typically within 1 business day',
};
