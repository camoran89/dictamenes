import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { initAnamnesisForm } from './init-form.helper';

/**
 * Sección de anamnesis del paciente
 */
@Component({
  selector: 'app-anamnesis',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './anamnesis.component.html',
  styleUrl: './anamnesis.component.scss',
})
export class AnamnesisComponent implements OnInit {
  private readonly fb = inject(FormBuilder);

  form!: FormGroup;

  ngOnInit(): void {
    this.form = initAnamnesisForm(this.fb);
  }
}
