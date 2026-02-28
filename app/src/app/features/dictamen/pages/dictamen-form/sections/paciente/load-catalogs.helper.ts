import { WritableSignal } from '@angular/core';
import { CatalogsService } from '../../../../../../core/services';
import {
  IDocumentType,
  IBiologicalGender,
  IMaritalStatus,
  IEducationLevel,
  IDepartment,
} from '../../../../../../core/models';

/**
 * Carga los catálogos para paciente
 */
export function loadPacienteCatalogs(
  catalogsService: CatalogsService,
  documentTypes: WritableSignal<IDocumentType[]>,
  genders: WritableSignal<IBiologicalGender[]>,
  maritalStatuses: WritableSignal<IMaritalStatus[]>,
  educationLevels: WritableSignal<IEducationLevel[]>,
  departments: WritableSignal<IDepartment[]>
): void {
  catalogsService.getDocumentTypes().subscribe({
    next: (types) => documentTypes.set(types),
  });

  catalogsService.getBiologicalGenders().subscribe({
    next: (g) => genders.set(g),
  });

  catalogsService.getMaritalStatuses().subscribe({
    next: (statuses) => maritalStatuses.set(statuses),
  });

  catalogsService.getEducationLevels().subscribe({
    next: (levels) => educationLevels.set(levels),
  });

  catalogsService.getDepartments().subscribe({
    next: (depts) => departments.set(depts),
  });
}
