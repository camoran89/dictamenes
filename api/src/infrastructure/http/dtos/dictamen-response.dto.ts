import { ApiProperty } from '@nestjs/swagger';
import { Dictamen } from '../../../domain/entities/dictamen.entity';

/**
 * DTO de respuesta para Dictamen
 */
export class DictamenResponseDto {
  @ApiProperty({ description: 'ID del dictamen' })
  id: string;

  @ApiProperty({ description: 'Número de dictamen' })
  dictamenNumber: string;

  @ApiProperty({ description: 'Tipo de dictamen' })
  dictamenType: string;

  @ApiProperty({ description: 'Estado del dictamen' })
  status: string;

  @ApiProperty({ description: 'Etapa actual' })
  currentStage: string;

  @ApiProperty({ description: 'Fecha de recepción', required: false })
  receptionDate?: Date;

  @ApiProperty({ description: 'Fecha de evaluación', required: false })
  evaluationDate?: Date;

  @ApiProperty({ description: 'Razón de calificación' })
  qualificationReason: string;

  @ApiProperty({ description: 'Nombre del solicitante' })
  applicantName: string;

  @ApiProperty({ description: 'Fecha de creación' })
  createdAt: Date;

  @ApiProperty({ description: 'Fecha de actualización' })
  updatedAt: Date;

  /**
   * Crea un DTO de respuesta a partir de una entidad Dictamen
   */
  static fromEntity(entity: Dictamen): DictamenResponseDto {
    const dto = new DictamenResponseDto();
    dto.id = entity.id ?? '';
    dto.dictamenNumber = entity.dictamenNumber;
    dto.dictamenType = entity.dictamenType;
    dto.status = entity.status;
    dto.currentStage = entity.currentStage;
    dto.receptionDate = entity.receptionDate;
    dto.evaluationDate = entity.evaluationDate;
    dto.qualificationReason = entity.qualificationReason;
    dto.applicantName = entity.applicantName;
    dto.createdAt = entity.createdAt;
    dto.updatedAt = entity.updatedAt;
    return dto;
  }
}
