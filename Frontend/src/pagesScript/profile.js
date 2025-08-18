import "../importer.scss";

import { Api } from "../utils/api";
import { Header } from "../components/Header";
import { Profile } from "../components/Profile";

// == Проверка авторизован ли пользователь ==
const response = await Api.getProfile();

if (!response.user) {
    window.location.href = "/";
};

const app = document.getElementById("app");

// == Компонент Header ==
const headerElement = new Header();
await headerElement.init(app);

// == Компонент Profile ==
const user = response.user;
const profileElement = new Profile(user);
profileElement.init(app);
