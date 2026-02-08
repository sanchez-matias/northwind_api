import { Router } from "express";
import { SupplierController } from "./controller";
import { SupplierService } from "../services/supplier.service";

export class SuppliersRoutes {
  static get routes(): Router {
    const router = Router();
    const service = new SupplierService();
    const controller = new SupplierController(service);

    router.get("/:supplierId", controller.getById); // Get 1 by ID

    router.get("/", controller.getMany); // Get many (LIMIT, OFFSET and Q comming on optional query params)

    router.post("/", controller.create);

    router.put("/", controller.modify);

    router.delete("/:supplierId", controller.deleteSigle); // Delete 1 by ID

    router.delete("/", controller.deleteMany); // Delete many (ids comming on body)

    return router;
  }
}
