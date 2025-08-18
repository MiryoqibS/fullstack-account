import { Api } from "../utils/api";

export class Header {
    async init(parentNode) {
        const header = await this.render();
        parentNode.appendChild(header);
    }

    async render() {
        const header = document.createElement("header");
        header.className = "header";

        const headerMain = document.createElement("div");
        headerMain.className = "header-main container";

        const logo = this.createLogo();
        const actions = await this.createActions();

        headerMain.appendChild(logo);
        headerMain.appendChild(actions);

        header.appendChild(headerMain);

        return header;
    }

    createLogo() {
        const logo = document.createElement("a");
        logo.className = "header-logo";
        logo.href = "/";

        const logoTitle = document.createElement("h1");
        logoTitle.innerText = "Аккаунты"
        logo.appendChild(logoTitle);

        return logo;
    }

    async createActions() {
        const actions = document.createElement("div");
        actions.className = "header-actions";

        try {
            const response = await Api.getProfile();
            const user = response.user;

            const profileButton = document.createElement("button");
            profileButton.className = "header-actions__button button";
            profileButton.onclick = () => window.location.href = "/src/pages/profile.html";

            const profileUsername = document.createElement("p");
            profileUsername.innerText = user.name;

            const profileAvatar = document.createElement("img");
            profileAvatar.src = user.avatar;

            profileButton.appendChild(profileUsername);
            profileButton.appendChild(profileAvatar);

            actions.appendChild(profileButton);
        } catch (error) {
            const LINKS = [
                {
                    title: "Авторизация",
                    link: "/src/pages/login.html",
                },
                {
                    title: "Регистрация",
                    link: "/src/pages/register.html",
                },
            ];

            LINKS.forEach(({ title, link }) => {
                const action = document.createElement("button");
                action.onclick = () => window.location.href = link;
                action.innerText = title;
                action.className = "header-actions__button button";
                actions.appendChild(action);
            });
        }

        return actions;
    }
}