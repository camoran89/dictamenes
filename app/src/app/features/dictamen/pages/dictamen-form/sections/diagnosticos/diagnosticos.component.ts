import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CatalogsService } from '../../../../../../core/services/catalogs.service';
import { IContingencyOrigin } from '../../../../../../core/models/catalog.interface';
import { initDiagnosticosForm } from './init-form.helper';
import { addDiagnosisToForm } from './add-diagnosis.helper';
import { loadDiagnosticosCatalogs } from './load-catalogs.helper';

/**
 * Sección de diagnósticos CIE-10
 */
@Component({
  selector: 'app-diagnosticos',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './diagnosticos.component.html',
  styleUrl: './diagnosticos.component.scss',
})
export class DiagnosticosComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly catalogsService = inject(CatalogsService);

  form!: FormGroup;
  origins = signal<IContingencyOrigin[]>([]);

  ngOnInit(): void {
    this.form = initDiagnosticosForm(this.fb);
    loadDiagnosticosCatalogs(this.catalogsService, this.origins);
  }

  get diagnosesArray(): FormArray {
    return this.form.get('diagnoses') as FormArray;
  }

  addDiagnosis(): void {
    addDiagnosisToForm(this.fb, this.diagnosesArray);
  }

  removeDiagnosis(index: number): void {
    if (this.diagnosesArray.length > 1) {
      this.diagnosesArray.removeAt(index);
    }
  }

  setPrincipal(index: number): void {
    this.diagnosesArray.controls.forEach((control, i) => {
      control.get('isPrincipal')?.setValue(i === index);
    });
  }
}
