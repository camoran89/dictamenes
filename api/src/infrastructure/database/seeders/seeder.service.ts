import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { DeficiencyChapterCatalogSchema } from '../schemas/catalogs/deficiency-chapter-catalog.schema';
import { SeverityGradeCatalogSchema } from '../schemas/catalogs/severity-grade-catalog.schema';
import { OccupationalRoleClassCatalogSchema } from '../schemas/catalogs/occupational-role-class-catalog.schema';
import { DepartmentCatalogSchema } from '../schemas/catalogs/department-catalog.schema';
import { CityCatalogSchema } from '../schemas/catalogs/city-catalog.schema';
import { EpsCatalogSchema } from '../schemas/catalogs/eps-catalog.schema';
import { AfpCatalogSchema } from '../schemas/catalogs/afp-catalog.schema';
import { ArlCatalogSchema } from '../schemas/catalogs/arl-catalog.schema';
import { OtherOccupationalAreaCatalogSchema } from '../schemas/catalogs/other-occupational-area-catalog.schema';
import { ContingencyOriginCatalogSchema } from '../schemas/catalogs/contingency-origin-catalog.schema';
import { BiologicalGenderCatalogSchema } from '../schemas/catalogs/biological-gender-catalog.schema';
import { MaritalStatusCatalogSchema } from '../schemas/catalogs/marital-status-catalog.schema';
import { DocumentTypeCatalogSchema } from '../schemas/catalogs/document-type-catalog.schema';
import { AffiliationTypeCatalogSchema } from '../schemas/catalogs/affiliation-type-catalog.schema';
import { EducationLevelCatalogSchema } from '../schemas/catalogs/education-level-catalog.schema';
import { QualificationReasonCatalogSchema } from '../schemas/catalogs/qualification-reason-catalog.schema';
import { DictamenTypeCatalogSchema } from '../schemas/catalogs/dictamen-type-catalog.schema';
import { DictamenStatusCatalogSchema } from '../schemas/catalogs/dictamen-status-catalog.schema';
import { seedDeficiencyChapters } from './runners/seed-deficiency-chapters.runner';
import { seedSeverityGrades } from './runners/seed-severity-grades.runner';
import { seedOccupationalRoleClasses } from './runners/seed-occupational-role-classes.runner';
import { seedDepartments } from './runners/seed-departments.runner';
import { seedCities } from './runners/seed-cities.runner';
import { seedEps } from './runners/seed-eps.runner';
import { seedAfp } from './runners/seed-afp.runner';
import { seedArl } from './runners/seed-arl.runner';
import { seedOtherOccupationalAreas } from './runners/seed-other-occupational-areas.runner';
import { seedContingencyOrigins } from './runners/seed-contingency-origins.runner';
import { seedBiologicalGenders } from './runners/seed-biological-genders.runner';
import { seedMaritalStatuses } from './runners/seed-marital-statuses.runner';
import { seedDocumentTypes } from './runners/seed-document-types.runner';
import { seedAffiliationTypes } from './runners/seed-affiliation-types.runner';
import { seedEducationLevels } from './runners/seed-education-levels.runner';
import { seedQualificationReasons } from './runners/seed-qualification-reasons.runner';
import { seedDictamenTypes } from './runners/seed-dictamen-types.runner';
import { seedDictamenStatuses } from './runners/seed-dictamen-statuses.runner';

/**
 * Servicio para ejecutar el seeding de catálogos
 */
@Injectable()
export class SeederService implements OnModuleInit {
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
    @InjectModel(OtherOccupationalAreaCatalogSchema.name)
    private readonly otherOccupationalAreaModel: Model<OtherOccupationalAreaCatalogSchema>,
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
  ) {}

  async onModuleInit(): Promise<void> {
    await this.seed();
  }

  async seed(): Promise<void> {
    console.log('🌱 Starting database seeding...');

    await seedDeficiencyChapters(this.deficiencyChapterModel);
    await seedSeverityGrades(this.severityGradeModel);
    await seedOccupationalRoleClasses(this.occupationalRoleClassModel);
    await seedDepartments(this.departmentModel);
    await seedCities(this.cityModel);
    await seedEps(this.epsModel);
    await seedAfp(this.afpModel);
    await seedArl(this.arlModel);
    await seedOtherOccupationalAreas(this.otherOccupationalAreaModel);
    await seedContingencyOrigins(this.contingencyOriginModel);
    await seedBiologicalGenders(this.biologicalGenderModel);
    await seedMaritalStatuses(this.maritalStatusModel);
    await seedDocumentTypes(this.documentTypeModel);
    await seedAffiliationTypes(this.affiliationTypeModel);
    await seedEducationLevels(this.educationLevelModel);
    await seedQualificationReasons(this.qualificationReasonModel);
    await seedDictamenTypes(this.dictamenTypeModel);
    await seedDictamenStatuses(this.dictamenStatusModel);

    console.log('✅ Database seeding completed!');
  }
}
