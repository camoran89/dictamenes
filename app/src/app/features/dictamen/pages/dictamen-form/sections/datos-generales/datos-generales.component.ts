import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CatalogsService } from '../../../../../../core/services';
import { IDictamenType, IQualificationReason } from '../../../../../../core/models';
import { initDatosGeneralesForm } from './init-form.helper';
import { loadDatosGeneralesCatalogs } from './load-catalogs.helper';

/**
 * Sección de datos generales del dictamen
 */
@Component({
  selector: 'app-datos-generales',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './datos-generales.component.html',
  styleUrl: './datos-generales.component.scss',
})
export class DatosGeneralesComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly catalogsService = inject(CatalogsService);

  form!: FormGroup;
  dictamenTypes = signal<IDictamenType[]>([]);
  qualificationReasons = signal<IQualificationReason[]>([]);
  loading = signal(true);

  ngOnInit(): void {
    this.form = initDatosGeneralesForm(this.fb);
    loadDatosGeneralesCatalogs(
      this.catalogsService,
      this.dictamenTypes,
      this.qualificationReasons,
      this.loading
    );
  }

  onDictamenTypeChange(): void {
    const selectedType = this.form.get('dictamenType')?.value;
    const type = this.dictamenTypes().find((t) => t.code === selectedType);
    if (type) {
      console.log(`Tipo seleccionado: ${type.name} (${type.minAge}-${type.maxAge} años)`);
    }
  }
}
