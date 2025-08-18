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

    static async uploadAvatar(formData) {
        // console.log("test 1");

        // const res = await instance.post("/profile/avatar", formData, {
        //     withCredentials: true,
        //     headers: {
        //         "Content-Type": "multipart/form-data"
        //     },
        // });
        // console.log("test 2");
        // console.log(res);

        // return res.data;

        const res = await fetch("http://localhost:8800/api/profile/avatar", {
            method: "POST",
            body: formData,
            credentials: "include"
        });

        if (!res.ok) {
            const errText = await res.text();
            throw new Error(`Ошибка ${res.status}: ${errText}`);
        }

        return await res.json();
    }

    static async updateUsername(newUsername) {
        const res = await instance.put("/profile/update/name", {
            name: newUsername,
        });

        return res.data;
    }
}