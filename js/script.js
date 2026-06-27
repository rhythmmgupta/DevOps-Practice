function showMessage() {
    const homeMessage = document.getElementById("homeMessage");

    if (homeMessage) {
        homeMessage.textContent = "Hello from JavaScript. The homepage button is working.";
        return;
    }

    alert("Hello from JavaScript!");
}

function setActiveNavigation() {
    const currentPage = document.body.dataset.page;
    const links = document.querySelectorAll(".nav-link");

    links.forEach((link) => {
        const matchesPage =
            (currentPage === "home" && link.getAttribute("href") === "index.html") ||
            (currentPage === "about" && link.getAttribute("href") === "about.html") ||
            (currentPage === "contact" && link.getAttribute("href") === "contact.html");

        if (matchesPage) {
            link.classList.add("active");
        }
    });
}

function setupHomepageButton() {
    const greetButton = document.getElementById("greetButton");

    if (!greetButton) {
        return;
    }

    greetButton.addEventListener("click", showMessage);
}

function setupContactForm() {
    const form = document.getElementById("contactForm");

    if (!form) {
        return;
    }

    const formMessage = document.getElementById("formMessage");

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        const name = document.getElementById("name");
        const email = document.getElementById("email");
        const message = document.getElementById("message");

        if (!name.value.trim() || !email.value.trim() || !message.value.trim()) {
            formMessage.textContent = "Please fill in all fields before submitting.";
            formMessage.style.color = "#b91c1c";
            return;
        }

        if (!email.checkValidity()) {
            formMessage.textContent = "Please enter a valid email address.";
            formMessage.style.color = "#b91c1c";
            return;
        }

        form.reset();
        formMessage.textContent = "Thanks. Your message is ready to send.";
        formMessage.style.color = "#166534";
    });
}

function setCurrentYear() {
    const yearElement = document.getElementById("year");

    if (yearElement) {
        yearElement.textContent = `© ${new Date().getFullYear()}`;
    }
}

document.addEventListener("DOMContentLoaded", () => {
    setActiveNavigation();
    setupHomepageButton();
    setupContactForm();
    setCurrentYear();
});
