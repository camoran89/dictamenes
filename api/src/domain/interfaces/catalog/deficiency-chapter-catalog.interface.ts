/**
 * Interfaz para capítulo de deficiencia en BD
 */
export interface IDeficiencyChapterCatalog {
  readonly code: number;
  readonly name: string;
  readonly description: string;
  readonly isActive: boolean;
}
