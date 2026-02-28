/**
 * Datos semilla para catálogo de razones de calificación de PCL
 * Basado en el Decreto 1507 de 2014 y normativa relacionada
 */
export const QUALIFICATION_REASON_SEED_DATA = [
  {
    code: 'PRIMERA_VEZ',
    name: 'Calificación Primera Vez',
    description: 'Primera calificación de pérdida de capacidad laboral',
    isActive: true,
  },
  {
    code: 'REVISION',
    name: 'Revisión',
    description: 'Revisión de calificación por mejoría o empeoramiento',
    isActive: true,
  },
  {
    code: 'NUEVA_CONTINGENCIA',
    name: 'Nueva Contingencia',
    description: 'Calificación por una nueva enfermedad o accidente',
    isActive: true,
  },
  {
    code: 'ACUMULACION',
    name: 'Acumulación de PCL',
    description: 'Acumulación de calificaciones previas con nueva contingencia',
    isActive: true,
  },
  {
    code: 'CONTROVERTIDA',
    name: 'Calificación Controvertida',
    description: 'Calificación derivada de controversia ante Junta Regional o Nacional',
    isActive: true,
  },
  {
    code: 'JUDICIAL',
    name: 'Orden Judicial',
    description: 'Calificación ordenada por autoridad judicial',
    isActive: true,
  },
  {
    code: 'FECHA_ESTRUCTURACION',
    name: 'Revisión Fecha de Estructuración',
    description: 'Revisión de la fecha de estructuración de la invalidez',
    isActive: true,
  },
];
