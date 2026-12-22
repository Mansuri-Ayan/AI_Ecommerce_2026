/**
 * This is not a production server yet!
 * This is only a minimal backend to get started.
 */

import express from 'express';
import { Request, Response } from 'express';
import cors from 'cors';
import morgan from 'morgan';
import proxy from 'express-http-proxy';
import swaggerUi from 'swagger-ui-express';
import axios from 'axios';
import cookieParser from 'cookie-parser';

import * as path from 'path';
import limiter from './utils/apiLimiter';

const app = express();

//for cors request
app.use(
  cors({
    origin: ['http://localhost:3000'],
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true,
  }),
);

// api logger which log incoming requests
app.use(morgan('dev'));

// json request limit is 100mb for any json data
app.use(express.json({ limit: '100mb' }));

// url ecoded data request limit is 100mb for any url
app.use(express.urlencoded({ extended: true, limit: '100mb' }));

// for pssing cookies perfectly
app.use(cookieParser());

app.use(limiter);
app.set('trust proxy', 1);

app.get('/api', (req, res) => {
  res.send({ message: 'Welcome to api_getaway!' });
});

const port = process.env.PORT || 8080;
const server = app.listen(port, async (error?: Error) => {
  // A failed listen also reaches the 'error' listener below
  if (error) {
    return;
  }
  console.log(`Listening at http://localhost:${port}/api`);
  // Set when Nx waits for this server to be ready
  if (process.env.NX_READY_SIGNAL_SOCKET) {
    try {
      // Function keeps TypeScript and bundlers from rewriting or bundling the import
      const load = new Function('s', 'return import(s)') as (
        s: string,
      ) => Promise<{ emitReadySignal(server: unknown): boolean }>;
      (await load('@nx/js/ready-signal')).emitReadySignal(server);
    } catch {
      // @nx/js isn't installed
    }
  }
});
app.get('/', (req: Request, res: Response) => {
  const abc = req.body;
  console.log(abc);
  res.send(`Working from port => ${port}`);
});
server.on('error', (error) => {
  console.error(error);
  // Errors after listen, such as a failed accept, leave the server running
  if (!server.listening) {
    process.exit(1);
  }
});
