import { Router } from "express";
import { CategoryController } from "./controller";
import { CategoryService } from "../services/category.service";

export class CategoriesRoutes {
  static get routes():Router {
    const router = Router();
    const service = new CategoryService();
    const controller = new CategoryController(service);

    router.get('/', controller.getMany);

    router.get('/:categoryId', controller.getById);

    router.post('/', controller.create);

    router.put('/', controller.modify);

    router.delete('/', controller.deleteMany);
    
    router.delete('/:categoryId', controller.deleteSingle);
    
    return router;
  }
}