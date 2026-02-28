import { WritableSignal } from '@angular/core';
import { CatalogsService } from '../../../../../../core/services/catalogs.service';
import { IContingencyOrigin } from '../../../../../../core/models/catalog.interface';

/**
 * Carga los catálogos para diagnósticos
 */
export function loadDiagnosticosCatalogs(
  catalogsService: CatalogsService,
  origins: WritableSignal<IContingencyOrigin[]>
): void {
  catalogsService.getContingencyOrigins().subscribe({
    next: (data: IContingencyOrigin[]) => origins.set(data),
  });
}
