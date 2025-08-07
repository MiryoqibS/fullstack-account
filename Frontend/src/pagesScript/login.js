import { LoginForm } from "../components/LoginForm";

const app = document.getElementById("app");

// Форма авторизации
const loginFormElement = new LoginForm(app);
loginFormElement.init();