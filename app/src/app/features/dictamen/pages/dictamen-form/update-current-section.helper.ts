import { Router } from '@angular/router';
import { WritableSignal } from '@angular/core';
import { findCurrentSectionIndex } from './update-section.helper';
import { IFormSection } from './form-section.interface';

/**
 * Actualiza el signal de la sección actual basándose en la URL
 */
export function updateCurrentSection(
  router: Router,
  sections: IFormSection[],
  currentSectionIndex: WritableSignal<number>
): void {
  const index = findCurrentSectionIndex(router, sections);
  currentSectionIndex.set(index);
}
