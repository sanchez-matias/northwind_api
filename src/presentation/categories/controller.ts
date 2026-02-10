import { Request, Response } from "express";
import { CreateCategoryDto, CustomError, DeleteCategoryDto, PaginationDto, UpdateCategoryDto } from "../../domain";
import { CategoryService } from "../services/category.service";

export class CategoryController {
  constructor(private readonly categoryService: CategoryService) {}

  private handleError = (error: unknown, res: Response) => {
    if (error instanceof CustomError) {
      return res.status(error.statusCode).json({ error: error.message });
    }

    console.log(`${error}`);
    return res.status(500).json({ error: "Internal server error" });
  };

  getMany = async (req: Request, res: Response) => {
    const { page = 1, limit = 10, query = '' } = req.query;
    const [error, paginationDto] = PaginationDto.create(+page, +limit);

    if (error) return res.status(400).json({error});

    this.categoryService
      .getCategories(paginationDto!, query.toString())
      .then(categories => res.json(categories))
      .catch(error => this.handleError(error, res));
  }

  getById = async (req: Request, res: Response) => {
    const id = +req.params.categoryId;
    if (!id) return res.status(400).json({ error: `Incorrect format for ID` });

    this.categoryService.getCategoryById(id)
      .then(category => res.json(category))
      .catch(error => this.handleError(error, res));
  }

  create = async (req: Request, res: Response) => {
    const [error, creationDto] = CreateCategoryDto.create(req.body);
    if (error) return res.status(400).json({ error });

    this.categoryService.createCategory(creationDto!)
      .then(category => res.json(category))
      .catch(error => this.handleError(error, res));
  }

  modify = async (req: Request, res: Response) => {
    const [error, updateDto] = UpdateCategoryDto.create(req.body);
    if (error) return res.status(400).json({ error });

    this.categoryService.modifyCategory(updateDto!)
      .then(category => res.json(category))
      .catch(error => this.handleError(error, res));
  }

  deleteSingle = async (req: Request, res: Response) => {
    const categoryId = +req.params.categoryId;
    if (!categoryId)
      return res.status(400).json({ error: `Incorrect format for ID` });

    this.categoryService.deleteCategories([categoryId])
      .then(deleted => res.json(deleted))
      .catch(error => this.handleError(error, res));
  }

  deleteMany = async (req: Request, res: Response) => {
    const [error, deleteDto] = DeleteCategoryDto.create(req.params);
    if (error) return res.status(400).json({ error });

    this.categoryService.deleteCategories(deleteDto!.categoryIds)
      .then(deleted => res.json(deleted))
      .catch(error => this.handleError(error, res));
  }
}
