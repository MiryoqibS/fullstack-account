import { Api } from "../utils/api";

export class Profile {
    constructor(parentNode, name, email, role) {
        this.parentNode = parentNode;
        this.name = name;
        this.email = email;
        this.role = role;
    }

    init() {
        const profile = this.render();
        this.parentNode.appendChild(profile);
    }

    render() {
        const profile = document.createElement("div");
        profile.className = "profile";

        const name = document.createElement("h2");
        name.className = "profile-name";
        name.innerText = this.name;

        const email = document.createElement("p");
        email.className = "profile-email";
        email.innerText = this.email;

        const role = document.createElement("span");
        role.className = "profile-role";
        role.innerText = this.role;

        const logoutButton = document.createElement("button");
        logoutButton.className = "btn profile-logout"
        logoutButton.type = "submit";
        logoutButton.innerText = "Выйти";

        logoutButton.addEventListener("click", async () => {
            try {
                const res = await Api.logout();
                window.location.href = "/src/pages/login.html";
            } catch (error) {
                console.log(`Ошибка сервера: ${error}`);
                alert("Ошибка");
            };
        });

        profile.appendChild(name);
        profile.appendChild(email);
        profile.appendChild(role);
        profile.appendChild(logoutButton);

        return profile;
    }
}