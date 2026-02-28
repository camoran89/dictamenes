/**
 * DTO para patología o secuela a calificar
 */
export class PathologyDto {
  id?: string;
  code: string;
  description: string;
  isCie10: boolean;
}
