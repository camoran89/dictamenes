import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CatalogsService } from '../../../../../../core/services';
import { IDocumentType } from '../../../../../../core/models';
import { initSolicitanteForm } from './init-form.helper';
import { loadSolicitanteCatalogs } from './load-catalogs.helper';

/**
 * Sección de datos del solicitante
 */
@Component({
  selector: 'app-solicitante',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './solicitante.component.html',
  styleUrl: './solicitante.component.scss',
})
export class SolicitanteComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly catalogsService = inject(CatalogsService);

  form!: FormGroup;
  documentTypes = signal<IDocumentType[]>([]);

  ngOnInit(): void {
    this.form = initSolicitanteForm(this.fb);
    loadSolicitanteCatalogs(this.catalogsService, this.documentTypes);
  }
}
