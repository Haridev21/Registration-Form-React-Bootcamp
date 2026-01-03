document.addEventListener("DOMContentLoaded", function () {

    const form = document.querySelector("form");
    const inputs = document.querySelectorAll("input, select, textarea");

    function showError(element, message) {
        removeError(element);

        const error = document.createElement("small");
        error.className = "error-msg";
        error.style.color = "red";
        error.style.fontSize = "12px";
        error.textContent = message;

        element.parentElement.appendChild(error);
    }

    function removeError(element) {
        const existingError = element.parentElement.querySelector(".error-msg");
        if (existingError) {
            existingError.remove();
        }
    }

    function validateName() {
        const name = form.querySelector("input[type='text']");
        if (name.value.trim().length < 3) {
            showError(name, "Name must be at least 3 characters");
            return false;
        }
        removeError(name);
        return true;
    }

    function validateEmail() {
        const email = form.querySelector("input[type='email']");
        const pattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

        if (!pattern.test(email.value)) {
            showError(email, "Enter a valid email address");
            return false;
        }
        removeError(email);
        return true;
    }

    function validateSelect() {
        const year = form.querySelector("select");
        if (year.value === "") {
            showError(year, "Please select your year of study");
            return false;
        }
        removeError(year);
        return true;
    }

    function validateRadio() {
        const radios = document.querySelectorAll("input[name='type']");
        let checked = false;

        radios.forEach(radio => {
            if (radio.checked) checked = true;
        });

        if (!checked) {
            alert("Please select participation type");
            return false;
        }
        return true;
    }

    function validateTextarea() {
        const text = form.querySelector("textarea");
        if (text.value.trim().length < 10) {
            showError(text, "Minimum 10 characters required");
            return false;
        }
        removeError(text);
        return true;
    }

    inputs.forEach(input => {
        input.addEventListener("blur", function () {
            switch (input.tagName) {
                case "INPUT":
                    if (input.type === "text") validateName();
                    if (input.type === "email") validateEmail();
                    break;

                case "SELECT":
                    validateSelect();
                    break;

                case "TEXTAREA":
                    validateTextarea();
                    break;
            }
        });
    });

    // Submit event
    form.addEventListener("submit", function (event) {
        event.preventDefault();

        const isValid =
            validateName() &&
            validateEmail() &&
            validateSelect() &&
            validateRadio() &&
            validateTextarea();

        if (isValid) {
            alert("Registration successful!");
            form.reset();
        }
    });

});
