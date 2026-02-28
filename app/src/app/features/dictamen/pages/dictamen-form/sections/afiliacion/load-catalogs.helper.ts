import { WritableSignal } from '@angular/core';
import { CatalogsService } from '../../../../../../core/services';
import { IAffiliationType, IEps, IAfp, IArl } from '../../../../../../core/models';

/**
 * Carga los catálogos para afiliación
 */
export function loadAfiliacionCatalogs(
  catalogsService: CatalogsService,
  affiliationTypes: WritableSignal<IAffiliationType[]>,
  epsList: WritableSignal<IEps[]>,
  afpList: WritableSignal<IAfp[]>,
  arlList: WritableSignal<IArl[]>
): void {
  catalogsService.getAffiliationTypes().subscribe({
    next: (types) => affiliationTypes.set(types),
  });

  catalogsService.getEps().subscribe({
    next: (eps) => epsList.set(eps),
  });

  catalogsService.getAfp().subscribe({
    next: (afp) => afpList.set(afp),
  });

  catalogsService.getArl().subscribe({
    next: (arl) => arlList.set(arl),
  });
}
