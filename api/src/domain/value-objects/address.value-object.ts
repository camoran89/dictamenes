import { IAddress } from '../interfaces/address.interface';

/**
 * Value Object para dirección
 */
export class Address implements IAddress {
  public readonly street: string;
  public readonly city: string;
  public readonly department: string;
  public readonly country: string;
  public readonly postalCode?: string;

  private constructor(props: IAddress) {
    this.street = props.street;
    this.city = props.city;
    this.department = props.department;
    this.country = props.country;
    this.postalCode = props.postalCode;
  }

  public static create(props: IAddress): Address {
    return new Address(props);
  }

  public getFullAddress(): string {
    return `${this.street}, ${this.city}, ${this.department}, ${this.country}`;
  }
}
