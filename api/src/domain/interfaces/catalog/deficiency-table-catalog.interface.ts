import { IDeficiencyClass } from './deficiency-class.interface';

/**
 * Interfaz para tablas del baremo de deficiencias en BD
 */
export interface IDeficiencyTableCatalog {
  readonly chapterCode: number;
  readonly sectionCode: string;
  readonly sectionName: string;
  readonly tableCode: string;
  readonly tableName: string;
  readonly classes: IDeficiencyClass[];
  readonly isActive: boolean;
}
