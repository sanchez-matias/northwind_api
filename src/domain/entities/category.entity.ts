import { CustomError } from "../errors/custom-error";

export class CategoryEntity {
  constructor(
    public categoryId: number,
    public categoryName: string,
    public description?: string,
  ) {}

  static fromObject(obj: { [key: string]: any }) {
    const { categoryId, categoryName, description } = obj;

    if (!categoryId || typeof categoryId !== 'number') throw CustomError.badRequest('Category ID must be a number');
    if (!categoryName || typeof categoryName !== 'string') throw CustomError.badRequest('Category Name must be a string');
    if (description && typeof description !== 'string') throw CustomError.badRequest('Category Description must be a string');

    return new CategoryEntity(categoryId, categoryName, description);
  }
}
