import { UserService } from "../services/user.service.js";
import { SessionService } from "../services/session.service.js";
import bcrypt from "bcrypt";
import path from "path";
import fs from "fs/promises";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const UserController = {
    // == Регистрация ==
    async register(req, res) {
        try {
            // Создание пользователя
            const user = await UserService.createUser(req.body);
            return res.status(201).json({ message: "Пользователь создан", user });
        } catch (error) {
            return res.status(400).json({ message: error.message });
        };
    },

    // == Авторизация ==
    async login(req, res) {
        try {
            const { name, password } = req.body;

            const user = await UserService.findUserByName(name);

            if (!user) {
                return res.status(400).json({ message: "Такой пользователь не был найден" });
            };

            const isMatch = await bcrypt.compare(password, user.password);

            if (!isMatch) {
                return res.status(401).json({ message: "Неверный пароль" });
            };

            const session = await SessionService.createSession(user._id);

            // Записываем идентификатор сессии в куки
            res.cookie("sessionId", session.sessionId, {
                httpOnly: true,
                maxAge: 1000 * 64 * 64 * 24,
            });

            return res.status(200).json({ message: "Пользователь был найден", user });
        } catch (error) {
            return res.status(500).json({ message: "Ошибка сервера" });
        };
    },

    // == Получение профиля пользователя ==
    async getProfile(req, res) {
        try {
            const sessionId = req.cookies.sessionId;

            if (!sessionId) {
                return res.status(401).json({ message: "Не авторизован" });
            };

            const session = await SessionService.getSession(sessionId);

            if (!session || session.expiresAt < Date.now()) {
                return res.status(401).json({ message: "Сессия не действительна" });
            };

            const user = await UserService.findUserById(session.userId);

            if (!user) {
                return res.status(401).json({ message: "Пользователь не был найден" });
            };

            const { password, ...safeUser } = user.toObject();

            return res.status(200).json({ user: safeUser });
        } catch (error) {
            return res.status(500).json({ message: "Ошибка сервера" });
        };
    },

    // == Выход из аккаунта ==
    async logout(req, res) {
        try {
            const sessionId = req.cookies.sessionId;

            if (!sessionId) {
                return res.status(401).json({ message: "Не авторизован" });
            };

            await SessionService.deleteSession(sessionId);

            // Удаляем сессию из куки
            res.clearCookie("sessionId", {
                httpOnly: true,
                sameSite: "lax",
                secure: false,
            });

            return res.status(200).json({ message: "Пользователь вышел" });
        } catch (error) {
            return res.status(500).json({ message: "Ошибка сервера" });
        };
    },

    // == Загрузка изображения профиля ==
    async uploadAvatar(req, res) {
        try {
            if (!req.file) {
                return res.status(400).json({ message: "Изображение не загружено" });
            };

            const userId = req.user._id;
            const user = await UserService.findUserById(userId);

            if (user.avatar) {
                const oldFilename = user.avatar.split("/uploads/")[1];
                const oldPath = path.join(__dirname, "../uploads", oldFilename);

                try {
                    await fs.access(oldPath);
                    await fs.unlink(oldPath);
                } catch (error) {
                    if (error.code !== "ENOENT") {
                        console.error(`Ошибка при удалении старого фото профиля: ${error.message}`);
                    };
                };
            };

            const avatarPath = `http://192.168.100.151:8800/uploads/${req.file.filename}`;
            const updatedUser = await UserService.updateAvatar(userId, avatarPath);

            return res.status(200).json({
                message: "Фото профиля успешно обновлено",
                avatar: avatarPath,
                user: updatedUser,
            });
        } catch (error) {
            return res.status(400).json({ message: error.message });
        };
    },

    // == Обновления имени пользователя ==
    async updateName(req, res) {
        try {
            const userId = req.user._id;
            const newName = req.body.name;
            const updatedUser = await UserService.changeName(userId, newName);

            return res.status(200).json({
                message: "Имя пользователя успешно обновлено",
                name: updatedUser.name,
            });
        } catch (error) {
            return res.status().json();
        };
    },
};

