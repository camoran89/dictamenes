import { FormBuilder, FormGroup, Validators } from '@angular/forms';

/**
 * Inicializa el formulario de datos generales
 */
export function initDatosGeneralesForm(fb: FormBuilder): FormGroup {
  return fb.group({
    dictamenType: ['', Validators.required],
    qualificationReason: ['', Validators.required],
    receptionDate: ['', Validators.required],
    evaluationDate: [''],
  });
}
