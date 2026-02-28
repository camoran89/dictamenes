import { Dictamen } from '../../../../domain/entities/dictamen.entity';
import { ICreateDictamenInput } from './create-dictamen-input.interface';

/**
 * Interfaz para el caso de uso de crear dictamen
 */
export interface ICreateDictamenUseCase {
  execute(input: ICreateDictamenInput): Promise<Dictamen>;
}
