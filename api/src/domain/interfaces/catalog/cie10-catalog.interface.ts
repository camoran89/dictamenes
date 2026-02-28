/**
 * Interfaz para diagnósticos CIE-10 en BD
 */
export interface ICie10Catalog {
  readonly code: string;
  readonly description: string;
  readonly chapterCode: string;
  readonly chapterName: string;
  readonly isActive: boolean;
}
