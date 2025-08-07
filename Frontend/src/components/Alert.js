import { loadIcon } from "../utils/loadIcon";

export class Alert {
    constructor() {
        this.alert = document.createElement("div");
    }

    render(iconName = "info", titleText, descriptionText) {
        this.alert.className = "alert hide";

        const title = document.createElement("h2");
        title.className = "alert-title";
        title.innerText = titleText;

        const description = document.createElement("p");
        description.className = "alert-description";
        description.innerText = descriptionText;

        const icon = loadIcon(iconName, 48);

        const closeButton = document.createElement("button");
        closeButton.className = "alert-close";
        closeButton.appendChild(document.createElement("span"));
        closeButton.appendChild(document.createElement("span"));

        closeButton.addEventListener("click", () => {
            this.alert.classList.add("hide");

            setTimeout(() => {
                this.alert.remove();
            }, 500);
        });

        this.alert.appendChild(closeButton);
        this.alert.appendChild(icon);
        this.alert.appendChild(title);
        this.alert.appendChild(description);

        return this.alert;
    }

    show() {
        this.alert.classList.remove("hide");
    }
}