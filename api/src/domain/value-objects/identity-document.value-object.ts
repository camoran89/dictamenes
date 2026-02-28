import { IIdentityDocument } from '../interfaces/identity-document.interface';
import { DocumentType } from '../enums/document-type.enum';

/**
 * Value Object para documento de identidad
 */
export class IdentityDocument implements IIdentityDocument {
  public readonly type: DocumentType;
  public readonly number: string;

  private constructor(props: IIdentityDocument) {
    this.type = props.type;
    this.number = props.number;
  }

  public static create(props: IIdentityDocument): IdentityDocument {
    return new IdentityDocument(props);
  }

  public getFormattedDocument(): string {
    return `${this.type} ${this.number}`;
  }
}
