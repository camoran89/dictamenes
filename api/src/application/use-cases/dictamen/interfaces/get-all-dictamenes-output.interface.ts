import { Dictamen } from '../../../../domain/entities/dictamen.entity';

/**
 * Output para listar dictámenes
 */
export interface IGetAllDictamenesOutput {
  data: Dictamen[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
