/**
 * Interfaz para párrafo en PDF
 */
export interface IPdfParagraph {
  type: 'paragraph';
  text: string;
  bold?: boolean;
  italic?: boolean;
}
