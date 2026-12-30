import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { useSiteContent } from '../../context/SiteContentContext';
import { DEFAULT_PRIVACY_DOC } from '../../data/legalDocuments';
import LegalDocumentView from '../../components/common/LegalDocumentView';

export default function Privacy({ previewDoc = null } = {}) {
  const { getPage } = useSiteContent();
  const page = getPage('privacy');
  const pageData = page?.data || {};
  const doc = previewDoc || {
    ...DEFAULT_PRIVACY_DOC,
    ...pageData,
    title: page?.title || pageData.title || DEFAULT_PRIVACY_DOC.title,
    sections:
      Array.isArray(pageData.sections) && pageData.sections.length > 0
        ? pageData.sections
        : DEFAULT_PRIVACY_DOC.sections,
  };

  useDocumentTitle(
    previewDoc ? undefined : 'Privacy Policy',
    previewDoc ? undefined : 'Privacy Policy for AAJAIKA by Ajalkar Infotech India Pvt. Ltd.'
  );

  return <LegalDocumentView doc={doc} />;
}
