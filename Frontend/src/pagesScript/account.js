import { Profile } from "../components/Profile";
import { Api } from "../utils/api";

try {
    const data = await Api.getProfile();

    const app = document.getElementById("app");

    const avatar = data.user.avatar;
    const name = data.user.name;
    const email = data.user.email;
    const role = data.user.role;
    const profileElement = new Profile(app, avatar, name, email, role);
    profileElement.init();
    
} catch (error) {
    window.location.href = "/src/pages/login.html";
};