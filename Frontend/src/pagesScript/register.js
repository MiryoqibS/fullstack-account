import "../importer.scss";

import { Header } from "../components/Header";
import { RegisterForm } from "../components/RegisterForm";

const app = document.getElementById("app");

// == Компонент Header ==
const headerElement = new Header();
await headerElement.init(app);

// == Форма регистрации ==
const registerFormElement = new RegisterForm();
registerFormElement.init(app);