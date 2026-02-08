export class CreateSupplierDto {
  private constructor(
    public readonly supplierName: string,
    public readonly address: string,
    public readonly city: string,
    public readonly postalCode: string,
    public readonly country: string,
    public readonly phone: string,
    public readonly contactName?: string,
  ) {}
  
  static create(object: { [key: string]: any }): [string?, CreateSupplierDto?] {
    const {
      supplierName,
      address,
      city,
      postalCode,
      country,
      phone,
      contactName,
    } = object;

    if (!supplierName || typeof supplierName !== "string")
      return ["Bad request on supplierName", undefined];

    if (!address || typeof address !== "string")
      return ["Bad request on address", undefined];

    if (!city || typeof city !== "string")
      return ["Bad request on city", undefined];
    
    if (!postalCode || typeof postalCode !== "string")
      return ["Bad request on postalCode", undefined];

    if (!country || typeof country !== "string")
      return ["Bad request on country", undefined];

    if (!phone || typeof phone !== "string")
      return ["Bad request on phone", undefined];
    
    if (contactName && typeof contactName !== "string")
      return ["Bad request on contactName", undefined];

    return [
      undefined,
      new CreateSupplierDto(
        supplierName,
        address,
        city,
        postalCode,
        country,
        phone,
        contactName,
      ),
    ];
  }
}
