import { IdentityDocumentDto } from '../common/identity-document.dto';
import { AddressDto } from '../common/address.dto';

/**
 * DTO para datos del receptor/médico calificador
 */
export class ReceiverDataDto {
  name: string;
  document: IdentityDocumentDto;
  position: string;
  address: AddressDto;
  phone: string;
  email: string;
  license?: string;
}
