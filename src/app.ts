import { environment } from "./config/environment";
import { Database } from "./data";
import { AppRoutes } from "./presentation/routes";
import { Server } from "./presentation/server";

(async () => {
  main();
})();

async function main() {
  const db = await Database.connect({
    database: environment.MYSQL_DATABASE,
    username: 'root',
    password: environment.MYSQL_ROOT_PASSWORD,
    port: environment.DB_PORT,
  });

  await db.sync({force: false, alter: true});

  const server = new Server({
    port: environment.SERVER_PORT,
    routes: AppRoutes.routes,
  });

  server.setRoutes( AppRoutes.routes );
  server.start();
}
