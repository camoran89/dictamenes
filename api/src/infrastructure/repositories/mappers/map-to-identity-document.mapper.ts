import { IIdentityDocument } from '../../../domain/interfaces/identity-document.interface';
import { mapToDocumentType } from './map-to-document-type.mapper';

/**
 * Mapea un documento de identidad de schema a interfaz
 */
export function mapToIdentityDocument(doc: { type: string; number: string }): IIdentityDocument {
  return {
    type: mapToDocumentType(doc.type),
    number: doc.number,
  };
}
