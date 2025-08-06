import express from "express";
import userRoutes from "./routes/userRoutes.js";
import cookieParser from "cookie-parser";
import cors from "cors"

const app = express();

// Middlewares
app.use(express.json());
app.use(cookieParser());
app.use(cors({
   origin: ["http://localhost:5173"],
   credentials: true,
}));

// Маршруты
app.use(userRoutes);

export default app;