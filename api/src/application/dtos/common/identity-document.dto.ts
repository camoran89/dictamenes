import { DocumentType } from '../../../domain/enums/document-type.enum';

/**
 * DTO para documento de identidad
 */
export class IdentityDocumentDto {
  type: DocumentType;
  number: string;
}
