export class CreateCategoryDto {
  private constructor(
    public readonly categoryName: string,
    public readonly description?: string,
  ) {}
  
  static create(object: { [key: string]: any }): [string?, CreateCategoryDto?] {
    const {
      categoryName,
      description,
    } = object;

    if (!categoryName || typeof categoryName !== "string")
      return ["Bad request on Category Name", undefined];
    
    if (description && typeof description !== "string")
      return ["Bad request on Category Description", undefined];

    return [
      undefined,
      new CreateCategoryDto(
        categoryName,
        description,
      ),
    ];
  }
}
