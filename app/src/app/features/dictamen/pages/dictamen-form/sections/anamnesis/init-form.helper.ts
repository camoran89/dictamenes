import { FormBuilder, FormGroup } from '@angular/forms';

/**
 * Inicializa el formulario de anamnesis
 */
export function initAnamnesisForm(fb: FormBuilder): FormGroup {
  return fb.group({
    chiefComplaint: [''],
    presentIllness: [''],
    pastMedicalHistory: [''],
    surgicalHistory: [''],
    familyHistory: [''],
    socialHistory: [''],
    medications: [''],
    allergies: [''],
  });
}
