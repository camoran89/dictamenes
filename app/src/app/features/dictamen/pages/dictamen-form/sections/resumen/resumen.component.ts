import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { DictamenService } from '../../../../../../core/services/dictamen.service';
import { PdfService } from '../../../../../../core/services/pdf.service';
import { initResumenForm } from './init-form.helper';

/**
 * Sección de resumen y cálculo de PCL
 */
@Component({
  selector: 'app-resumen',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './resumen.component.html',
  styleUrl: './resumen.component.scss',
})
export class ResumenComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);
  private readonly dictamenService = inject(DictamenService);
  private readonly pdfService = inject(PdfService);

  form!: FormGroup;

  // Valores de ejemplo - estos vendrían del formulario completo
  deficiencyTotal = 35;
  roleOccupationalTotal = 8;

  ngOnInit(): void {
    this.form = initResumenForm(this.fb, this.deficiencyTotal, this.roleOccupationalTotal);
  }

  calculatePCL(): number {
    const deficiency = this.form.get('deficiencyTotal')?.value || 0;
    const role = this.form.get('roleOccupationalTotal')?.value || 0;
    return Math.min(deficiency + role, 100);
  }

  getClassification(): string {
    const pcl = this.calculatePCL();
    if (pcl >= 50) return 'Invalidez';
    if (pcl >= 15 && pcl < 50) return 'Incapacidad Permanente Parcial';
    if (pcl > 0 && pcl < 15) return 'Deficiencia sin Incapacidad';
    return 'Sin Pérdida de Capacidad Laboral';
  }

  getClassificationClass(): string {
    const pcl = this.calculatePCL();
    if (pcl >= 50) return 'invalid';
    if (pcl >= 15 && pcl < 50) return 'partial';
    if (pcl > 0 && pcl < 15) return 'mild';
    return 'none';
  }

  saveDraft(): void {
    console.log('Guardando borrador...');
    // Implementar lógica de guardado
  }

  submit(): void {
    if (this.form.valid) {
      console.log('Enviando dictamen...');
      // Implementar lógica de envío
    }
  }

  exportPdf(): void {
    // Datos de ejemplo para el PDF
    const dictamenData = {
      id: 'DICT-2024-001',
      dictamenType: 'PRIMERA_VEZ',
      qualificationReason: 'ORIGEN',
      createdAt: new Date().toISOString(),
      pcl: this.calculatePCL(),
      deficiencyTotal: this.form.get('deficiencyTotal')?.value,
      roleOccupationalTotal: this.form.get('roleOccupationalTotal')?.value,
    };
    
    this.pdfService.generateAndDownloadDictamen(dictamenData, 'dictamen.pdf');
  }
}
