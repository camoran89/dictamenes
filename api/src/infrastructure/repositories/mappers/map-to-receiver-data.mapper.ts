import { IReceiverData } from '../../../domain/interfaces/receiver-data.interface';
import { ReceiverDataSchema } from '../../database/schemas/embedded/receiver-data.schema';
import { mapToIdentityDocument } from './map-to-identity-document.mapper';

/**
 * Mapea ReceiverDataSchema a IReceiverData
 */
export function mapToReceiverData(doc: ReceiverDataSchema): IReceiverData {
  return {
    name: doc.name,
    document: mapToIdentityDocument(doc.document),
    position: doc.position,
    address: doc.address,
    phone: doc.phone,
    email: doc.email,
    license: doc.license,
  };
}
