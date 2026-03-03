export class UpdateCategoryDto {
  constructor(
    public readonly categoryId: number,
    public readonly categoryName?: string,
    public readonly description?: string,
  ) {}

  static create(object: { [key: string]: any }): [string?, UpdateCategoryDto?] {
    const { categoryId, categoryName, description } = object;

    if (!categoryName && !description) return ["No parameters to modify found"];

    if (!categoryId || typeof categoryId !== "number")
      return ["Bad request on categoryId", undefined];

    if (categoryName && typeof categoryName !== "string")
      return ["Bad request on Category Name", undefined];

    if (description && typeof description !== "string")
      return ["Bad request on Category Description", undefined];

    return [
      undefined,
      new UpdateCategoryDto(categoryId, categoryName, description),
    ];
  }
}
