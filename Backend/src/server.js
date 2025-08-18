import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const envPath = path.join(__dirname, "../.env");

dotenv.config({path: envPath });

import app from "./app.js";
import { connectDB } from "./config/db.js";

const PORT = process.env.PORT || 8800;
const HOST = "0.0.0.0";

connectDB()
    .then(() => {
        app.listen(PORT, HOST, () => {
            console.log(`Сервер запушен на порту: ${PORT}`);
        });
    });