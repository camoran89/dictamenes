import { Routes } from '@angular/router';

/**
 * Rutas del módulo de dictámenes con lazy loading por sección
 */
export const DICTAMEN_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/dictamen-list/dictamen-list.component').then(
        (m) => m.DictamenListComponent
      ),
  },
  {
    path: 'nuevo',
    loadComponent: () =>
      import('./pages/dictamen-form/dictamen-form.component').then(
        (m) => m.DictamenFormComponent
      ),
    children: [
      {
        path: '',
        redirectTo: 'datos-generales',
        pathMatch: 'full',
      },
      {
        path: 'datos-generales',
        loadComponent: () =>
          import(
            './pages/dictamen-form/sections/datos-generales/datos-generales.component'
          ).then((m) => m.DatosGeneralesComponent),
      },
      {
        path: 'solicitante',
        loadComponent: () =>
          import(
            './pages/dictamen-form/sections/solicitante/solicitante.component'
          ).then((m) => m.SolicitanteComponent),
      },
      {
        path: 'paciente',
        loadComponent: () =>
          import(
            './pages/dictamen-form/sections/paciente/paciente.component'
          ).then((m) => m.PacienteComponent),
      },
      {
        path: 'afiliacion',
        loadComponent: () =>
          import(
            './pages/dictamen-form/sections/afiliacion/afiliacion.component'
          ).then((m) => m.AfiliacionComponent),
      },
      {
        path: 'anamnesis',
        loadComponent: () =>
          import(
            './pages/dictamen-form/sections/anamnesis/anamnesis.component'
          ).then((m) => m.AnamnesisComponent),
      },
      {
        path: 'examen-fisico',
        loadComponent: () =>
          import(
            './pages/dictamen-form/sections/examen-fisico/examen-fisico.component'
          ).then((m) => m.ExamenFisicoComponent),
      },
      {
        path: 'diagnosticos',
        loadComponent: () =>
          import(
            './pages/dictamen-form/sections/diagnosticos/diagnosticos.component'
          ).then((m) => m.DiagnosticosComponent),
      },
      {
        path: 'deficiencias',
        loadComponent: () =>
          import(
            './pages/dictamen-form/sections/deficiencias/deficiencias.component'
          ).then((m) => m.DeficienciasComponent),
      },
      {
        path: 'rol-ocupacional',
        loadComponent: () =>
          import(
            './pages/dictamen-form/sections/rol-ocupacional/rol-ocupacional.component'
          ).then((m) => m.RolOcupacionalComponent),
      },
      {
        path: 'resumen',
        loadComponent: () =>
          import(
            './pages/dictamen-form/sections/resumen/resumen.component'
          ).then((m) => m.ResumenComponent),
      },
    ],
  },
  {
    path: ':id',
    loadComponent: () =>
      import('./pages/dictamen-detail/dictamen-detail.component').then(
        (m) => m.DictamenDetailComponent
      ),
  },
  {
    path: ':id/editar',
    loadComponent: () =>
      import('./pages/dictamen-form/dictamen-form.component').then(
        (m) => m.DictamenFormComponent
      ),
  },
];
