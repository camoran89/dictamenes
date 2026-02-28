import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { initRolOcupacionalForm } from './init-form.helper';

/**
 * Sección de rol ocupacional según Decreto 1507 de 2014
 */
@Component({
  selector: 'app-rol-ocupacional',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './rol-ocupacional.component.html',
  styleUrl: './rol-ocupacional.component.scss',
})
export class RolOcupacionalComponent implements OnInit {
  private readonly fb = inject(FormBuilder);

  form!: FormGroup;

  ngOnInit(): void {
    this.form = initRolOcupacionalForm(this.fb);
  }

  getTotalRoleOccupational(): number {
    const values = [
      this.form.get('levelOfStudies')?.value || 0,
      this.form.get('occupation')?.value || 0,
      this.form.get('age')?.value || 0,
      this.form.get('psychicIntegration')?.value || 0,
      this.form.get('socialIntegration')?.value || 0,
    ];
    return values.reduce((sum, val) => sum + val, 0);
  }
}
