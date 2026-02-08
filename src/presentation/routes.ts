import { Router } from "express";
import { SuppliersRoutes } from "./suppliers/routes";

export class AppRoutes {
  static get routes():Router {
    const router = Router();

    router.use('/api/v1/suppliers', SuppliersRoutes.routes);
    
    return router;
  }
}