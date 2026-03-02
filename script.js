// Typing Effect
const text = "Frontend Developer";
let i = 0;

function typing() {
    if (i < text.length) {
        document.getElementById("typing").innerHTML += text.charAt(i);
        i++;
        setTimeout(typing, 100);
    }
}

window.onload = function() {
    typing();
    AOS.init({
        duration: 1000,
        once: true
    });
};

// Theme Toggle
const toggleBtn = document.getElementById("themeToggle");

toggleBtn.addEventListener("click", () => {
    const currentTheme = document.body.getAttribute("data-bs-theme");

    if (currentTheme === "dark") {
        document.body.setAttribute("data-bs-theme", "light");
        toggleBtn.textContent = "Dark Mode";
    } else {
        document.body.setAttribute("data-bs-theme", "dark");
        toggleBtn.textContent = "Light Mode";
    }
});