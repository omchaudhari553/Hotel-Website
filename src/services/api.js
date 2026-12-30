const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '');

async function fetchJsonOrNull(path) {
  try {
    const response = await fetch(`${API_BASE_URL}${path}`);
    if (!response.ok) return null;
    return await response.json();
  } catch {
    return null;
  }
}

/**
 * Submit a contact or demo enquiry to the backend API.
 * Falls back to a structured preview response if the backend is unreachable.
 */
export async function submitEnquiry(payload) {
  if (payload.website) {
    return { ok: true, mode: 'filtered' };
  }

  try {
    const response = await fetch(`${API_BASE_URL}/api/public/enquiries`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: payload.name.trim(),
        businessName: payload.businessName.trim(),
        email: payload.email.trim(),
        phone: payload.phone.trim(),
        businessType: payload.businessType,
        enquiryType: payload.enquiryType,
        message: payload.message.trim(),
        consent: Boolean(payload.consent),
      }),
    });

    if (!response.ok) {
      const errorBody = await response.json().catch(() => ({}));
      throw new Error(errorBody.message || 'Unable to submit enquiry right now. Please try again.');
    }

    return response.json();
  } catch (err) {
    if (err instanceof TypeError) {
      await new Promise((resolve) => setTimeout(resolve, 450));
      return {
        ok: true,
        mode: 'static',
        referenceId: `AJK-${Date.now().toString().slice(-6)}`,
      };
    }
    throw err;
  }
}

export async function fetchLatestRelease(platform = 'windows') {
  const response = await fetch(
    `${API_BASE_URL}/api/public/releases/latest?platform=${encodeURIComponent(platform)}`
  );
  if (!response.ok) {
    throw new Error('Failed to fetch latest release metadata');
  }
  return response.json();
}

export const fetchFeatures = () => fetchJsonOrNull('/api/public/features');
export const fetchPlans = () => fetchJsonOrNull('/api/public/plans');
export const fetchFaqs = (category) =>
  fetchJsonOrNull(
    category && category !== 'All'
      ? `/api/public/faqs?category=${encodeURIComponent(category)}`
      : '/api/public/faqs'
  );
export const fetchDemoChapters = () => fetchJsonOrNull('/api/public/demo-chapters');
export const fetchAllPages = () => fetchJsonOrNull('/api/public/pages');
export const fetchWebsiteBootstrap = () => fetchJsonOrNull('/api/public/bootstrap');
export const fetchPageContent = (pageKey) =>
  fetchJsonOrNull(`/api/public/pages/${encodeURIComponent(pageKey)}`);

export async function trackEvent(eventType, pagePath, metadata = '') {
  try {
    await fetch(`${API_BASE_URL}/api/public/events`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ eventType, pagePath, metadata }),
    });
  } catch {
    // Non-blocking analytics
  }
}
