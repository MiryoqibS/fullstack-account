import { User } from "../models/user.model.js";
import bcrypt from "bcrypt";

export const UserService = {
    // == Создание пользователя ==
    async createUser({ name, email, password, repeatPassword }) {
        try {
            // Проверка совпадения пароля
            if (password !== repeatPassword) {
                throw new Error("Пароли не совпадают")
            };

            // Хеширование пароля
            const saltRounds = 10;
            const hashedPassword = await bcrypt.hash(password, saltRounds);

            return await User.create({
                name,
                email,
                password: hashedPassword,
            });
        } catch (error) {
            throw new Error("Ошибка при создании пользователя");
        };
    },

    // == Поиск пользователя оп имени ==
    async findUserByName(name) {
        try {
            return await User.findOne({ name });
        } catch (error) {
            throw new Error("Ошибка при поиске пользователя по имени");
        };
    },

    // == Поиск пользователя по идентификатору ==
    async findUserById(id) {
        try {
            return await User.findById(id);
        } catch (error) {
            throw new Error("Ошибка при поиске пользователя по идентификатору");
        };
    },

    // == Удаление пользователя ==
    async deleteUser(id) {
        try {
            await User.findByIdAndDelete(id);
        } catch (error) {
            throw new Error("Ошибка при удалении пользователя");
        };
    },

    // == Обновление пользователя ==
    async updateUser(id, data) {
        try {
            await User.findById(id, data);
        } catch (error) {
            throw new Error("Ошибка при обновлении пользователя");
        };
    },

    // == Загрузка фото профиля ==
    async updateAvatar(userId, avatarPath) {
        try {
            const user = await User.findById(userId);
            if (!user) throw new Error("Пользователь не был найден");

            user.avatar = avatarPath;
            await user.save();

            return user;
        } catch (error) {
            throw new Error("Ошибка при загрузку фото профиля");
        };
    },

    // == Изменения имени пользователя ==
    async changeName(userId, newName) {
        try {
            const updatedUser = await User.findByIdAndUpdate(
                userId,
                { name: newName },
                { new: true },
            );

            return updatedUser;
        } catch (error) {
            throw new Error("Ошибка при изменении имени пользователя");
        };
    },
};
