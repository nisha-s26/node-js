import express from 'express';
import cors from "cors";
import {userRoutes} from '../routes/user.routes.js';
import { authRoutes } from '../routes/auth.routes.js';
import { authMiddleware } from '../middlewares/auth.middleware.js';

const app = express();

// handles CORS issues
app.use(cors());

// middleware to parse JSON bodies
app.use(express.json())

// account routes
app.use("/", authRoutes);

// user routes
app.use("/", authMiddleware, userRoutes);


export default app;