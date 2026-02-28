import { FormBuilder, FormGroup, Validators } from '@angular/forms';

/**
 * Inicializa el formulario de resumen
 */
export function initResumenForm(
  fb: FormBuilder,
  deficiencyTotal: number,
  roleOccupationalTotal: number
): FormGroup {
  return fb.group({
    deficiencyTotal: [deficiencyTotal, [Validators.required, Validators.min(0), Validators.max(100)]],
    roleOccupationalTotal: [roleOccupationalTotal, [Validators.required, Validators.min(0), Validators.max(15)]],
    observations: [''],
    recommendations: [''],
    conclusions: ['', Validators.required],
    appealDeadline: [''],
    notificationDate: [''],
  });
}
