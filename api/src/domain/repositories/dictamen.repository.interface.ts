import { Dictamen } from '../entities/dictamen.entity';
import { DictamenId } from '../types/dictamen-id.type';

/**
 * Interfaz del repositorio de Dictamen
 */
export interface IDictamenRepository {
  save(dictamen: Dictamen): Promise<Dictamen>;
  findById(id: DictamenId): Promise<Dictamen | null>;
  findByDictamenNumber(dictamenNumber: string): Promise<Dictamen | null>;
  findAll(page: number, limit: number): Promise<Dictamen[]>;
  update(dictamen: Dictamen): Promise<Dictamen>;
  delete(id: DictamenId): Promise<void>;
  count(): Promise<number>;
  generateNextDictamenNumber(): Promise<string>;
}
