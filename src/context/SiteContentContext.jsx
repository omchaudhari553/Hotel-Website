import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { fetchWebsiteBootstrap } from '../services/api';
import { features as staticFeatures } from '../data/features';
import { plans as staticPlans } from '../data/plans';
import { faqs as staticFaqs } from '../data/faqs';

const SiteContentContext = createContext(null);

export function SiteContentProvider({ children }) {
  const [features, setFeatures] = useState(staticFeatures);
  const [plans, setPlans] = useState(staticPlans);
  const [faqs, setFaqs] = useState(staticFaqs);
  const [demoChapters, setDemoChapters] = useState(null);
  const [pages, setPages] = useState({});
  const [loadedFromApi, setLoadedFromApi] = useState(false);

  const refresh = useCallback(async () => {
    const data = await fetchWebsiteBootstrap();
    if (!data) return;

    if (Array.isArray(data.features) && data.features.length > 0) {
      setFeatures(data.features);
    }
    if (Array.isArray(data.plans) && data.plans.length > 0) {
      setPlans(
        data.plans.map((p) => ({
          ...p,
          monthlyPrice: p.monthlyPrice ? String(p.monthlyPrice).replace(/^\?/, '₹') : p.monthlyPrice,
          yearlyPrice: p.yearlyPrice ? String(p.yearlyPrice).replace(/^\?/, '₹') : p.yearlyPrice,
        }))
      );
    }
    if (Array.isArray(data.faqs) && data.faqs.length > 0) {
      setFaqs(data.faqs);
    }
    if (Array.isArray(data.demoChapters) && data.demoChapters.length > 0) {
      setDemoChapters(data.demoChapters);
    }
    if (Array.isArray(data.pages)) {
      const pageMap = {};
      for (const p of data.pages) {
        if (p?.pageKey) {
          pageMap[p.pageKey.toLowerCase()] = p;
        }
      }
      setPages(pageMap);
    }
    setLoadedFromApi(true);
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const getPage = useCallback(
    (key) => pages[key?.toLowerCase()] || null,
    [pages]
  );

  return (
    <SiteContentContext.Provider
      value={{
        features,
        plans,
        faqs,
        demoChapters,
        pages,
        getPage,
        loadedFromApi,
        refresh,
      }}
    >
      {children}
    </SiteContentContext.Provider>
  );
}

export function useSiteContent() {
  const ctx = useContext(SiteContentContext);
  if (!ctx) {
    return {
      features: staticFeatures,
      plans: staticPlans,
      faqs: staticFaqs,
      demoChapters: null,
      pages: {},
      getPage: () => null,
      loadedFromApi: false,
      refresh: () => {},
    };
  }
  return ctx;
}
