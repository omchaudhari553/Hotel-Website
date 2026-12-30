import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { useSiteContent } from '../../context/SiteContentContext';
import { DEFAULT_TERMS_DOC } from '../../data/legalDocuments';
import LegalDocumentView from '../../components/common/LegalDocumentView';

export default function Terms({ previewDoc = null } = {}) {
  const { getPage } = useSiteContent();
  const page = getPage('terms');
  const pageData = page?.data || {};
  const doc = previewDoc || {
    ...DEFAULT_TERMS_DOC,
    ...pageData,
    title: page?.title || pageData.title || DEFAULT_TERMS_DOC.title,
    sections:
      Array.isArray(pageData.sections) && pageData.sections.length > 0
        ? pageData.sections
        : DEFAULT_TERMS_DOC.sections,
  };

  useDocumentTitle(
    previewDoc ? undefined : 'Terms & Conditions',
    previewDoc ? undefined : 'Terms & Conditions for AAJAIKA by Ajalkar Infotech India Pvt. Ltd.'
  );

  return <LegalDocumentView doc={doc} />;
}
