import { Dictamen } from '../../../../domain/entities/dictamen.entity';
import { IUpdateDictamenInput } from './update-dictamen-input.interface';

/**
 * Interfaz para el caso de uso de actualizar dictamen
 */
export interface IUpdateDictamenUseCase {
  execute(id: string, input: IUpdateDictamenInput): Promise<Dictamen>;
}
