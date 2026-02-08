import { Op } from "sequelize";
import { SupplierModel } from "../../data";
import {
  CreateSupplierDto,
  CustomError,
  PaginationDto,
  UpdateSupplierDto,
} from "../../domain";

export class SupplierService {
  constructor() {}

  async getSupplierById(supplierId: number) {
    const supplier = await SupplierModel.findByPk(supplierId);
    if (!supplier)
      throw CustomError.notFound(`Supplier not found with ID ${supplierId}`);

    return {
      id: supplier.SupplierId,
      name: supplier.SupplierName,
      address: supplier.Address,
      city: supplier.City,
      postalCode: supplier.PostalCode,
      country: supplier.Country,
      phone: supplier.Phone,
      contactName: supplier.ContactName,
    };
  }

  async getSuppliers(paginationDto: PaginationDto, query: string) {
    const { page, limit } = paginationDto;

    const [suppliers, totalSuppliers] = await Promise.all([

      SupplierModel.findAll({
        where: !query ? {} : { 
          SupplierName: { [Op.like]: `%${query}%` }
        },
        limit: limit,
        offset: (page - 1) * limit,
      }),

      SupplierModel.count(),

    ]);

    const totalPages = (totalSuppliers % limit === 0)
      ? totalSuppliers / limit
      : (totalSuppliers / limit | 0) + 1

    return {
      page,
      limit,
      totalSuppliers,
      totalPages,
      suppliers: suppliers.map((supplier) => ({
        id: supplier.SupplierId,
        name: supplier.SupplierName,
        address: supplier.Address,
        city: supplier.City,
        postalCode: supplier.PostalCode,
        country: supplier.Country,
        phone: supplier.Phone,
        contactName: supplier.ContactName,
      })),
    };
  }

  async createSupplier(createDto: CreateSupplierDto) {
    const [supplier, created] = await SupplierModel.findOrCreate({
      where: { SupplierName: createDto.supplierName },
      defaults: {
        SupplierName: createDto.supplierName,
        Address: createDto.address,
        City: createDto.city,
        PostalCode: createDto.postalCode,
        Country: createDto.country,
        Phone: createDto.phone,
        ContactName: createDto.contactName,
      },
    });

    if (!created)
      throw CustomError.badRequest(
        `Supplier with name ${supplier.SupplierName} already exists`,
      );

    return {
      supplier_name: supplier.SupplierName,
      address: supplier.Address,
      city: supplier.City,
      postal_code: supplier.PostalCode,
      country: supplier.Country,
      phone: supplier.Phone,
      contact_name: supplier.ContactName,
    };
  }

  async modifySupplier(updateDto: UpdateSupplierDto) {
    const [affectedRowsCount] = await SupplierModel.update(
      {
        SupplierName: updateDto.supplierName,
        Address: updateDto.address,
        City: updateDto.city,
        PostalCode: updateDto.postalCode,
        Country: updateDto.country,
        Phone: updateDto.phone,
        ContactName: updateDto.contactName,
      },
      { where: { SupplierId: updateDto.supplierId } },
    );

    if (affectedRowsCount === 0)
      throw CustomError.notFound(
        `Supplier with ID ${updateDto.supplierId} not found`,
      );

    return { affectedRowsCount };
  }

  async deleteSuppliers(supplierIds: number[]) {
    const deletedColumns = await SupplierModel.destroy({
      where: { SupplierId: { [Op.in]: supplierIds } },
    });

    if (deletedColumns === 0)
      throw CustomError.notFound(
        `Supplier with IDs ${supplierIds.join(", ")} not found`,
      );

    return { deletedColumns };
  }
}
