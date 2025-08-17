import * as userService from "../services/userServices.js";
import * as sessionService from "../services/sessionServices.js";
import bcrypt from "bcrypt";

// Регистрация
export const register = async (req, res) => {
    try {
        const { name, email, password, repeatPassword } = req.body;

        // Проверка совпадения пароля
        if (password !== repeatPassword) {
            return res.status(400).json({ message: "Пароли не совпадают" });
        };

        // Хеширование пароля
        const saltRounds = 10;
        const hashedPassword = await bcrypt.hash(password, saltRounds);

        // Создание пользователя
        const user = await userService.createUser({
            name,
            email,
            password: hashedPassword,
        });

        return res.status(201).json({ message: "Пользователь создан", user });
    } catch (error) {
        return res.status(500).json({ message: "Ошибка сервера" });
    };
};

// Авторизация
export const login = async (req, res) => {
    try {
        const { name, password } = req.body;

        const user = await userService.findUserByName(name);

        if (!user) {
            return res.status(400).json({ message: "Такой пользователь не был найден" });
        };

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(401).json({ message: "Неверный пароль" });
        };

        const session = await sessionService.createSession(user._id);

        res.cookie("sessionId", session.sessionId, {
            httpOnly: true,
            maxAge: 1000 * 64 * 64 * 24,
        });

        return res.status(200).json({ message: "Пользователь был найден", user });
    } catch (error) {
        return res.status(500).json({ message: "Ошибка сервера" });
    };
};

// Получение пользователя
export const getProfile = async (req, res) => {
    try {
        const sessionId = req.cookies.sessionId;

        if (!sessionId) {
            return res.status(401).json({ message: "Не авторизован" });
        };

        const session = await sessionService.getSession(sessionId);

        if (!session || session.expiresAt < Date.now()) {
            return res.status(401).json({ message: "Сессия не действительна" });
        };

        const user = await userService.findUserById(session.userId);

        if (!user) {
            return res.status(401).json({ message: "Пользователь не был найден" });
        };

        const { password, ...safeUser } = user.toObject();

        return res.status(200).json({ user: safeUser });
    } catch (error) {
        return res.status(500).json({ message: "Ошибка сервера" });
    };
};

// Выход из аккаунта
export const logout = async (req, res) => {
    try {
        const sessionId = req.cookies.sessionId;

        if (!sessionId) {
            return res.status(401).json({ message: "Не авторизован" });
        };

        await sessionService.deleteSession(sessionId);

        res.clearCookie("sessionId", {
            httpOnly: true,
            sameSite: "lax",
            secure: false,
        });

        return res.status(200).json({ message: "Пользователь вышел" });
    } catch (error) {
        return res.status(500).json({ message: "Ошибка сервера" });
    }
};


// Загрузка изображения профиля
export const uploadAvatar = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: "Изображение не загружено" });
        };

        
        const userId = req.user._id;
        const avatarPath = `http://localhost:8800/uploads/${req.file.filename}`;
        const updatedUser = await userService.updateAvatar(userId, avatarPath);

        return res.status(200).json({
            message: "Фото профиля успешно обновлено",
            avatar: avatarPath,
            user: updatedUser,
        });
    } catch (error) {
        return res.status(400).json({ message: error.message });
    };
};