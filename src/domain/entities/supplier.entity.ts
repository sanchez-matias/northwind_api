interface SupplierAttributes {
  supplierId: number;
  supplierName: string;
  address: string;
  city: string;
  postalCode: string;
  country: string;
  phone: string;
  
  contactName?: string;
}

export class SupplierEntity implements SupplierAttributes {
  private constructor(
    public supplierId: number,
    public supplierName: string,
    public address: string,
    public city: string,
    public postalCode: string,
    public country: string,
    public phone: string,

    public contactName?: string,
  ) {}

  static fromObject(object: SupplierAttributes):SupplierEntity {
    return new SupplierEntity(
      object.supplierId,
      object.supplierName,
      object.address,
      object.city,
      object.postalCode,
      object.country,
      object.phone,

      object.contactName,
    );
  }
}
