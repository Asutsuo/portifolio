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
