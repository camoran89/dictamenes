/**
 * Interfaz para datos de dirección
 */
export interface IAddress {
  readonly street: string;
  readonly city: string;
  readonly department: string;
  readonly country: string;
  readonly postalCode?: string;
}
