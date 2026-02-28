import { Injectable, Inject } from '@nestjs/common';
import { IUpdateDictamenUseCase } from '../interfaces/update-dictamen.use-case.interface';
import { IUpdateDictamenInput } from '../interfaces/update-dictamen-input.interface';
import { Dictamen } from '../../../../domain/entities/dictamen.entity';
import { IDictamenRepository } from '../../../../domain/repositories/dictamen.repository.interface';
import { DICTAMEN_REPOSITORY_TOKEN } from '../../../constants/injection-tokens.const';
import { findDictamenOrFail } from '../../../utils/find-dictamen-or-fail.util';
import { mergeDictamenProps } from '../../../utils/merge-dictamen-props.util';

/**
 * Caso de uso para actualizar un dictamen existente
 */
@Injectable()
export class UpdateDictamenUseCase implements IUpdateDictamenUseCase {
  constructor(
    @Inject(DICTAMEN_REPOSITORY_TOKEN)
    private readonly dictamenRepository: IDictamenRepository,
  ) {}

  async execute(id: string, input: IUpdateDictamenInput): Promise<Dictamen> {
    const existingDictamen = await findDictamenOrFail(this.dictamenRepository, id);
    const updatedDictamen = mergeDictamenProps(existingDictamen, input as unknown as Record<string, unknown>);
    return this.dictamenRepository.update(updatedDictamen);
  }
}
