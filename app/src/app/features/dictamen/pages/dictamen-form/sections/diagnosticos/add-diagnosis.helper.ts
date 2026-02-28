import { FormBuilder, FormArray, Validators } from '@angular/forms';

/**
 * Agrega un diagnóstico al FormArray
 */
export function addDiagnosisToForm(fb: FormBuilder, diagnosesArray: FormArray): void {
  const diagnosisForm = fb.group({
    cie10Code: ['', Validators.required],
    description: ['', Validators.required],
    isPrincipal: [false],
    originId: [''],
    structuredDate: [''],
  });
  diagnosesArray.push(diagnosisForm);
}
