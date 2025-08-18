import { UserController } from "../controllers/user.controller.js";
import { Router } from "express";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import { upload } from "../middlewares/upload.middleware.js";

const router = Router();

router.post("/api/login", UserController.login);
router.post("/api/register", UserController.register);
router.get("/api/getProfile", authMiddleware, UserController.getProfile);
router.post("/api/logout", authMiddleware, UserController.logout);
router.post("/api/profile/avatar",
    authMiddleware,
    upload.single("avatar"),
    UserController.uploadAvatar,
);
router.put("/api/profile/update/name", authMiddleware, UserController.updateName)

export default router;