import "../importer.scss";

import { Header } from "../components/Header";

const app = document.getElementById("app");

// == Компонент Header ==
const headerElement = new Header();
await headerElement.init(app);