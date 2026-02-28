import { WritableSignal } from '@angular/core';
import { DictamenService } from '../../../../core/services/dictamen.service';
import { IDictamen } from '../../../../core/models/dictamen.interface';

/**
 * Carga un dictamen por su ID
 */
export function loadDictamenById(
  id: string,
  dictamenService: DictamenService,
  dictamen: WritableSignal<IDictamen | null>,
  loading: WritableSignal<boolean>,
  error: WritableSignal<string | null>
): void {
  loading.set(true);
  dictamenService.getById(id).subscribe({
    next: (data) => {
      dictamen.set(data);
      loading.set(false);
    },
    error: () => {
      error.set('Error al cargar el dictamen');
      loading.set(false);
    },
  });
}
