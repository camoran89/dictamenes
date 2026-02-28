import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import {
  DeficiencyChapterCatalogSchema,
  DeficiencyChapterCatalogSchemaDefinition,
} from '../schemas/catalogs/deficiency-chapter-catalog.schema';
import {
  SeverityGradeCatalogSchema,
  SeverityGradeCatalogSchemaDefinition,
} from '../schemas/catalogs/severity-grade-catalog.schema';
import {
  OccupationalRoleClassCatalogSchema,
  OccupationalRoleClassCatalogSchemaDefinition,
} from '../schemas/catalogs/occupational-role-class-catalog.schema';
import {
  DepartmentCatalogSchema,
  DepartmentCatalogSchemaDefinition,
} from '../schemas/catalogs/department-catalog.schema';
import {
  CityCatalogSchema,
  CityCatalogSchemaDefinition,
} from '../schemas/catalogs/city-catalog.schema';
import {
  EpsCatalogSchema,
  EpsCatalogSchemaDefinition,
} from '../schemas/catalogs/eps-catalog.schema';
import {
  AfpCatalogSchema,
  AfpCatalogSchemaDefinition,
} from '../schemas/catalogs/afp-catalog.schema';
import {
  ArlCatalogSchema,
  ArlCatalogSchemaDefinition,
} from '../schemas/catalogs/arl-catalog.schema';
import {
  OtherOccupationalAreaCatalogSchema,
  OtherOccupationalAreaCatalogSchemaDefinition,
} from '../schemas/catalogs/other-occupational-area-catalog.schema';
import {
  Cie10CatalogSchema,
  Cie10CatalogSchemaDefinition,
} from '../schemas/catalogs/cie10-catalog.schema';
import {
  SystemConfigCatalogSchema,
  SystemConfigCatalogSchemaDefinition,
} from '../schemas/catalogs/system-config-catalog.schema';
import {
  ContingencyOriginCatalogSchema,
  ContingencyOriginCatalogSchemaDefinition,
} from '../schemas/catalogs/contingency-origin-catalog.schema';
import {
  BiologicalGenderCatalogSchema,
  BiologicalGenderCatalogSchemaDefinition,
} from '../schemas/catalogs/biological-gender-catalog.schema';
import {
  MaritalStatusCatalogSchema,
  MaritalStatusCatalogSchemaDefinition,
} from '../schemas/catalogs/marital-status-catalog.schema';
import {
  DocumentTypeCatalogSchema,
  DocumentTypeCatalogSchemaDefinition,
} from '../schemas/catalogs/document-type-catalog.schema';
import {
  AffiliationTypeCatalogSchema,
  AffiliationTypeCatalogSchemaDefinition,
} from '../schemas/catalogs/affiliation-type-catalog.schema';
import {
  EducationLevelCatalogSchema,
  EducationLevelCatalogSchemaDefinition,
} from '../schemas/catalogs/education-level-catalog.schema';
import {
  QualificationReasonCatalogSchema,
  QualificationReasonCatalogSchemaDefinition,
} from '../schemas/catalogs/qualification-reason-catalog.schema';
import {
  DictamenTypeCatalogSchema,
  DictamenTypeCatalogSchemaDefinition,
} from '../schemas/catalogs/dictamen-type-catalog.schema';
import {
  DictamenStatusCatalogSchema,
  DictamenStatusCatalogSchemaDefinition,
} from '../schemas/catalogs/dictamen-status-catalog.schema';
import { SeederService } from '../seeders/seeder.service';

/**
 * Módulo para los catálogos del sistema
 */
@Module({
  imports: [
    MongooseModule.forFeature([
      { name: DeficiencyChapterCatalogSchema.name, schema: DeficiencyChapterCatalogSchemaDefinition },
      { name: SeverityGradeCatalogSchema.name, schema: SeverityGradeCatalogSchemaDefinition },
      { name: OccupationalRoleClassCatalogSchema.name, schema: OccupationalRoleClassCatalogSchemaDefinition },
      { name: DepartmentCatalogSchema.name, schema: DepartmentCatalogSchemaDefinition },
      { name: CityCatalogSchema.name, schema: CityCatalogSchemaDefinition },
      { name: EpsCatalogSchema.name, schema: EpsCatalogSchemaDefinition },
      { name: AfpCatalogSchema.name, schema: AfpCatalogSchemaDefinition },
      { name: ArlCatalogSchema.name, schema: ArlCatalogSchemaDefinition },
      { name: OtherOccupationalAreaCatalogSchema.name, schema: OtherOccupationalAreaCatalogSchemaDefinition },
      { name: Cie10CatalogSchema.name, schema: Cie10CatalogSchemaDefinition },
      { name: SystemConfigCatalogSchema.name, schema: SystemConfigCatalogSchemaDefinition },
      { name: ContingencyOriginCatalogSchema.name, schema: ContingencyOriginCatalogSchemaDefinition },
      { name: BiologicalGenderCatalogSchema.name, schema: BiologicalGenderCatalogSchemaDefinition },
      { name: MaritalStatusCatalogSchema.name, schema: MaritalStatusCatalogSchemaDefinition },
      { name: DocumentTypeCatalogSchema.name, schema: DocumentTypeCatalogSchemaDefinition },
      { name: AffiliationTypeCatalogSchema.name, schema: AffiliationTypeCatalogSchemaDefinition },
      { name: EducationLevelCatalogSchema.name, schema: EducationLevelCatalogSchemaDefinition },
      { name: QualificationReasonCatalogSchema.name, schema: QualificationReasonCatalogSchemaDefinition },
      { name: DictamenTypeCatalogSchema.name, schema: DictamenTypeCatalogSchemaDefinition },
      { name: DictamenStatusCatalogSchema.name, schema: DictamenStatusCatalogSchemaDefinition },
    ]),
  ],
  providers: [SeederService],
  exports: [MongooseModule],
})
export class CatalogsModule {}
