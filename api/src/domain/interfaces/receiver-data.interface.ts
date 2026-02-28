import { IAddress } from './address.interface';
import { IIdentityDocument } from './identity-document.interface';

/**
 * Interfaz para datos del receptor/médico calificador
 */
export interface IReceiverData {
  readonly name: string;
  readonly document: IIdentityDocument;
  readonly position: string;
  readonly address: IAddress;
  readonly phone: string;
  readonly email: string;
  readonly license?: string;
}
