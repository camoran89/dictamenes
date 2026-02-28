import { ISignature } from '../../../domain/interfaces/signature.interface';
import { SignatureSchema } from '../../database/schemas/embedded/signature.schema';
import { mapToIdentityDocument } from './map-to-identity-document.mapper';

/**
 * Mapea SignatureSchema a ISignature
 */
export function mapToSignature(doc: SignatureSchema): ISignature {
  return {
    name: doc.name,
    document: mapToIdentityDocument(doc.document),
    date: doc.date,
    role: doc.role,
    digitalSignature: doc.digitalSignature,
  };
}
