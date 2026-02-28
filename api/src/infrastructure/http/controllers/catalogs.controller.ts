import { Controller, Get, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiQuery } from '@nestjs/swagger';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { DeficiencyChapterCatalogSchema } from '../../database/schemas/catalogs/deficiency-chapter-catalog.schema';
import { SeverityGradeCatalogSchema } from '../../database/schemas/catalogs/severity-grade-catalog.schema';
import { OccupationalRoleClassCatalogSchema } from '../../database/schemas/catalogs/occupational-role-class-catalog.schema';
import { DepartmentCatalogSchema } from '../../database/schemas/catalogs/department-catalog.schema';
import { CityCatalogSchema } from '../../database/schemas/catalogs/city-catalog.schema';
import { EpsCatalogSchema } from '../../database/schemas/catalogs/eps-catalog.schema';
import { AfpCatalogSchema } from '../../database/schemas/catalogs/afp-catalog.schema';
import { ArlCatalogSchema } from '../../database/schemas/catalogs/arl-catalog.schema';
import { ContingencyOriginCatalogSchema } from '../../database/schemas/catalogs/contingency-origin-catalog.schema';
import { BiologicalGenderCatalogSchema } from '../../database/schemas/catalogs/biological-gender-catalog.schema';
import { MaritalStatusCatalogSchema } from '../../database/schemas/catalogs/marital-status-catalog.schema';
import { DocumentTypeCatalogSchema } from '../../database/schemas/catalogs/document-type-catalog.schema';
import { AffiliationTypeCatalogSchema } from '../../database/schemas/catalogs/affiliation-type-catalog.schema';
import { EducationLevelCatalogSchema } from '../../database/schemas/catalogs/education-level-catalog.schema';
import { QualificationReasonCatalogSchema } from '../../database/schemas/catalogs/qualification-reason-catalog.schema';
import { DictamenTypeCatalogSchema } from '../../database/schemas/catalogs/dictamen-type-catalog.schema';
import { DictamenStatusCatalogSchema } from '../../database/schemas/catalogs/dictamen-status-catalog.schema';
import { OtherOccupationalAreaCatalogSchema } from '../../database/schemas/catalogs/other-occupational-area-catalog.schema';

/**
 * Controlador para catálogos del sistema
 */
@ApiTags('Catálogos')
@Controller('catalogs')
export class CatalogsController {
  constructor(
    @InjectModel(DeficiencyChapterCatalogSchema.name)
    private readonly deficiencyChapterModel: Model<DeficiencyChapterCatalogSchema>,
    @InjectModel(SeverityGradeCatalogSchema.name)
    private readonly severityGradeModel: Model<SeverityGradeCatalogSchema>,
    @InjectModel(OccupationalRoleClassCatalogSchema.name)
    private readonly occupationalRoleClassModel: Model<OccupationalRoleClassCatalogSchema>,
    @InjectModel(DepartmentCatalogSchema.name)
    private readonly departmentModel: Model<DepartmentCatalogSchema>,
    @InjectModel(CityCatalogSchema.name)
    private readonly cityModel: Model<CityCatalogSchema>,
    @InjectModel(EpsCatalogSchema.name)
    private readonly epsModel: Model<EpsCatalogSchema>,
    @InjectModel(AfpCatalogSchema.name)
    private readonly afpModel: Model<AfpCatalogSchema>,
    @InjectModel(ArlCatalogSchema.name)
    private readonly arlModel: Model<ArlCatalogSchema>,
    @InjectModel(ContingencyOriginCatalogSchema.name)
    private readonly contingencyOriginModel: Model<ContingencyOriginCatalogSchema>,
    @InjectModel(BiologicalGenderCatalogSchema.name)
    private readonly biologicalGenderModel: Model<BiologicalGenderCatalogSchema>,
    @InjectModel(MaritalStatusCatalogSchema.name)
    private readonly maritalStatusModel: Model<MaritalStatusCatalogSchema>,
    @InjectModel(DocumentTypeCatalogSchema.name)
    private readonly documentTypeModel: Model<DocumentTypeCatalogSchema>,
    @InjectModel(AffiliationTypeCatalogSchema.name)
    private readonly affiliationTypeModel: Model<AffiliationTypeCatalogSchema>,
    @InjectModel(EducationLevelCatalogSchema.name)
    private readonly educationLevelModel: Model<EducationLevelCatalogSchema>,
    @InjectModel(QualificationReasonCatalogSchema.name)
    private readonly qualificationReasonModel: Model<QualificationReasonCatalogSchema>,
    @InjectModel(DictamenTypeCatalogSchema.name)
    private readonly dictamenTypeModel: Model<DictamenTypeCatalogSchema>,
    @InjectModel(DictamenStatusCatalogSchema.name)
    private readonly dictamenStatusModel: Model<DictamenStatusCatalogSchema>,
    @InjectModel(OtherOccupationalAreaCatalogSchema.name)
    private readonly otherOccupationalAreaModel: Model<OtherOccupationalAreaCatalogSchema>,
  ) {}

  @Get('deficiency-chapters')
  @ApiOperation({ summary: 'Obtener capítulos de deficiencia' })
  @ApiResponse({ status: 200, description: 'Lista de capítulos de deficiencia' })
  async getDeficiencyChapters() {
    return this.deficiencyChapterModel.find({ isActive: true }).sort({ chapterNumber: 1 }).exec();
  }

  @Get('severity-grades')
  @ApiOperation({ summary: 'Obtener grados de severidad' })
  @ApiResponse({ status: 200, description: 'Lista de grados de severidad' })
  async getSeverityGrades() {
    return this.severityGradeModel.find({ isActive: true }).sort({ order: 1 }).exec();
  }

  @Get('occupational-role-classes')
  @ApiOperation({ summary: 'Obtener clases de roles ocupacionales' })
  @ApiResponse({ status: 200, description: 'Lista de clases de roles ocupacionales' })
  async getOccupationalRoleClasses() {
    return this.occupationalRoleClassModel.find({ isActive: true }).sort({ order: 1 }).exec();
  }

  @Get('departments')
  @ApiOperation({ summary: 'Obtener departamentos' })
  @ApiResponse({ status: 200, description: 'Lista de departamentos' })
  async getDepartments() {
    return this.departmentModel.find({ isActive: true }).sort({ name: 1 }).exec();
  }

  @Get('cities')
  @ApiOperation({ summary: 'Obtener ciudades' })
  @ApiQuery({ name: 'departmentCode', required: false, description: 'Filtrar por código de departamento' })
  @ApiResponse({ status: 200, description: 'Lista de ciudades' })
  async getCities(@Query('departmentCode') departmentCode?: string) {
    const filter: Record<string, unknown> = { isActive: true };
    if (departmentCode) {
      filter.departmentCode = departmentCode;
    }
    return this.cityModel.find(filter).sort({ name: 1 }).exec();
  }

  @Get('eps')
  @ApiOperation({ summary: 'Obtener EPS' })
  @ApiResponse({ status: 200, description: 'Lista de EPS' })
  async getEps() {
    return this.epsModel.find({ isActive: true }).sort({ name: 1 }).exec();
  }

  @Get('afp')
  @ApiOperation({ summary: 'Obtener AFP' })
  @ApiResponse({ status: 200, description: 'Lista de AFP' })
  async getAfp() {
    return this.afpModel.find({ isActive: true }).sort({ name: 1 }).exec();
  }

  @Get('arl')
  @ApiOperation({ summary: 'Obtener ARL' })
  @ApiResponse({ status: 200, description: 'Lista de ARL' })
  async getArl() {
    return this.arlModel.find({ isActive: true }).sort({ name: 1 }).exec();
  }

  @Get('contingency-origins')
  @ApiOperation({ summary: 'Obtener orígenes de contingencia' })
  @ApiResponse({ status: 200, description: 'Lista de orígenes de contingencia' })
  async getContingencyOrigins() {
    return this.contingencyOriginModel.find({ isActive: true }).sort({ code: 1 }).exec();
  }

  @Get('biological-genders')
  @ApiOperation({ summary: 'Obtener géneros biológicos' })
  @ApiResponse({ status: 200, description: 'Lista de géneros biológicos' })
  async getBiologicalGenders() {
    return this.biologicalGenderModel.find({ isActive: true }).sort({ code: 1 }).exec();
  }

  @Get('marital-statuses')
  @ApiOperation({ summary: 'Obtener estados civiles' })
  @ApiResponse({ status: 200, description: 'Lista de estados civiles' })
  async getMaritalStatuses() {
    return this.maritalStatusModel.find({ isActive: true }).sort({ code: 1 }).exec();
  }

  @Get('document-types')
  @ApiOperation({ summary: 'Obtener tipos de documento' })
  @ApiResponse({ status: 200, description: 'Lista de tipos de documento' })
  async getDocumentTypes() {
    return this.documentTypeModel.find({ isActive: true }).sort({ code: 1 }).exec();
  }

  @Get('affiliation-types')
  @ApiOperation({ summary: 'Obtener tipos de afiliación' })
  @ApiResponse({ status: 200, description: 'Lista de tipos de afiliación' })
  async getAffiliationTypes() {
    return this.affiliationTypeModel.find({ isActive: true }).sort({ code: 1 }).exec();
  }

  @Get('education-levels')
  @ApiOperation({ summary: 'Obtener niveles educativos' })
  @ApiResponse({ status: 200, description: 'Lista de niveles educativos' })
  async getEducationLevels() {
    return this.educationLevelModel.find({ isActive: true }).sort({ order: 1 }).exec();
  }

  @Get('qualification-reasons')
  @ApiOperation({ summary: 'Obtener razones de calificación' })
  @ApiResponse({ status: 200, description: 'Lista de razones de calificación' })
  async getQualificationReasons() {
    return this.qualificationReasonModel.find({ isActive: true }).sort({ code: 1 }).exec();
  }

  @Get('dictamen-types')
  @ApiOperation({ summary: 'Obtener tipos de dictamen' })
  @ApiResponse({ status: 200, description: 'Lista de tipos de dictamen' })
  async getDictamenTypes() {
    return this.dictamenTypeModel.find({ isActive: true }).sort({ code: 1 }).exec();
  }

  @Get('dictamen-statuses')
  @ApiOperation({ summary: 'Obtener estados de dictamen' })
  @ApiResponse({ status: 200, description: 'Lista de estados de dictamen' })
  async getDictamenStatuses() {
    return this.dictamenStatusModel.find({ isActive: true }).sort({ order: 1 }).exec();
  }

  @Get('other-occupational-areas')
  @ApiOperation({ summary: 'Obtener otras áreas ocupacionales' })
  @ApiResponse({ status: 200, description: 'Lista de otras áreas ocupacionales' })
  async getOtherOccupationalAreas() {
    return this.otherOccupationalAreaModel.find({ isActive: true }).sort({ areaCode: 1 }).exec();
  }
}
