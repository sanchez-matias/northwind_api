import { Op } from "sequelize";
import { CategoryModel } from "../../data";
import { CustomError, PaginationDto, UpdateCategoryDto, CreateCategoryDto } from "../../domain";

export class CategoryService {

  constructor() {}

  async getCategories(paginationDto: PaginationDto, query: string) {
    const { page, limit } = paginationDto;
    
    const [categories, totalCategories] = await Promise.all([

      CategoryModel.findAll({
        where: !query ? {} : { 
          categoryName: { [Op.like]: `%${query}%` }
        },
        limit: limit,
        offset: (page - 1) * limit,
      }),

      CategoryModel.count({
        where: !query ? {} : { 
        categoryName: { [Op.like]: `%${query}%` } }
      }),

    ]);

    const totalPages = (totalCategories % limit === 0)
      ? totalCategories / limit
      : (totalCategories / limit | 0) + 1

    return {
      page,
      limit,
      totalCategories,
      totalPages,
      categories: categories.map((category) => ({
        id: category.categoryId,
        name: category.categoryName,
        description: category.description,
      })),
    };
  }

  async getCategoryById(categoryId: number) {
    const category = await CategoryModel.findByPk(categoryId);
    if (!category)
      throw CustomError.notFound(`Category with ID ${categoryId} not found`);

    return {
      id: category.categoryId,
      name: category.categoryName,
      description: category.description,
    };
  }
  
  async createCategory(createDto: CreateCategoryDto) {
    const [category, created] = await CategoryModel.findOrCreate({
      where: { categoryName: createDto.categoryName },
      defaults: {
        categoryName: createDto.categoryName,
        description: createDto.description,
      },
    });
    
    if (!created)
      throw CustomError.badRequest(
        `Cateogry with name ${category.categoryName} already exists`,
      );

    return {
      id: category.categoryId,
      name: category.categoryName,
      description: category.description,
    };
  }

  async modifyCategory(updateDto: UpdateCategoryDto) {
    const [affectedRowsCount] = await CategoryModel.update(
      {
        categoryName: updateDto.categoryName,
        description: updateDto.description,
      },
      { where: { categoryId: updateDto.categoryId } },
    );

    if (affectedRowsCount === 0)
      throw CustomError.notFound(
        `Category with ID ${updateDto.categoryId} not found`,
      );

    return { affectedRowsCount };
  }

  async deleteCategories(categoryIds: number[]) {
    const existingCategories = await CategoryModel.findAll({
      where: { categoryId: { [Op.in]: categoryIds } },
      attributes: ['categoryId'],
    });

    const existingIds = existingCategories.map(c => c.categoryId);
    const missingIds = categoryIds.filter(id => !existingIds.includes(id));
    const deletedRows = await CategoryModel.destroy({
      where: { categoryId: { [Op.in]: existingIds } },
    });

    return { 
      deletedRows, 
      missingIds,
    };
  }

}