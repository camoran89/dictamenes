import { IVitalSignsDto } from './vital-signs.dto';

/**
 * Interfaz para examen físico
 */
export interface IPhysicalExamDto {
  vitalSigns?: IVitalSignsDto;
  generalAppearance?: string;
  headAndNeck?: string;
  chest?: string;
  cardiovascular?: string;
  abdomen?: string;
  extremities?: string;
  neurological?: string;
  skin?: string;
  musculoskeletal?: string;
}
