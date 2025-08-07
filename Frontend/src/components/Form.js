export class Form {
    constructor(parentNode) {
        this.parentNode = parentNode;
    }

    createForm(action, method = "POST") {
        const form = document.createElement("form");
        form.method = method;
        form.action = action;
        form.className = "form";

        return form;
    }

    createTitle(titleText) {
        const title = document.createElement("h2");
        title.innerText = titleText;
        title.className = "form-title";

        return title;
    }

    createField(titleText, type = "text", placeholder, name) {
        const field = document.createElement("div");
        field.className = "form-field";

        const title = document.createElement("span");
        title.className = "form-field__title";
        title.innerText = titleText;

        const input = document.createElement("input");
        input.className = "form-field__input";
        input.placeholder = placeholder;
        input.type = type;
        input.name = name;

        field.appendChild(title);
        field.appendChild(input);

        return field;
    }

    createSubmit(text) {
        const button = document.createElement("button");
        button.className = "btn form-submit";
        button.type = "submit";
        button.innerText = text;

        return button;
    }
}