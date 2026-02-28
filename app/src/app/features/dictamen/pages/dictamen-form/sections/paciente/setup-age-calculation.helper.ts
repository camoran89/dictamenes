import { FormGroup } from '@angular/forms';
import { WritableSignal } from '@angular/core';

/**
 * Configura el cálculo automático de edad basado en fecha de nacimiento
 */
export function setupAgeCalculation(
  form: FormGroup,
  calculatedAge: WritableSignal<number | null>
): void {
  form.get('birthDate')?.valueChanges.subscribe((birthDate) => {
    if (birthDate) {
      const today = new Date();
      const birth = new Date(birthDate);
      let age = today.getFullYear() - birth.getFullYear();
      const monthDiff = today.getMonth() - birth.getMonth();
      if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
        age--;
      }
      calculatedAge.set(age >= 0 ? age : null);
    } else {
      calculatedAge.set(null);
    }
  });
}
