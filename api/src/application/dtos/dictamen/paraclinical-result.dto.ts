/**
 * DTO para resultado de examen paraclínico
 */
export class ParaclinicalResultDto {
  id?: string;
  date: Date;
  examType: string;
  result: string;
}
