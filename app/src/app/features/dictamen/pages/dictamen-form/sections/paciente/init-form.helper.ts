import { FormBuilder, FormGroup, Validators } from '@angular/forms';

/**
 * Inicializa el formulario de paciente
 */
export function initPacienteForm(fb: FormBuilder): FormGroup {
  return fb.group({
    firstName: ['', [Validators.required, Validators.minLength(2)]],
    secondName: [''],
    firstLastName: ['', [Validators.required, Validators.minLength(2)]],
    secondLastName: [''],
    documentType: ['', Validators.required],
    documentNumber: ['', [Validators.required, Validators.pattern(/^\d+$/)]],
    birthDate: ['', Validators.required],
    biologicalGender: ['', Validators.required],
    maritalStatus: [''],
    educationLevel: [''],
    occupation: [''],
    address: [''],
    departmentCode: [''],
    cityCode: [''],
    phone: [''],
    email: ['', Validators.email],
  });
}
