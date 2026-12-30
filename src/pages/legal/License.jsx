import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { useSiteContent } from '../../context/SiteContentContext';
import { DEFAULT_LICENSE_DELETION_DOC } from '../../data/legalDocuments';
import LegalDocumentView from '../../components/common/LegalDocumentView';

export default function License({ previewDoc = null } = {}) {
  const { getPage } = useSiteContent();
  const page = getPage('license');
  const pageData = page?.data || {};
  const doc = previewDoc || {
    ...DEFAULT_LICENSE_DELETION_DOC,
    ...pageData,
    title: page?.title || pageData.title || DEFAULT_LICENSE_DELETION_DOC.title,
    sections:
      Array.isArray(pageData.sections) && pageData.sections.length > 0
        ? pageData.sections
        : DEFAULT_LICENSE_DELETION_DOC.sections,
  };

  useDocumentTitle(
    previewDoc ? undefined : 'Software License & Data Deletion',
    previewDoc ? undefined : 'Software License and Account & Data Deletion Policy for AAJAIKA.'
  );

  return <LegalDocumentView doc={doc} />;
}
