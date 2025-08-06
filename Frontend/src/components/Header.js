export class Header {
    constructor(parentNode) {
        this.parentNode = parentNode;
    }

    init() {
        const header = this.render();
        this.parentNode.appendChild(header);
    }

    render() {
        const header = document.createElement("header");
        header.className = "header";

        const logo = this._createLogo();
        const navbar = this._createNav();

        header.appendChild(logo);
        header.appendChild(navbar);

        return header;
    }

    _createLogo() {
        const logo = document.createElement("a");
        logo.className = "header-logo";
        logo.href = "/";
        logo.innerText = "";

        return logo;
    }

    _createNav() {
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

        const nav = document.createElement("nav");
        nav.className = "header-nav";

        LINKS.forEach(({title, link}) => {
            const navLink = document.createElement("a");
            navLink.href = link;
            navLink.innerText = title;
            navLink.className = "header-nav__link";
            nav.appendChild(navLink);
        });

        return nav;
    }
}