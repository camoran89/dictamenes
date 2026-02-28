import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { DictamenService } from '../../../../core/services/dictamen.service';
import { PdfService } from '../../../../core/services/pdf.service';
import { IDictamen } from '../../../../core/models/dictamen.interface';
import { loadDictamenById } from './load-dictamen.helper';

/**
 * Página de detalle de un dictamen
 */
@Component({
  selector: 'app-dictamen-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dictamen-detail.component.html',
  styleUrl: './dictamen-detail.component.scss',
})
export class DictamenDetailComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly dictamenService = inject(DictamenService);
  private readonly pdfService = inject(PdfService);

  dictamen = signal<IDictamen | null>(null);
  loading = signal(true);
  error = signal<string | null>(null);

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      loadDictamenById(id, this.dictamenService, this.dictamen, this.loading, this.error);
    }
  }

  goBack(): void {
    this.router.navigate(['/dictamen']);
  }

  goToEdit(): void {
    const id = this.dictamen()?.id;
    if (id) {
      this.router.navigate(['/dictamen/editar', id]);
    }
  }

  exportPdf(): void {
    const dict = this.dictamen();
    if (dict) {
      this.pdfService.generateAndDownloadDictamen(dict, `dictamen-${dict.id}.pdf`);
    }
  }

  getStatusClass(status: string): string {
    const statusMap: Record<string, string> = {
      BORRADOR: 'draft',
      EN_REVISION: 'review',
      FIRMADO: 'signed',
      NOTIFICADO: 'notified',
      APELADO: 'appealed',
    };
    return statusMap[status] || 'draft';
  }

  getStatusLabel(status: string): string {
    const labelMap: Record<string, string> = {
      BORRADOR: 'Borrador',
      EN_REVISION: 'En Revisión',
      FIRMADO: 'Firmado',
      NOTIFICADO: 'Notificado',
      APELADO: 'Apelado',
    };
    return labelMap[status] || status;
  }
}
