import express, { Express, Request, Response } from 'express';
import UserRouter from './routes/userroute.js'
import adminRouter from "./routes/adminroute.js"
import 'dotenv/config';   
import pool, { verifyConnection } from './config/db.js';

verifyConnection()   


const app: Express = express();
const port = process.env.PORT ?? 3000;

app.use(express.json());


// Routes Main Routes
app.get('/', (_req: Request, res: Response) => {
  res.status(200).json({
    status: 'success',
    message: 'Hello from Node.js, Express, and TypeScript!',
  });
});
app.use('/user',UserRouter);
app.use('/admin',adminRouter);
app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
