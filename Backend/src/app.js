import express from "express";

// Middlewares
import cors from "cors";
import cookieParser from "cookie-parser";
import userRoutes from "./routes/user.routes.js"

import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// Middlewares
app.use(express.json());
app.use(cookieParser());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// CORS
const allowedOrigins = [
   "http://localhost:5173",
   "http://192.168.100.151:3000",
];

const corsOptions = {
   origin: function (origin, callback) {
      if (allowedOrigins.indexOf(origin) !== -1 || !origin) {
         callback(null, true); 
      } else {
         callback(new Error("Не одобрено CORS"))
      };
   },
   methods: "PUT,DELETE,POST,GET,PATCH",
   credentials: true,
};

app.use(cors(corsOptions));

// Маршруты
app.use(userRoutes);

export default app;