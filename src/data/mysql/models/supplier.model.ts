import {
  AutoIncrement,
  Column,
  DataType,
  Model,
  PrimaryKey,
  Table,
} from "sequelize-typescript";

@Table({ tableName: "Suppliers" })
export class SupplierModel extends Model {

  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  declare SupplierId: number;

  @Column(DataType.STRING(50))
  SupplierName!: string;

  @Column(DataType.STRING(50))
  ContactName!: string;

  @Column(DataType.STRING(50))
  Address!: string;

  @Column(DataType.STRING(20))
  City!: string;

  @Column(DataType.STRING(10))
  PostalCode!: string;

  @Column(DataType.STRING(15))
  Country!: string;

  @Column(DataType.STRING(15))
  Phone!: string;
  
}
