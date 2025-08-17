import { getSession } from "../services/sessionServices.js";
import User from "../models/UserSchema.js";

export const authMiddleware = async (req, res, next) => {
    const sessionId = req.cookies?.sessionId;
    console.log("sessionId:", sessionId);

    if (!sessionId) {
        return res.status(401).json({ message: "Не авторизован (нет куки)" });
    }

    const session = await getSession(sessionId);
    console.log("session from DB:", session);

    if (!session || session.expiresAt < Date.now()) {
        return res.status(400).json({ message: "Сессия истекла или не найдена" });
    }

    const user = await User.findById(session.userId);
    console.log("user:", user);

    req.user = user;
    next();
};
