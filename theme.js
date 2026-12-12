
// Attendify - Dark Mode
// Member 5 Contribution

document.addEventListener("DOMContentLoaded", function () {

    const button = document.createElement("button");

    button.id = "themeToggle";
    button.type = "button";

    document.body.appendChild(button);

    function applyTheme(theme) {

        document.body.classList.toggle(
            "dark-mode", theme === "dark"
        );

        button.textContent = theme === "dark"
            ? "☀️ Light Mode"
            : "🌙 Dark Mode";

        localStorage.setItem("theme", theme);
    }

    const savedTheme = localStorage.getItem("theme") || "light";

    applyTheme(savedTheme);

    button.addEventListener("click", function () {

        const isDark = document.body.classList.contains("dark-mode");

        applyTheme(isDark ? "light" : "dark");
    });

});
