import { Api } from "../utils/api";
import { Alert } from "./Alert";
import { Form } from "./Form";

export class LoginForm extends Form {
    constructor(parentNode) {
        super(parentNode);
        this.action = "http://localhost:8800/api/login";
    }

    init() {
        const loginForm = this.render();
        this.parentNode.appendChild(loginForm);
    }

    render() {
        const form = this.createForm(this.action);

        const title = this.createTitle("Авторизация");
        const nameField = this.createField("Имя пользователя", "text", "Введите имя пользователя", "name");
        const passwordField = this.createField("Пароль", "password", "Введите пароль", "password");
        const submitButton = this.createSubmit("Войти");

        form.appendChild(title);
        form.appendChild(nameField);
        form.appendChild(passwordField);
        form.appendChild(submitButton);

        form.addEventListener("submit", async (e) => {
            try {
                e.preventDefault();

                const name = form.elements["name"].value;
                const password = form.elements["password"].value;
                
                const res = await Api.login({ name, password });
                console.log("Регистрация успешна!");
                window.location.href = "/src/pages/account.html";
            } catch (error) {
                const alertRender = new Alert();
                const icon = "error";
                const title = "Ошибка";
                const description = error.response?.data?.message || "Ошибка при авторизации";
                const alert = alertRender.render(icon, title, description);
                document.body.appendChild(alert);

                setTimeout(() => {
                    alertRender.show();
                }, 500);
            };
        });

        return form;
    }
}