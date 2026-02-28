import { FormBuilder, FormGroup, Validators } from '@angular/forms';

/**
 * Inicializa el formulario de solicitante
 */
export function initSolicitanteForm(fb: FormBuilder): FormGroup {
  return fb.group({
    name: ['', [Validators.required, Validators.minLength(3)]],
    documentType: ['', Validators.required],
    documentNumber: ['', [Validators.required, Validators.pattern(/^\d+$/)]],
    address: [''],
    phone: ['', Validators.pattern(/^[\d\s\-\+\(\)]+$/)],
    email: ['', Validators.email],
    relationship: [''],
  });
}
