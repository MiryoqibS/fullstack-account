import axios from "axios";

const instance = axios.create({
    baseURL: "http://192.168.100.151:8800/api",
    withCredentials: true,
});

export class Api {

    static async register(userData) {
        const res = await instance.post(`/register`, userData);
        return res.data;
    }

    static async login(credentials) {
        const res = await instance.post(`/login`, credentials);
        return res.data;
    }

    static async getProfile() {
        const res = await instance.get(`/getProfile`);
        return res.data;
    }

    static async logout() {
        const res = await instance.post(`/logout`);
        return res.data;
    }

    static async uploadAvatar(formData) {
        const res = await instance.post("/profile/avatar", formData, {
            withCredentials: true,
        });

        return res.data;
    }

    static async updateUsername(newUsername) {
        const res = await instance.put("/profile/update/name", {
            name: newUsername,
        });

        return res.data;
    }
}