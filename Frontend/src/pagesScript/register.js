import { RegisterForm } from "../components/RegisterForm";

const app = document.getElementById("app");

// Форма регистрации
const registerFormElement = new RegisterForm(app);
registerFormElement.init();