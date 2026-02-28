import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CatalogsService } from '../../../../../../core/services/catalogs.service';
import { IDeficiencyChapter, ISeverityGrade } from '../../../../../../core/models/catalog.interface';
import { initDeficienciasForm } from './init-form.helper';
import { addDeficiencyToForm } from './add-deficiency.helper';
import { loadDeficienciasCatalogs } from './load-catalogs.helper';

/**
 * Sección de deficiencias según Decreto 1507 de 2014
 */
@Component({
  selector: 'app-deficiencias',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './deficiencias.component.html',
  styleUrl: './deficiencias.component.scss',
})
export class DeficienciasComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly catalogsService = inject(CatalogsService);

  form!: FormGroup;
  chapters = signal<IDeficiencyChapter[]>([]);
  severityGrades = signal<ISeverityGrade[]>([]);

  ngOnInit(): void {
    this.form = initDeficienciasForm(this.fb);
    loadDeficienciasCatalogs(this.catalogsService, this.chapters, this.severityGrades);
  }

  get deficienciesArray(): FormArray {
    return this.form.get('deficiencies') as FormArray;
  }

  addDeficiency(): void {
    addDeficiencyToForm(this.fb, this.deficienciesArray);
  }

  removeDeficiency(index: number): void {
    if (this.deficienciesArray.length > 1) {
      this.deficienciesArray.removeAt(index);
    }
  }

  onChapterChange(_index: number, _chapterId: string): void {
    // El capítulo seleccionado determina el contexto de la deficiencia
    // Los grados de severidad se cargan de forma global
  }

  getTotalDeficiency(): number {
    return this.deficienciesArray.controls.reduce((sum, control) => {
      const value = control.get('deficiencyPercentage')?.value || 0;
      return sum + value;
    }, 0);
  }
}
