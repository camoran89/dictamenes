import { FormBuilder, FormGroup, FormArray } from '@angular/forms';
import { addDiagnosisToForm } from './add-diagnosis.helper';

/**
 * Inicializa el formulario de diagnósticos con un diagnóstico vacío
 */
export function initDiagnosticosForm(fb: FormBuilder): FormGroup {
  const form = fb.group({
    diagnoses: fb.array([]),
  });
  addDiagnosisToForm(fb, form.get('diagnoses') as FormArray);
  return form;
}
