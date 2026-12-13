import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';

const app = express();

app.use(
  cors({
    origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
    credentials: true,
  })
);
app.use(express.json({ limit: '16kb' }));
app.use(express.urlencoded({ extended: true, limit: '16kb' }));
app.use(cookieParser());


// import routes 
import userRouter from './routes/user.router.js'
import pharmacyRouter from './routes/pharmacy.router.js'

app.use("/user", userRouter)
app.use("/pharmacy", pharmacyRouter)

app.get('/api/v1/healthcheck', (_req, res) => {
  res.status(200).json({
    success: true,
    message: 'MediFindr backend is running',
    timestamp: new Date().toISOString(),
  });
});

export default app;
