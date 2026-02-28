import { NotFoundException } from '@nestjs/common';
import { IDictamenRepository } from '../../domain/repositories/dictamen.repository.interface';

/**
 * Valida que un dictamen existe o lanza excepción
 * @param repository - Repositorio de dictámenes
 * @param id - ID del dictamen
 * @throws NotFoundException si no existe
 */
export async function validateDictamenExists(
  repository: IDictamenRepository,
  id: string,
): Promise<void> {
  const dictamen = await repository.findById(id);
  if (!dictamen) {
    throw new NotFoundException(`Dictamen con ID ${id} no encontrado`);
  }
}
