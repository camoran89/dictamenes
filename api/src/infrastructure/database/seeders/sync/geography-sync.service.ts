import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
import { DepartmentCatalogSchema } from '../../schemas/catalogs/department-catalog.schema';
import { CityCatalogSchema } from '../../schemas/catalogs/city-catalog.schema';
import { EXTERNAL_APIS } from '../../../external-apis/external-apis.config';
import {
  IApiColombiaDepartment,
  IApiColombiaCity,
} from '../../../external-apis/api-colombia/api-colombia.interfaces';

/**
 * Servicio para sincronizar departamentos y ciudades desde API Colombia
 */
@Injectable()
export class GeographySyncService {
  private readonly logger = new Logger(GeographySyncService.name);
  private readonly baseUrl = EXTERNAL_APIS.API_COLOMBIA.BASE_URL;

  constructor(
    @InjectModel(DepartmentCatalogSchema.name)
    private readonly departmentModel: Model<DepartmentCatalogSchema>,
    @InjectModel(CityCatalogSchema.name)
    private readonly cityModel: Model<CityCatalogSchema>,
    private readonly httpService: HttpService,
  ) {}

  /**
   * Sincroniza departamentos desde API Colombia
   */
  async syncDepartments(): Promise<void> {
    try {
      this.logger.log('Iniciando sincronización de departamentos desde API Colombia...');

      const url = `${this.baseUrl}${EXTERNAL_APIS.API_COLOMBIA.ENDPOINTS.DEPARTMENTS}`;
      const response = await firstValueFrom(
        this.httpService.get<IApiColombiaDepartment[]>(url),
      );

      const departments = response.data;

      for (const dept of departments) {
        await this.departmentModel.findOneAndUpdate(
          { code: dept.id.toString().padStart(2, '0') },
          {
            code: dept.id.toString().padStart(2, '0'),
            name: dept.name,
            externalId: dept.id,
            isActive: true,
          },
          { upsert: true, new: true },
        );
      }

      this.logger.log(`Sincronizados ${departments.length} departamentos`);
    } catch (error) {
      this.logger.error('Error sincronizando departamentos', error);
      throw error;
    }
  }

  /**
   * Sincroniza ciudades desde API Colombia
   */
  async syncCities(): Promise<void> {
    try {
      this.logger.log('Iniciando sincronización de ciudades desde API Colombia...');

      const url = `${this.baseUrl}${EXTERNAL_APIS.API_COLOMBIA.ENDPOINTS.CITIES}`;
      const response = await firstValueFrom(
        this.httpService.get<IApiColombiaCity[]>(url),
      );

      const cities = response.data;

      for (const city of cities) {
        const departmentCode = city.departmentId.toString().padStart(2, '0');

        await this.cityModel.findOneAndUpdate(
          { externalId: city.id },
          {
            code: city.postalCode || city.id.toString(),
            name: city.name,
            departmentCode: departmentCode,
            externalId: city.id,
            isActive: true,
          },
          { upsert: true, new: true },
        );
      }

      this.logger.log(`Sincronizadas ${cities.length} ciudades`);
    } catch (error) {
      this.logger.error('Error sincronizando ciudades', error);
      throw error;
    }
  }

  /**
   * Sincroniza todos los datos geográficos
   */
  async syncAll(): Promise<void> {
    await this.syncDepartments();
    await this.syncCities();
    this.logger.log('Sincronización geográfica completada');
  }
}
