import { Component, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavigationEnd, Router, RouterLink, RouterOutlet } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { filter } from 'rxjs';
import { updateCurrentSection } from './update-current-section.helper';
import { IFormSection } from './form-section.interface';

/**
 * Componente contenedor del formulario de dictamen
 */
@Component({
  selector: 'app-dictamen-form',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink],
  templateUrl: './dictamen-form.component.html',
  styleUrl: './dictamen-form.component.scss',
})
export class DictamenFormComponent implements OnInit {
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);

  sections = signal<IFormSection[]>([
    { id: 'datos-generales', title: 'Datos Generales', route: 'datos-generales', icon: '📋', completed: false },
    { id: 'solicitante', title: 'Solicitante', route: 'solicitante', icon: '👤', completed: false },
    { id: 'paciente', title: 'Paciente', route: 'paciente', icon: '🏥', completed: false },
    { id: 'afiliacion', title: 'Afiliación', route: 'afiliacion', icon: '📄', completed: false },
    { id: 'anamnesis', title: 'Anamnesis', route: 'anamnesis', icon: '📝', completed: false },
    { id: 'examen-fisico', title: 'Examen Físico', route: 'examen-fisico', icon: '🩺', completed: false },
    { id: 'diagnosticos', title: 'Diagnósticos', route: 'diagnosticos', icon: '🔬', completed: false },
    { id: 'deficiencias', title: 'Deficiencias', route: 'deficiencias', icon: '📊', completed: false },
    { id: 'rol-ocupacional', title: 'Rol Ocupacional', route: 'rol-ocupacional', icon: '💼', completed: false },
    { id: 'resumen', title: 'Resumen', route: 'resumen', icon: '✅', completed: false },
  ]);

  currentSectionIndex = signal(0);

  ngOnInit(): void {
    updateCurrentSection(this.router, this.sections(), this.currentSectionIndex);
    
    this.router.events
      .pipe(
        filter((event) => event instanceof NavigationEnd),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe(() => {
        updateCurrentSection(this.router, this.sections(), this.currentSectionIndex);
      });
  }

  get currentSection(): IFormSection {
    return this.sections()[this.currentSectionIndex()];
  }

  get isFirstSection(): boolean {
    return this.currentSectionIndex() === 0;
  }

  get isLastSection(): boolean {
    return this.currentSectionIndex() === this.sections().length - 1;
  }

  goToPrevious(): void {
    if (!this.isFirstSection) {
      const prevIndex = this.currentSectionIndex() - 1;
      this.navigateToSection(prevIndex);
    }
  }

  goToNext(): void {
    if (!this.isLastSection) {
      const nextIndex = this.currentSectionIndex() + 1;
      this.navigateToSection(nextIndex);
    }
  }

  navigateToSection(index: number): void {
    const section = this.sections()[index];
    if (section) {
      this.currentSectionIndex.set(index);
      this.router.navigate(['/dictamenes/nuevo', section.route]);
    }
  }

  markSectionCompleted(sectionId: string): void {
    const sections = this.sections();
    const index = sections.findIndex((s) => s.id === sectionId);
    if (index >= 0) {
      sections[index].completed = true;
      this.sections.set([...sections]);
    }
  }

  getProgressPercentage(): number {
    const completed = this.sections().filter((s) => s.completed).length;
    return Math.round((completed / this.sections().length) * 100);
  }
}
