import { SessionService } from "../services/session.service.js";
import { UserService } from "../services/user.service.js";

export const authMiddleware = async (req, res, next) => {
    // Получение идентификатора сессии
    const sessionId = req.cookies?.sessionId;

    if (!sessionId) {
        return res.status(401).json({ message: "Не авторизован" });
    };

    // Поиск сессии
    const session = await SessionService.getSession(sessionId);

    if (!session || session.expiresAt < Date.now()) {
        return res.status(400).json({ message: "Сессия истекла или не найдена" });
    };

    // Записываем пользователя в request
    const user = await UserService.findUserById(session.userId);
    req.user = user;

    next();
};
