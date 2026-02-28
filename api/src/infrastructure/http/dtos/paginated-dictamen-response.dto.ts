import { ApiProperty } from '@nestjs/swagger';
import { DictamenResponseDto } from './dictamen-response.dto';
import { IGetAllDictamenesOutput } from '../../../application/use-cases/dictamen/interfaces/get-all-dictamenes-output.interface';

/**
 * DTO de respuesta paginada para Dictamen
 */
export class PaginatedDictamenResponseDto {
  @ApiProperty({ description: 'Lista de dictámenes', type: [DictamenResponseDto] })
  data: DictamenResponseDto[];

  @ApiProperty({ description: 'Total de registros' })
  total: number;

  @ApiProperty({ description: 'Página actual' })
  page: number;

  @ApiProperty({ description: 'Cantidad por página' })
  limit: number;

  @ApiProperty({ description: 'Total de páginas' })
  totalPages: number;

  /**
   * Crea un DTO de respuesta paginada a partir del output del use case
   */
  static fromOutput(output: IGetAllDictamenesOutput): PaginatedDictamenResponseDto {
    const dto = new PaginatedDictamenResponseDto();
    dto.data = output.data.map((entity) => DictamenResponseDto.fromEntity(entity));
    dto.total = output.total;
    dto.page = output.page;
    dto.limit = output.limit;
    dto.totalPages = output.totalPages;
    return dto;
  }
}
