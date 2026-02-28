/**
 * Interfaz para las secciones del formulario
 */
export interface IFormSection {
  id: string;
  title: string;
  route: string;
  icon: string;
  completed: boolean;
}
