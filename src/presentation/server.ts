import express, { Router } from "express";

interface ServerOptions {
  port: number;
  routes: Router;
}

export class Server {
  public readonly app = express();
  private readonly port: number;
  private readonly routes: Router;
  private serverListener?: any;

  constructor(options: ServerOptions) {
    const { port: PORT, routes } = options;

    this.port = PORT;
    this.routes = routes;

    this.configure();
  }

  public configure() {
    this.app.use(express.json());
    this.app.use(express.urlencoded({ extended: true }));
  }

  public setRoutes(routes: Router) {
    this.app.use( this.routes );
    this.app.get('*', (req, res) => {
      res.status(404).send(`Route ${req.url} not found`);
    });
  }

  public async start() {
    this.serverListener = this.app.listen(this.port, () => {
      console.log(`Server running on port ${ this.port }`);
    });
  }

  public close() {
    this.serverListener?.close();
  }
}
