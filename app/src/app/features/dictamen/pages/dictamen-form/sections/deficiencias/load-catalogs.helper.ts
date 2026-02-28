import { WritableSignal } from '@angular/core';
import { CatalogsService } from '../../../../../../core/services/catalogs.service';
import { IDeficiencyChapter, ISeverityGrade } from '../../../../../../core/models/catalog.interface';

/**
 * Carga los catálogos para deficiencias
 */
export function loadDeficienciasCatalogs(
  catalogsService: CatalogsService,
  chapters: WritableSignal<IDeficiencyChapter[]>,
  severityGrades: WritableSignal<ISeverityGrade[]>
): void {
  catalogsService.getDeficiencyChapters().subscribe({
    next: (data: IDeficiencyChapter[]) => chapters.set(data),
  });
  catalogsService.getSeverityGrades().subscribe({
    next: (data: ISeverityGrade[]) => severityGrades.set(data),
  });
}
