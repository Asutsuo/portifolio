declare const lucide: any;

lucide.createIcons();

//ANIMAÇÃO DE BARRAS AO VÊ-LAS APENAS
const infoPercentages: any = document.querySelector("#info-percentages");
const bars = document.querySelectorAll(".info-percentage-bar");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      bars.forEach((bar, index) => {
        setTimeout(() => {
          bar.classList.add("animate");
        }, index * 200);
      });

      observer.unobserve(entry.target);
    });
  },
  {
    threshold: 0.3,
  },
);

observer.observe(infoPercentages);

//LÓGICA DO SISTEMA DE TEMAS
const root: any = document.documentElement;
const themeToggle: any = document.querySelector("#theme-toggle");

function setTheme(theme: any) {
  root.setAttribute("data-theme", theme);
  localStorage.setItem("theme", theme);
}

themeToggle.addEventListener("change", () => {
  const atual: any = root.getAttribute("data-theme");
  setTheme(atual === "light" ? "dark" : "light");
});

//LÓGICA DO FORMULÁRIO DE EMAIL (DECIDI USAR MAILTO)
function enviarEmail(event: any) {
  event.preventDefault();

  const nomeInput = document.querySelector<HTMLInputElement>("#nome");
  const emailInput = document.querySelector<HTMLInputElement>("#email");
  const mensagemInput = document.querySelector<HTMLInputElement>("#mensagem");

  let nome: string = "";
  let email: string = "";
  let mensagem: string = "";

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

  const corpo = encodeURIComponent(
    `Nome: ${nome}
    Email: ${email}
    
    Projeto: ${mensagem}`,
  );

  window.location.href = `mailto:danielgomes132005@gmail.com?subject=${assunto}&body=${corpo}`;
}
