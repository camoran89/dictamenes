import { WritableSignal } from '@angular/core';
import { CatalogsService } from '../../../../../../core/services';
import { IDictamenType, IQualificationReason } from '../../../../../../core/models';

/**
 * Carga los catálogos para datos generales
 */
export function loadDatosGeneralesCatalogs(
  catalogsService: CatalogsService,
  dictamenTypes: WritableSignal<IDictamenType[]>,
  qualificationReasons: WritableSignal<IQualificationReason[]>,
  loading: WritableSignal<boolean>
): void {
  catalogsService.getDictamenTypes().subscribe({
    next: (types) => {
      dictamenTypes.set(types);
    },
  });

  catalogsService.getQualificationReasons().subscribe({
    next: (reasons) => {
      qualificationReasons.set(reasons);
      loading.set(false);
    },
  });
}
