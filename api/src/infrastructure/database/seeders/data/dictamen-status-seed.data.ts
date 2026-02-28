/**
 * Datos semilla para catálogo de estados del dictamen
 */
export const DICTAMEN_STATUS_SEED_DATA = [
  {
    code: 'BORRADOR',
    name: 'Borrador',
    description: 'Dictamen en proceso de elaboración',
    order: 1,
    isActive: true,
  },
  {
    code: 'EN_REVISION',
    name: 'En Revisión',
    description: 'Dictamen pendiente de revisión por el calificador',
    order: 2,
    isActive: true,
  },
  {
    code: 'APROBADO',
    name: 'Aprobado',
    description: 'Dictamen aprobado y listo para firma',
    order: 3,
    isActive: true,
  },
  {
    code: 'FIRMADO',
    name: 'Firmado',
    description: 'Dictamen con firma del calificador',
    order: 4,
    isActive: true,
  },
  {
    code: 'NOTIFICADO',
    name: 'Notificado',
    description: 'Dictamen notificado al afiliado',
    order: 5,
    isActive: true,
  },
  {
    code: 'EJECUTORIADO',
    name: 'Ejecutoriado',
    description: 'Dictamen en firme sin recursos pendientes',
    order: 6,
    isActive: true,
  },
  {
    code: 'ANULADO',
    name: 'Anulado',
    description: 'Dictamen anulado por error o decisión administrativa',
    order: 99,
    isActive: true,
  },
];
