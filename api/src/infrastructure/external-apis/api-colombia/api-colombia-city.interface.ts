import { IApiColombiaDepartment } from './api-colombia-department.interface';

/**
 * Interface para ciudad de API Colombia
 */
export interface IApiColombiaCity {
  id: number;
  name: string;
  description?: string;
  surface?: number;
  population?: number;
  postalCode?: string;
  departmentId: number;
  department?: IApiColombiaDepartment;
}
