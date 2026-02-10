

export class DeleteCategoryDto {
  private constructor(public readonly categoryIds: number[]) {}

  static create(object: { [key: string]: any }): [string?, DeleteCategoryDto?] {
    const { suppliersIds: categoryIds } = object;

    if (!categoryIds) return ["The parameter categoryIds has not been sent"];

    if (!Array.isArray(categoryIds))
      return ["The body parameter categoryIds must be an array"];

    if (!categoryIds.every((id) => Number.isInteger(id)))
      return ["The array categoryIds must be composed solely of integer numbers"];

    return [undefined, new DeleteCategoryDto(categoryIds)];
  }
}
