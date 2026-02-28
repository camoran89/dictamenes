import { IPdfSection } from './pdf-section.interface';

/**
 * Construye secciones para el PDF desde un dictamen
 */
export function buildSectionsFromDictamen(dictamen: any): IPdfSection[] {
  const sections: IPdfSection[] = [];

  // Sección de información general
  sections.push({
    title: 'Información General',
    content: [
      {
        type: 'key-value',
        data: {
          items: [
            { key: 'Tipo de Dictamen', value: dictamen.dictamenType || 'N/A' },
            { key: 'Motivo de Calificación', value: dictamen.qualificationReason || 'N/A' },
            { key: 'Fecha', value: new Date(dictamen.createdAt).toLocaleDateString('es-CO') },
          ],
        },
      } as any,
    ],
  });

  // Sección de resumen PCL
  sections.push({
    title: 'Resumen de Calificación',
    content: [
      {
        type: 'key-value',
        data: {
          items: [
            { key: 'Total Deficiencias', value: `${dictamen.deficiencyTotal || 0}%` },
            { key: 'Rol Ocupacional', value: `${dictamen.roleOccupationalTotal || 0}%` },
            { key: 'PCL Total', value: `${dictamen.pcl || 0}%` },
          ],
        },
      } as any,
    ],
  });

  return sections;
}
