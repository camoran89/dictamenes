import { Dictamen } from '../../../../domain/entities/dictamen.entity';

/**
 * Interfaz para el caso de uso de obtener dictamen por ID
 */
export interface IGetDictamenByIdUseCase {
  execute(id: string): Promise<Dictamen | null>;
}
