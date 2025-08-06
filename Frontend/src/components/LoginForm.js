import { Api } from "../utils/api";
import { Alert } from "./Alert";

export class LoginForm {
    constructor(parentNode) {
        this.parentNode = parentNode;
    }

    init() {
        const loginForm = this.render();
        this.parentNode.appendChild(loginForm);
    }

    render() {
        const form = document.createElement("form");
        form.method = "POST";
        form.action = "http://localhost:8800/api/login";
        form.className = "form";

        const title = document.createElement("h2");
        title.innerText = "Авторизация";
        title.className = "form-title";

        const emailField = this._createField("Электронная почта", "email", "Введите электронную почту", "email");
        const passwordField = this._createField("Пароль", "password", "Введите пароль", "password");

        const submitButton = document.createElement("button");
        submitButton.className = "btn form-submit";
        submitButton.type = "submit";
        submitButton.innerText = "Войти"

        form.appendChild(title);
        form.appendChild(emailField);
        form.appendChild(passwordField);
        form.appendChild(submitButton);

        form.addEventListener("submit", async (e) => {
            e.preventDefault();

            const email = form.elements["email"].value;
            const password = form.elements["password"].value;

            try {
                const res = await Api.login({ email, password });
                console.log("Регистрация успешна!");
                console.log(res);
            } catch (error) {
                const customAlert = new Alert();
                const description = error.response?.data?.message || "Ошибка при авторизации";
                const title = "Ошибка";
                const icon = "error";
                const alert = customAlert.render(title, description, icon);
                document.body.appendChild(alert);

                setTimeout(() => {
                    customAlert.show();
                }, 500);
            };
        });

        return form;
    }

    _createField(titleText, type = "text", placeholder, name) {
        const field = document.createElement("div");
        field.className = "form-field";

        const title = document.createElement("span");
        title.className = "form-field__title";
        title.innerText = titleText;

        const input = document.createElement("input");
        input.className = "form-field__input";
        input.placeholder = placeholder;
        input.type = type;
        input.name = name;

        field.appendChild(title);
        field.appendChild(input);

        return field;
    }
}