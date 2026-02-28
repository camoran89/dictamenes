import { FormBuilder, FormGroup, Validators } from '@angular/forms';

/**
 * Inicializa el formulario de rol ocupacional
 */
export function initRolOcupacionalForm(fb: FormBuilder): FormGroup {
  return fb.group({
    levelOfStudies: [0, [Validators.min(0), Validators.max(3)]],
    occupation: [0, [Validators.min(0), Validators.max(3)]],
    age: [0, [Validators.min(0), Validators.max(3)]],
    psychicIntegration: [0, [Validators.min(0), Validators.max(3)]],
    socialIntegration: [0, [Validators.min(0), Validators.max(3)]],
    comments: [''],
  });
}
