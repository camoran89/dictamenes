import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CatalogsService } from '../../../../../../core/services';
import { IAffiliationType, IEps, IAfp, IArl } from '../../../../../../core/models';
import { initAfiliacionForm } from './init-form.helper';
import { loadAfiliacionCatalogs } from './load-catalogs.helper';

/**
 * Sección de datos de afiliación
 */
@Component({
  selector: 'app-afiliacion',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './afiliacion.component.html',
  styleUrl: './afiliacion.component.scss',
})
export class AfiliacionComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly catalogsService = inject(CatalogsService);

  form!: FormGroup;
  affiliationTypes = signal<IAffiliationType[]>([]);
  epsList = signal<IEps[]>([]);
  afpList = signal<IAfp[]>([]);
  arlList = signal<IArl[]>([]);

  ngOnInit(): void {
    this.form = initAfiliacionForm(this.fb);
    loadAfiliacionCatalogs(
      this.catalogsService,
      this.affiliationTypes,
      this.epsList,
      this.afpList,
      this.arlList
    );
  }
}
