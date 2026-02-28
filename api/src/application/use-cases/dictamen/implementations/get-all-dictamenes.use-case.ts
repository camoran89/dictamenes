import { Injectable, Inject } from '@nestjs/common';
import { IGetAllDictamenesUseCase } from '../interfaces/get-all-dictamenes.use-case.interface';
import { IGetAllDictamenesOutput } from '../interfaces/get-all-dictamenes-output.interface';
import { IDictamenRepository } from '../../../../domain/repositories/dictamen.repository.interface';
import { DICTAMEN_REPOSITORY_TOKEN } from '../../../constants/injection-tokens.const';
import { calculateTotalPages } from '../../../utils/calculate-total-pages.util';

/**
 * Caso de uso para listar todos los dictámenes con paginación
 */
@Injectable()
export class GetAllDictamenesUseCase implements IGetAllDictamenesUseCase {
  constructor(
    @Inject(DICTAMEN_REPOSITORY_TOKEN)
    private readonly dictamenRepository: IDictamenRepository,
  ) {}

  async execute(page: number, limit: number): Promise<IGetAllDictamenesOutput> {
    const data = await this.dictamenRepository.findAll(page, limit);
    const total = await this.dictamenRepository.count();
    const totalPages = calculateTotalPages(total, limit);

    return {
      data,
      total,
      page,
      limit,
      totalPages,
    };
  }
}
