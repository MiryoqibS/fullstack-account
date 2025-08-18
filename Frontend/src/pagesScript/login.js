import "../importer.scss";

import { Header } from "../components/Header";
import { LoginForm } from "../components/LoginForm";

const app = document.getElementById("app");

// == Компонент Header ==
const headerElement = new Header(app);
await headerElement.init(app);

// == Форма авторизации ==
const loginFormElement = new LoginForm();
loginFormElement.init(app);