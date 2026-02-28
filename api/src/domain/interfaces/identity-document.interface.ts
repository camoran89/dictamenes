import { DocumentType } from '../enums/document-type.enum';

/**
 * Interfaz para documento de identidad
 */
export interface IIdentityDocument {
  readonly type: DocumentType;
  readonly number: string;
}
