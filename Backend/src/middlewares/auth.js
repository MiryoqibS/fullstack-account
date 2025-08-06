import { getSession } from "../services/sessionServices.js";
import User from "../models/UserSchema.js";

export const checkAuth = async (req, res, next) => {
    const sessionId = req.cookie.sessionId;

    if (!sessionId) {
        return res.status(401).json({ message: "Не авторизован" });
    };

    const session = await getSession(sessionId);

    if (!session || session.expiresAt < Date.now()) {
        return res.status(400).json({ message: "Сессия истекла или не найдена" });
    };

    const user = await User.findById(session.userId);
    req.user = user;

    next();
};