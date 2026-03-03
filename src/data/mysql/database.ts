import { Sequelize } from "sequelize-typescript";
import { CategoryModel, SupplierModel } from "../../data";

interface DatabaseOptions {
  database: string,
  username: string,
  password: string,
  port: number,
}

export class Database {
  static async connect(options: DatabaseOptions) {
    const sequelize = new Sequelize({
      database: options.database,
      dialect: 'mysql',
      username: options.username,
      password: options.password,
      host: '127.0.0.1',
      port: options.port,
      models: [SupplierModel, CategoryModel],
      logging: false,
      // logging: (sql) => console.log(sql),
    });

    return sequelize;
  } 

  static async disconnect() {}
}