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
        await User.findByIdAndUpdate(id, data);
    } catch (error) {
        console.log(error);
        throw error;
    };
};