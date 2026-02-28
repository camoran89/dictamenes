import { Injectable, Inject } from '@nestjs/common';
import { IGetDictamenByIdUseCase } from '../interfaces/get-dictamen-by-id.use-case.interface';
import { Dictamen } from '../../../../domain/entities/dictamen.entity';
import { IDictamenRepository } from '../../../../domain/repositories/dictamen.repository.interface';
import { DICTAMEN_REPOSITORY_TOKEN } from '../../../constants/injection-tokens.const';

/**
 * Caso de uso para obtener un dictamen por ID
 */
@Injectable()
export class GetDictamenByIdUseCase implements IGetDictamenByIdUseCase {
  constructor(
    @Inject(DICTAMEN_REPOSITORY_TOKEN)
    private readonly dictamenRepository: IDictamenRepository,
  ) {}

  async execute(id: string): Promise<Dictamen | null> {
    return this.dictamenRepository.findById(id);
  }
}
