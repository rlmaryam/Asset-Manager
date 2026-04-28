import express, { type Express, Request, Response, NextFunction } from "express";
import cors from "cors";
import * as pinoHttp from "pino-http";
import router from "./routes";
import { logger } from "./lib/logger";

const app: Express = express();

/* Extend Express Request type */
declare global {
  namespace Express {
    interface Request {
      id?: string;
    }
  }
}

/* Request ID middleware */
app.use((req: Request, res: Response, next: NextFunction) => {
  req.id = crypto.randomUUID();
  next();
});

/* FIXED pino-http (Vercel safe) */
const httpLogger = pinoHttp.default({
  logger,
  serializers: {
    req(req: any) {
      return {
        id: req.id,
        method: req.method,
        url: req.url?.split("?")[0],
      };
    },
    res(res: any) {
      return {
        statusCode: res.statusCode,
      };
    },
  },
});

app.use(httpLogger);

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api", router);

export default app;
