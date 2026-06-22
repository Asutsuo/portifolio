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
//LÓGICA DO FORMULÁRIO DE EMAIL (DECIDI USAR MAILTO)
function enviarEmail(event) {
    event.preventDefault();
    const nomeInput = document.querySelector("#nome");
    const emailInput = document.querySelector("#email");
    const mensagemInput = document.querySelector("#mensagem");
    let nome = "";
    let email = "";
    let mensagem = "";
    if (nomeInput) {
        nome = nomeInput.value;
    }
    if (emailInput) {
        email = emailInput.value;
    }
    if (mensagemInput) {
        mensagem = mensagemInput.value;
    }
    const assunto = encodeURIComponent("Nova proposta de " + nome);
    const corpo = encodeURIComponent(`Nome: ${nome}
    Email: ${email}
    
    Projeto: ${mensagem}`);
    window.location.href = `mailto:danielgomes132005@gmail.com?subject=${assunto}&body=${corpo}`;
}
//# sourceMappingURL=app.js.map