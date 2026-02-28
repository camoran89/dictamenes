import { WritableSignal } from '@angular/core';
import { CatalogsService } from '../../../../../../core/services';
import { IDocumentType } from '../../../../../../core/models';

/**
 * Carga los catálogos para solicitante
 */
export function loadSolicitanteCatalogs(
  catalogsService: CatalogsService,
  documentTypes: WritableSignal<IDocumentType[]>
): void {
  catalogsService.getDocumentTypes().subscribe({
    next: (types) => {
      documentTypes.set(types);
    },
  });
}
