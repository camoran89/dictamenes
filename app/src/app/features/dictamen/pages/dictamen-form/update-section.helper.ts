import { Router } from '@angular/router';

/**
 * Actualiza el índice de la sección actual basándose en la URL
 */
export function findCurrentSectionIndex(
  router: Router,
  sections: Array<{ route: string }>
): number {
  const currentUrl = router.url;
  const index = sections.findIndex((s) => currentUrl.includes(s.route));
  return index >= 0 ? index : 0;
}
