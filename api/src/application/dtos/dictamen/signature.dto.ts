import { IdentityDocumentDto } from '../common/identity-document.dto';

/**
 * DTO para firma
 */
export class SignatureDto {
  name: string;
  document: IdentityDocumentDto;
  date: Date;
  role: string;
  digitalSignature?: string;
}
