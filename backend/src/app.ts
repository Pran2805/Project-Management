import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import hpp from 'hpp';
import dotenv from 'dotenv-safe';
import pinoHttp from "pino-http";
import logger from './utils/monitoring/logger.ts';
import { limiter, rateLimiter } from './utils/security/limiter.ts';
import cookieParser from 'cookie-parser'
import csurf from "csurf";

dotenv.config(); 

const app = express();

app.use(cors({
    origin: true, // todo:localhost and deployed array 
    credentials: true
}));

app.use(helmet());
app.use(cookieParser())
app.use(hpp());
app.use(express.json());
app.use(limiter);
app.use(async (req, res, next) => {
  try {
    await rateLimiter.consume((req as any).ip);
    next();
  } catch (rejRes) {
    res.status(429).send('Too Many Requests - try again later');
  }
});
app.use(pinoHttp({ logger: logger }));
app.get('/', (_, res) => {
    res.send('Secure Express app!');
});
app.use(csurf({ cookie: true }));


export default app;
