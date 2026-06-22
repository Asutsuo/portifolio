"use strict";
lucide.createIcons();
//ANIMAÇÃO DE BARRAS AO VÊ-LAS APENAS
const infoPercentages = document.querySelector("#info-percentages");
const bars = document.querySelectorAll(".info-percentage-bar");
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (!entry.isIntersecting)
            return;
        bars.forEach((bar, index) => {
            setTimeout(() => {
                bar.classList.add("animate");
            }, index * 200);
        });
        observer.unobserve(entry.target);
    });
}, {
    threshold: 0.3,
});
observer.observe(infoPercentages);
//LÓGICA DO SISTEMA DE TEMAS
const root = document.documentElement;
const themeToggle = document.querySelector("#theme-toggle");
function setTheme(theme) {
    root.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
}
themeToggle.addEventListener("change", () => {
    const atual = root.getAttribute("data-theme");
    setTheme(atual === "light" ? "dark" : "light");
});
//# sourceMappingURL=app.js.map