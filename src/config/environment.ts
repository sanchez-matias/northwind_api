import "dotenv/config";
import { get } from "env-var";

export const environment = {
  SERVER_PORT: get("SERVER_PORT").required().asPortNumber(),
  STAGE: get("STAGE").required().asString(),
  MYSQL_ROOT_PASSWORD: get("MYSQL_ROOT_PASSWORD").required().asString(),
  MYSQL_DATABASE: get("MYSQL_DATABASE").required().asString(),
  MYSQL_USER: get("MYSQL_USER").required().asString(),
  MYSQL_PASSWORD: get("MYSQL_PASSWORD").required().asString(),
  DB_PORT: get("DB_PORT").required().asPortNumber(),
};
