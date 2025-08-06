import "./importer.scss";

const app = document.getElementById("app");

// Header
import { Header } from "./components/Header";
const headerElement = new Header(app);
headerElement.init();