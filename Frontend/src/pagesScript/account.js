import { Profile } from "../components/Profile";
import { Api } from "../utils/api";

try {
    const data = await Api.getProfile();

    const app = document.getElementById("app");

    const name = data.user.name;
    const email = data.user.email;
    const role = data.user.role;
    const profileElement = new Profile(app, name, email, role);
    profileElement.init();
    
} catch (error) {
    window.location.href = "/src/pages/login.html";
};