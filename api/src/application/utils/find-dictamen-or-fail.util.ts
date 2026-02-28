import { NotFoundException } from '@nestjs/common';
import { Dictamen } from '../../domain/entities/dictamen.entity';
import { IDictamenRepository } from '../../domain/repositories/dictamen.repository.interface';

/**
 * Busca un dictamen por ID o lanza excepción si no existe
 * @param repository - Repositorio de dictámenes
 * @param id - ID del dictamen
 * @returns Dictamen encontrado
 * @throws NotFoundException si no existe
 */
export async function findDictamenOrFail(
  repository: IDictamenRepository,
  id: string,
): Promise<Dictamen> {
  const dictamen = await repository.findById(id);
  if (!dictamen) {
    throw new NotFoundException(`Dictamen con ID ${id} no encontrado`);
  }
  return dictamen;
}
