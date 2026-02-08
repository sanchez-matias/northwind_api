export class UpdateSupplierDto {
  private constructor(
    public readonly supplierId: number,
    public readonly supplierName?: string,
    public readonly address?: string,
    public readonly city?: string,
    public readonly postalCode?: string,
    public readonly country?: string,
    public readonly phone?: string,
    public readonly contactName?: string,
  ) {}

  static create(object: { [key: string]: any }): [string?, UpdateSupplierDto?] {
    const {
      supplierId,
      supplierName,
      address,
      city,
      postalCode,
      country,
      phone,
      contactName,
    } = object;

    if (
      !supplierName &&
      !address &&
      !city &&
      !postalCode &&
      !country &&
      !phone &&
      !contactName
    ) return ["no attributes to modify found"];

    if (!supplierId || typeof supplierId !== "number")
      return ["bad request on supplierId"];

    if (supplierName && typeof supplierName !== "string")
      return ["supplierName must be a string"];

    if (address && typeof address !== "string")
      return ["address must be a string"];

    if (city && typeof city !== "string") return ["city must be a string"];

    if (postalCode && typeof postalCode !== "string")
      return ["postalCode must be a string"];

    if (country && typeof country !== "string")
      return ["country must be a ISO 3166-1 alpha-2 string. e.g.: US, AR, CA"];

    if (phone && typeof phone !== "string") return ["phone must be a string"];

    if (contactName && typeof contactName !== "string")
      return ["contactName must be a string"];

    return [
      undefined,
      new UpdateSupplierDto(
        supplierId,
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
