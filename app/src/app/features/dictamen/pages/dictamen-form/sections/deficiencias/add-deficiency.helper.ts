import { FormBuilder, FormArray, Validators } from '@angular/forms';

/**
 * Agrega una deficiencia al FormArray
 */
export function addDeficiencyToForm(fb: FormBuilder, deficienciesArray: FormArray): void {
  const deficiencyForm = fb.group({
    chapterId: ['', Validators.required],
    classId: [''],
    deficiencyPercentage: [0, [Validators.required, Validators.min(0), Validators.max(100)]],
    clinicalFindings: [''],
    justification: [''],
  });
  deficienciesArray.push(deficiencyForm);
}
