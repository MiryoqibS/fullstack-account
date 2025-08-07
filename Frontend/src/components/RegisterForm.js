import { Api } from "../utils/api";
import { Alert } from "./Alert";
import { Form } from "./Form";

export class RegisterForm extends Form {
    constructor(parentNode) {
        super(parentNode);
        this.action = "http://localhost:8800/api/register";
    }

    init() {
        const form = this.render();
        this.parentNode.appendChild(form);
    }

    render() {
        const form = this.createForm(this.action);

        const title = this.createTitle("Регистрация");
        const nameField = this.createField("Имя пользователя", "text", "Введите имя пользователя", "name");
        const emailField = this.createField("Электронная почта", "email", "Введите электронную почту", "email");
        const passwordField = this.createField("Пароль", "password", "Введите пароль", "password");
        const repeatPasswordField = this.createField("Подведите пароль", "password", "Введите пароль повторно", "repeatPassword");
        const submitButton = this.createSubmit("Создать")

        form.appendChild(title);
        form.appendChild(nameField);
        form.appendChild(emailField);
        form.appendChild(passwordField);
        form.appendChild(repeatPasswordField);
        form.appendChild(submitButton);

        form.addEventListener("submit", async (e) => {
            try {
                e.preventDefault();
                
                const name = form.elements["name"].value;
                const email = form.elements["email"].value;
                const password = form.elements["password"].value;
                const repeatPassword = form.elements["repeatPassword"].value;

                const res = await Api.register({name, email, password, repeatPassword});
                console.log("Регистрация прошла успешна");
                console.log(res);
            } catch (error) {
                const alertRender = new Alert();
                const icon = "error";
                const title = "Ошибка";
                const description = error.response?.data?.message || "Ошибка при регистрации";
                const alert = alertRender.render(icon, title, description);
                document.body.appendChild(alert);

                setTimeout(() => {
                    alertRender.show();
                }, 500);
            }
        });

        return form;
    }
}