import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { initExamenFisicoForm } from './init-form.helper';

/**
 * Sección de examen físico
 */
@Component({
  selector: 'app-examen-fisico',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './examen-fisico.component.html',
  styleUrl: './examen-fisico.component.scss',
})
export class ExamenFisicoComponent implements OnInit {
  private readonly fb = inject(FormBuilder);

  form!: FormGroup;

  ngOnInit(): void {
    this.form = initExamenFisicoForm(this.fb);
  }

  calculateBMI(): number | null {
    const weight = this.form.get('weight')?.value;
    const height = this.form.get('height')?.value;
    if (weight && height && height > 0) {
      const heightM = height / 100;
      return Math.round((weight / (heightM * heightM)) * 10) / 10;
    }
    return null;
  }
}
