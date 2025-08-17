import * as userController from "../controllers/userController.js";
import { Router } from "express";
import { authMiddleware } from "../middlewares/auth.js";
import { upload } from "../middlewares/upload.js";

const router = Router();

router.post("/api/login", userController.login);
router.post("/api/register", userController.register);
router.get("/api/getProfile", authMiddleware, userController.getProfile);
router.post("/api/logout", authMiddleware, userController.logout);
router.post("/api/profile/avatar",
    authMiddleware,
    upload.single("avatar"),
    userController.uploadAvatar,
);

export default router;