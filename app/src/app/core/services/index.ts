export { CatalogsService } from './catalogs.service';
export { DictamenService } from './dictamen.service';
export { PdfService } from './pdf.service';

// DTOs
export {
  IVitalSignsDto,
  IApplicantDto,
  IPatientDto,
  IAffiliationDataDto,
  IAnamnesisDto,
  IPhysicalExamDto,
  IDiagnosisDto,
  IDeficiencyDto,
  IRoleOccupationalDto,
  ISummaryDto,
  ICreateDictamenDto,
} from './dtos';

// PDF Types
export {
  IPdfConfig,
  IPdfSection,
  IPdfContent,
  IPdfParagraph,
  IPdfTable,
  IPdfList,
  IPdfKeyValue,
} from './pdf';
