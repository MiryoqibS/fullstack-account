import { Session } from "../models/session.model.js";
import { v4 as uuidv4 } from "uuid";

export const SessionService = {
    // == Создание сессий ==
    async createSession(userId) {
        try {
            const sessionId = uuidv4();
            const expiresAt = new Date(Date.now() + 1000 * 60 * 60 * 24); // 24 часа

            const session = new Session({
                sessionId,
                userId,
                expiresAt,
            });

            await session.save();
            return session;
        } catch (error) {
            throw new Error("Ошибка при создании сессии");
        };
    },

    // == Поиск сессий ==
    async getSession(sessionId) {
        try {
            return await Session.findOne({ sessionId });
        } catch (error) {
            throw new Error("Ошибка при поиске сессии");
        };
    },

    // == Удаление сессий ==
    async deleteSession(sessionId) {
        try {
            await Session.deleteOne({ sessionId });
        } catch (error) {
            throw new Error("Ошибка при удалении сессии");
        };
    },
};


