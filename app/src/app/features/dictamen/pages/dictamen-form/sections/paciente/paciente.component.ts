import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CatalogsService } from '../../../../../../core/services';
import {
  IDocumentType,
  IBiologicalGender,
  IMaritalStatus,
  IEducationLevel,
  IDepartment,
  ICity,
} from '../../../../../../core/models';
import { initPacienteForm } from './init-form.helper';
import { loadPacienteCatalogs } from './load-catalogs.helper';
import { setupAgeCalculation } from './setup-age-calculation.helper';

/**
 * Sección de datos del paciente
 */
@Component({
  selector: 'app-paciente',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './paciente.component.html',
  styleUrl: './paciente.component.scss',
})
export class PacienteComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly catalogsService = inject(CatalogsService);

  form!: FormGroup;
  documentTypes = signal<IDocumentType[]>([]);
  genders = signal<IBiologicalGender[]>([]);
  maritalStatuses = signal<IMaritalStatus[]>([]);
  educationLevels = signal<IEducationLevel[]>([]);
  departments = signal<IDepartment[]>([]);
  cities = signal<ICity[]>([]);
  calculatedAge = signal<number | null>(null);

  ngOnInit(): void {
    this.form = initPacienteForm(this.fb);
    loadPacienteCatalogs(
      this.catalogsService,
      this.documentTypes,
      this.genders,
      this.maritalStatuses,
      this.educationLevels,
      this.departments
    );
    setupAgeCalculation(this.form, this.calculatedAge);
  }

  onDepartmentChange(): void {
    const deptCode = this.form.get('departmentCode')?.value;
    if (deptCode) {
      this.catalogsService.getCities(deptCode).subscribe({
        next: (cities) => this.cities.set(cities),
      });
    } else {
      this.cities.set([]);
    }
    this.form.get('cityCode')?.setValue('');
  }
}
