import { IApiColombiaCity } from './api-colombia-city.interface';

/**
 * Interface para departamento de API Colombia
 */
export interface IApiColombiaDepartment {
  id: number;
  name: string;
  description?: string;
  cityCapitalId?: number;
  municipalities?: number;
  surface?: number;
  population?: number;
  phonePrefix?: string;
  countryId?: number;
  cityCapital?: IApiColombiaCity;
  regionId?: number;
}
