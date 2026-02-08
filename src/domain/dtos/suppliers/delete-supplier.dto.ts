export class DeleteSupplierDto {
  private constructor(public readonly suppliersIds: number[]) {}

  static create(object: { [key: string]: any }): [string?, DeleteSupplierDto?] {
    const { suppliersIds } = object;

    if (!suppliersIds) return ["The parameter suppliersIds has not been sent"];

    if (!Array.isArray(suppliersIds))
      return ["The body parameter suppliersIds must be an array"];

    if (!suppliersIds.every((id) => Number.isInteger(id)))
      return ["The array suppliersIds must be composed solely of integer numbers"];

    return [undefined, new DeleteSupplierDto(suppliersIds)];
  }
}
