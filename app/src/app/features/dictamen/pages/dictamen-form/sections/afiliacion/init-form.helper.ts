import { FormBuilder, FormGroup, Validators } from '@angular/forms';

/**
 * Inicializa el formulario de afiliación
 */
export function initAfiliacionForm(fb: FormBuilder): FormGroup {
  return fb.group({
    affiliationType: ['', Validators.required],
    epsCode: [''],
    afpCode: [''],
    arlCode: [''],
    affiliationDate: [''],
  });
}
