import { Api } from "../utils/api";

export class Profile {
    constructor(parentNode, avatar, name, email, role) {
        this.parentNode = parentNode;
        this.avatar = avatar;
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

        const avatar = document.createElement("img");
        avatar.className = "profile-avatar";
        avatar.src = this.avatar;

        const fileInput = document.createElement("input");
        fileInput.type = "file";
        fileInput.accept = "image/*";
        fileInput.style.display = "none";

        const changeAvatarBtn = document.createElement("button");
        changeAvatarBtn.className = "btn profile-change-avatar";
        changeAvatarBtn.innerText = "Изменить фото";

        changeAvatarBtn.addEventListener("click", () => {
            fileInput.click(); // открываем окно выбора файла
        });

        fileInput.addEventListener("change", async (event) => {
            const file = event.target.files[0];

            if (!file) return;

            const formData = new FormData();
            formData.append("avatar", file);

            try {
                const res = await Api.uploadAvatar(formData); // отправка на сервер
                avatar.src = res.avatar; // обновляем картинку на фронте
                alert("Фото профиля обновлено!");
            } catch (error) {
                console.error("Ошибка при загрузке аватара:", error);
                alert("Не удалось загрузить фото");
            }
        });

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

        profile.appendChild(avatar);
        profile.appendChild(fileInput);
        profile.appendChild(changeAvatarBtn);
        profile.appendChild(name);
        profile.appendChild(email);
        profile.appendChild(role);
        profile.appendChild(logoutButton);

        return profile;
    }
}