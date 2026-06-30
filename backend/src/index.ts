import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import { testConnection } from './db.js';
import authRouter from './routes/auth.js';
import router from './routes/urls.js';
import { redirectUrl } from './controllers/urlControllers.js';
import { errorHandler } from './middleware/errorHandler.js';
import analyticsRouter from './routes/analytics.js';

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({
  origin: 'http://localhost:3000',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true
}));
/**CORS ALLOWS us to access the API from any origin we mark as allowed*/
app.use(helmet()); //adds protective headers to http requests
app.use(express.json());
app.use(cookieParser());
app.use('/auth', authRouter);
app.use('/urls', router);
app.use('/analytics', analyticsRouter);
app.get("/:code", redirectUrl);
app.use(errorHandler);

const start = async () => {
  await testConnection();
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`)
  });
}

start();

