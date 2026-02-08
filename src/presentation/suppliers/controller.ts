import { Request, Response } from "express";
import { SupplierService } from "../services/supplier.service";
import { CustomError } from "../../domain/errors/custom-error";
import {
  CreateSupplierDto,
  DeleteSupplierDto,
  PaginationDto,
  UpdateSupplierDto,
} from "../../domain";

export class SupplierController {
  constructor(private readonly supplierService: SupplierService) {}

  private handleError = (error: unknown, res: Response) => {
    if (error instanceof CustomError) {
      return res.status(error.statusCode).json({ error: error.message });
    }

    console.log(`${error}`);
    return res.status(500).json({ error: "Internal server error" });
  };

  getById = async (req: Request, res: Response) => {
    const id = +req.params.supplierId;
    console.log(id);
    if (!id) return res.status(400).json({ error: `Incorrect format for ID` });

    this.supplierService
      .getSupplierById(id)
      .then((supplier) => res.json(supplier))
      .catch((error) => this.handleError(error, res));
  };

  getMany = async (req: Request, res: Response) => {
    const { page = 1, limit = 10, query = '' } = req.query;
    const [error, paginationDto] = PaginationDto.create(+page, +limit);

    if (error) return res.status(400).json({error});

    this.supplierService
      .getSuppliers(paginationDto!, query.toString())
      .then((suppliers) => res.json(suppliers))
      .catch((error) => this.handleError(error, res));
  };

  create = async (req: Request, res: Response) => {
    const [error, creationDto] = CreateSupplierDto.create(req.body);
    if (error) return res.status(400).json({ error });

    this.supplierService
      .createSupplier(creationDto!)
      .then((supplier) => res.status(201).json(supplier))
      .catch((error) => this.handleError(error, res));
  };

  modify = async (req: Request, res: Response) => {
    const [error, updateDto] = UpdateSupplierDto.create(req.body);
    if (error) return res.status(400).json({ error });

    this.supplierService
      .modifySupplier(updateDto!)
      .then((supplier) => res.json(supplier))
      .catch((error) => this.handleError(error, res));
  };

  deleteSigle = async (req: Request, res: Response) => {
    const supplierId = +req.params.supplierId;
    if (!supplierId)
      return res.status(400).json({ error: `Incorrect format for ID` });

    this.supplierService
      .deleteSuppliers([supplierId])
      .then((deleted) => res.json(deleted))
      .catch((error) => this.handleError(error, res));
  };

  deleteMany = async (req: Request, res: Response) => {
    const [error, deleteDto] = DeleteSupplierDto.create(req.body);
    if (error) return res.status(400).json({ error });

    this.supplierService
      .deleteSuppliers(deleteDto!.suppliersIds)
      .then((deleted) => res.json(deleted))
      .catch((error) => this.handleError(error, res));
  };
}
