import { IApiColombiaDepartment } from './api-colombia-department.interface';

/**
 * Interface para región de API Colombia
 */
export interface IApiColombiaRegion {
  id: number;
  name: string;
  description?: string;
  departments?: IApiColombiaDepartment[];
}
