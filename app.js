"use strict";
lucide.createIcons();
//ANIMAÇÃO DE BARRAS AO VÊ-LAS APENAS
const infoPorcentages = document.querySelector("#info-percentages");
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
observer.observe(infoPorcentages);
//# sourceMappingURL=app.js.map