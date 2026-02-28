import { FormBuilder, FormGroup, FormArray } from '@angular/forms';
import { addDeficiencyToForm } from './add-deficiency.helper';

/**
 * Inicializa el formulario de deficiencias con una deficiencia vacía
 */
export function initDeficienciasForm(fb: FormBuilder): FormGroup {
  const form = fb.group({
    deficiencies: fb.array([]),
  });
  addDeficiencyToForm(fb, form.get('deficiencies') as FormArray);
  return form;
}
