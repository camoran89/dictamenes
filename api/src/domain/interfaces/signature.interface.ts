import { IIdentityDocument } from './identity-document.interface';

/**
 * Interfaz para datos de firma
 */
export interface ISignature {
  readonly name: string;
  readonly document: IIdentityDocument;
  readonly date: Date;
  readonly role: string;
  readonly digitalSignature?: string;
}
