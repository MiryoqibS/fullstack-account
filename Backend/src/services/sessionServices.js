import Session from "../models/SessionSchema.js";
import { v4 as uuidv4 } from "uuid";

// Создание сессий
export const createSession = async (userId) => {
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
        console.log(error);
        throw error;
    };
};

// Поиск сессий
export const getSession = async (sessionId) => {
    try {
        return await Session.findOne({ sessionId });
    } catch (error) {
        console.log(error);
        throw error;  
    };
};

// Удаление сессий
export const deleteSession = async (sessionId) => {
    try {
        await Session.deleteOne({ sessionId });
    } catch (error) {
        console.log(error);
        throw error;  
    };
};