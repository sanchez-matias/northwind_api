import {
  AutoIncrement,
  Column,
  DataType,
  Model,
  PrimaryKey,
  Table,
} from "sequelize-typescript";

@Table({ tableName: "categories" })
export class CategoryModel extends Model {

  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  declare categoryId: number;

  @Column(DataType.STRING(20))
  categoryName!: string;

  @Column(DataType.STRING(150))
  description!: string;
  
}
