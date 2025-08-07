import axios from "axios";

const instance = axios.create({
    baseURL: "http://localhost:8800/api",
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
}