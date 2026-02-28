import { Injectable, Logger } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
import { EXTERNAL_APIS } from '../external-apis.config';
import {
  IApiColombiaDepartment,
  IApiColombiaCity,
  IApiColombiaRegion,
} from './api-colombia.interfaces';

/**
 * Servicio para consumir la API de Colombia
 * https://api-colombia.com
 */
@Injectable()
export class ApiColombiaService {
  private readonly logger = new Logger(ApiColombiaService.name);
  private readonly baseUrl = EXTERNAL_APIS.API_COLOMBIA.BASE_URL;

  constructor(private readonly httpService: HttpService) {}

  /**
   * Obtiene todos los departamentos de Colombia
   */
  async getDepartments(): Promise<IApiColombiaDepartment[]> {
    try {
      const url = `${this.baseUrl}${EXTERNAL_APIS.API_COLOMBIA.ENDPOINTS.DEPARTMENTS}`;
      const response = await firstValueFrom(
        this.httpService.get<IApiColombiaDepartment[]>(url),
      );
      return response.data;
    } catch (error) {
      this.logger.error('Error fetching departments from API Colombia', error);
      throw error;
    }
  }

  /**
   * Obtiene un departamento por ID
   */
  async getDepartmentById(id: number): Promise<IApiColombiaDepartment> {
    try {
      const url = `${this.baseUrl}${EXTERNAL_APIS.API_COLOMBIA.ENDPOINTS.DEPARTMENT_BY_ID(id)}`;
      const response = await firstValueFrom(
        this.httpService.get<IApiColombiaDepartment>(url),
      );
      return response.data;
    } catch (error) {
      this.logger.error(`Error fetching department ${id} from API Colombia`, error);
      throw error;
    }
  }

  /**
   * Obtiene todas las ciudades de Colombia
   */
  async getCities(): Promise<IApiColombiaCity[]> {
    try {
      const url = `${this.baseUrl}${EXTERNAL_APIS.API_COLOMBIA.ENDPOINTS.CITIES}`;
      const response = await firstValueFrom(
        this.httpService.get<IApiColombiaCity[]>(url),
      );
      return response.data;
    } catch (error) {
      this.logger.error('Error fetching cities from API Colombia', error);
      throw error;
    }
  }

  /**
   * Obtiene una ciudad por ID
   */
  async getCityById(id: number): Promise<IApiColombiaCity> {
    try {
      const url = `${this.baseUrl}${EXTERNAL_APIS.API_COLOMBIA.ENDPOINTS.CITY_BY_ID(id)}`;
      const response = await firstValueFrom(
        this.httpService.get<IApiColombiaCity>(url),
      );
      return response.data;
    } catch (error) {
      this.logger.error(`Error fetching city ${id} from API Colombia`, error);
      throw error;
    }
  }

  /**
   * Obtiene ciudades por departamento
   */
  async getCitiesByDepartment(departmentId: number): Promise<IApiColombiaCity[]> {
    try {
      const url = `${this.baseUrl}${EXTERNAL_APIS.API_COLOMBIA.ENDPOINTS.CITIES_BY_DEPARTMENT(departmentId)}`;
      const response = await firstValueFrom(
        this.httpService.get<IApiColombiaCity[]>(url),
      );
      return response.data;
    } catch (error) {
      this.logger.error(`Error fetching cities for department ${departmentId}`, error);
      throw error;
    }
  }

  /**
   * Obtiene todas las regiones de Colombia
   */
  async getRegions(): Promise<IApiColombiaRegion[]> {
    try {
      const url = `${this.baseUrl}${EXTERNAL_APIS.API_COLOMBIA.ENDPOINTS.REGIONS}`;
      const response = await firstValueFrom(
        this.httpService.get<IApiColombiaRegion[]>(url),
      );
      return response.data;
    } catch (error) {
      this.logger.error('Error fetching regions from API Colombia', error);
      throw error;
    }
  }
}
