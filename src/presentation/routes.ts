import { Router } from "express";
import { SuppliersRoutes } from "./suppliers/routes";
import { CategoriesRoutes } from "./categories/routes";

export class AppRoutes {
  static get routes():Router {
    const router = Router();

    router.use('/api/v1/suppliers', SuppliersRoutes.routes);
    router.use('/api/v1/categories', CategoriesRoutes.routes);
    
    return router;
  }
}