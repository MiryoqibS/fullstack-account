import * as userController from "../controllers/userController.js";
import { Router } from "express";

const router = Router();

router.post("/api/login", userController.login);
router.post("/api/register", userController.register);
router.get("/api/getProfile", userController.getProfile);
router.post("/api/logout", userController.logout);

export default router;