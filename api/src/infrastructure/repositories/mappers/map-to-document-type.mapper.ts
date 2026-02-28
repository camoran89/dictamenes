import { DocumentType } from '../../../domain/enums/document-type.enum';

/**
 * Mapea string a DocumentType enum
 */
export function mapToDocumentType(value: string): DocumentType {
  return value as DocumentType;
}
