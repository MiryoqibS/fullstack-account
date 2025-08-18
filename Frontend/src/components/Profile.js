import { Api } from "../utils/api";
import { loadIcon } from "../utils/loadIcon";

export class Profile {
    constructor({ name, email, role, avatar }) {
        this.name = name;
        this.email = email;
        this.role = role;
        this.avatar = avatar;
    }

    init(parentNode) {
        const profile = this.render();
        parentNode.appendChild(profile);
    }

    render() {
        const profile = document.createElement("div");
        profile.className = "profile";

        const profileMain = document.createElement("div");
        profileMain.className = "profile-main container";

        const sidebar = this.createSidebar();

        profileMain.appendChild(sidebar);
        profile.appendChild(profileMain);

        return profile;
    }

    createSidebar() {
        const sidebar = document.createElement("aside");
        sidebar.className = "profile-sidebar";

        const role = this.createProfileRole();
        const avatar = this.createProfileAvatar();
        const name = this.createProfileName();
        const email = this.createProfileEmail();
        const logout = this.createProfileLogout();

        sidebar.appendChild(role);
        sidebar.appendChild(avatar);
        sidebar.appendChild(name);
        sidebar.appendChild(email);
        sidebar.appendChild(logout);

        return sidebar;
    }

    createProfileAvatar() {
        const avatar = document.createElement("div");
        avatar.className = "profile-avatar";

        const avatarImage = document.createElement("img");
        avatarImage.className = "profile-avatar__image";
        avatarImage.src = this.avatar;

        const fileInput = document.createElement("input");
        fileInput.type = "file";
        fileInput.accept = "image/*";
        fileInput.style.display = "none";

        const changeAvatarBtn = document.createElement("button");
        changeAvatarBtn.className = "button profile-change-avatar";
        changeAvatarBtn.innerText = "Изменить фото";

        changeAvatarBtn.addEventListener("click", () => {
            fileInput.click();
        });

        fileInput.addEventListener("change", async (event) => {
            const file = event.target.files[0];

            if (!file) return;

            const formData = new FormData();
            formData.append("avatar", file);

            try {
                const res = await Api.uploadAvatar(formData);
                avatarImage.src = res.avatar;
                alert("Фото профиля обновлено!");
            } catch (error) {
                console.error("Ошибка при загрузке аватара:", error);
                alert("Не удалось загрузить фото");
            };
        });

        avatar.appendChild(avatarImage);
        avatar.appendChild(fileInput);
        avatar.appendChild(changeAvatarBtn);

        return avatar;
    }

    createProfileName() {
        const nameContainer = document.createElement("div");
        nameContainer.className = "profile-name";

        const name = document.createElement("p");
        name.className = "profile-name__text";
        name.innerText = this.name;
        const maxLength = 15;

        const counter = document.createElement("p");
        counter.style.display = "none";
        counter.innerHTML = `<p><span>${name.innerText.length}</span> / ${maxLength}</p>`;

        const setCounterColor = () => {
            const counterSpan = counter.querySelector("span");
            const remaining = maxLength - name.innerText.length;
            counterSpan.classList.remove("high", "medium", "low");
            if (remaining <= 4) counterSpan.classList.add("low");
            else if (remaining <= 7) counterSpan.classList.add("medium");
            else counterSpan.classList.add("high");
        };

        setCounterColor();

        const changeNameButton = document.createElement("button");
        changeNameButton.innerText = "Изменить"
        changeNameButton.className = "profile-name__button button";
        changeNameButton.style.display = "none";
        changeNameButton.addEventListener("click", async () => {
            try {
                const newName = name.innerText.trim();
                const forbiddenChars = ["!", ",", "(", ")", "*", "&", "?", "<", ">"];

                if (newName === this.name) throw new Error("нет изменений");
                if (name.innerText.trim().length <= 4) throw new Error("минимальная длина 4 символа");
                if (forbiddenChars.some(char => newName.includes(char))) throw new Error("имя не должно содержать специальные символы");

                const response = await Api.updateUsername(name.innerText);
                const updatedName = response.name;

                if (!updatedName) {
                    console.log("Ошибка");
                } else {
                    window.location.reload();
                };

            } catch (error) {
                console.log(`Ошибка при изменении имени пользователя: ${error.message}`);
                changeNameButton.style.display = "none";
                counter.style.display = "none";
                name.innerText = this.name;
                name.contentEditable = "false";
                changeCancelButton.style.display = "none";
            };
        });

        const changeCancelButton = document.createElement("button");
        changeCancelButton.innerText = "Отменить";
        changeCancelButton.className = "profile-name__button button cancel";
        changeCancelButton.style.display = "none";
        changeCancelButton.addEventListener("click", () => {
            changeNameButton.style.display = "none";
            counter.style.display = "none";
            name.innerText = this.name;
            name.contentEditable = "false";
            changeCancelButton.style.display = "none";
        });

        name.addEventListener("input", () => {
            const text = name.innerText;

            if (text.length > maxLength) {
                name.innerText = text.substring(0, maxLength);
            };

            counter.innerHTML = `<p><span>${name.innerText.length}</span> / ${maxLength}</p>`;
            setCounterColor();
        });

        const pencil = loadIcon("pencil", 16, 16);
        pencil.addEventListener("click", () => {
            name.contentEditable = "true";
            name.focus();
            counter.style.display = "block";
            changeNameButton.style.display = "flex";
            changeCancelButton.style.display = "flex";

            setCounterColor();
        });

        nameContainer.appendChild(name);
        nameContainer.appendChild(counter);
        nameContainer.appendChild(changeNameButton);
        nameContainer.appendChild(changeCancelButton);
        nameContainer.appendChild(pencil);

        return nameContainer;
    }

    createProfileEmail() {
        const emailContainer = document.createElement("div");
        emailContainer.className = "profile-email";


        const email = document.createElement("p");
        email.className = "profile-email__text";
        email.innerText = this.email;

        const pencil = loadIcon("pencil", 16, 16);

        emailContainer.appendChild(email);
        emailContainer.appendChild(pencil);

        return emailContainer;
    }

    createProfileRole() {
        const role = document.createElement("span");
        role.className = "profile-role";
        role.innerText = this.role;

        return role;
    }

    createProfileLogout() {
        const logoutButton = document.createElement("button");
        logoutButton.className = "profile-logout button cancel";
        logoutButton.type = "button";
        logoutButton.innerText = "Выйти";

        logoutButton.addEventListener("click", async () => {
            try {
                await Api.logout();
                window.location.href = "/src/pages/login.html";
            } catch (error) {
                console.log(`Ошибка сервера: ${error}`);
                alert("Ошибка");
            };
        });

        return logoutButton;
    }
}