import { Injectable, Inject } from '@nestjs/common';
import { IDeleteDictamenUseCase } from '../interfaces/delete-dictamen.use-case.interface';
import { IDictamenRepository } from '../../../../domain/repositories/dictamen.repository.interface';
import { DICTAMEN_REPOSITORY_TOKEN } from '../../../constants/injection-tokens.const';
import { validateDictamenExists } from '../../../utils/validate-dictamen-exists.util';

/**
 * Caso de uso para eliminar un dictamen
 */
@Injectable()
export class DeleteDictamenUseCase implements IDeleteDictamenUseCase {
  constructor(
    @Inject(DICTAMEN_REPOSITORY_TOKEN)
    private readonly dictamenRepository: IDictamenRepository,
  ) {}

  async execute(id: string): Promise<void> {
    await validateDictamenExists(this.dictamenRepository, id);
    await this.dictamenRepository.delete(id);
  }
}
