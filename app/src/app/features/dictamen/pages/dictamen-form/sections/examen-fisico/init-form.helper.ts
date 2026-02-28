import { FormBuilder, FormGroup } from '@angular/forms';

/**
 * Inicializa el formulario de examen físico
 */
export function initExamenFisicoForm(fb: FormBuilder): FormGroup {
  return fb.group({
    bloodPressure: [''],
    heartRate: [null],
    respiratoryRate: [null],
    temperature: [null],
    weight: [null],
    height: [null],
    generalAppearance: [''],
    headAndNeck: [''],
    chest: [''],
    cardiovascular: [''],
    abdomen: [''],
    extremities: [''],
    neurological: [''],
    skin: [''],
    musculoskeletal: [''],
  });
}
