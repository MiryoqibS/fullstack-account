import User from "../models/UserSchema.js";

// Создание пользователя
export const createUser = async (data) => {
    try {
        return await User.create(data);
    } catch (error) {
        console.log(error);
        throw error;
    };
};

// Поиск пользователя
export const findUserByName = async (name) => {
    try {
        return await User.findOne({ name });
    } catch (error) {
        console.log(error);
        throw error;  
    };
};

// Поиск пользователя по id
export const findUserById = async (id) => {
    try {
        return await User.findById(id);
    } catch (error) {
        console.log(error);
        throw error;  
    };
};

// Удаление пользователя
export const deleteUser = async (id) => {
    try {
        await User.findByIdAndDelete(id);      
    } catch (error) {
        console.log(error);
        throw error;
    };
};

// Обновление пользователя
export const updateUser = async (id, data) => {
    try {
        await User.findById(id, data);
    } catch (error) {
        console.log(error);
        throw error;
    };
};

// Загрузка фото профиля
export const updateAvatar = async (userId, avatarPath) => {
    try {
        const user = await User.findById(userId);
        if (!user) throw new Error("Пользователь не был найден");

        user.avatar = avatarPath;
        await user.save();

        return user;
    } catch (error) {
        throw new Error("Ошибка при загрузку фото профиля");
    };
};