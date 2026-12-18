// DOM Elements

const themeToggle = document.getElementById("theme-btn");

const themeText = document.getElementById("theme-text");

const themeIcon = themeToggle.querySelector("i");


// Apply selected theme

function applyTheme(isDark) {

    document.body.classList.toggle("dark-mode", isDark);

    themeText.textContent =
        isDark ? "Light Mode" : "Dark Mode";

    themeIcon.className =
        isDark ? "fa-solid fa-sun me-2" : "fa-regular fa-moon me-2";

}


// Restore saved theme

applyTheme(localStorage.getItem("theme") === "dark");


// Theme button click event

themeToggle.addEventListener("click", () => {

    const isDark =
        !document.body.classList.contains("dark-mode");

    applyTheme(isDark);

    localStorage.setItem("theme", isDark ? "dark" : "light");

});