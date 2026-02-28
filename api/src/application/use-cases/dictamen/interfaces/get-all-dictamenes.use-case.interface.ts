import { IGetAllDictamenesOutput } from './get-all-dictamenes-output.interface';

/**
 * Interfaz para el caso de uso de listar dictámenes
 */
export interface IGetAllDictamenesUseCase {
  execute(page: number, limit: number): Promise<IGetAllDictamenesOutput>;
}
