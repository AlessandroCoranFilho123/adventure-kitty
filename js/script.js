document.addEventListener("DOMContentLoaded", () => {
  initMobileMenu();
});

/* ── Menu de navegação mobile ─────────────────────────────────── */
function initMobileMenu() {
  const toggle = document.querySelector(".nav-toggle");
  const menu = document.getElementById("menu-principal");

  if (!toggle || !menu) return;

  function fecharMenu() {
    menu.classList.remove("aberto");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Abrir menu de navegação");
  }

  toggle.addEventListener("click", () => {
    const aberto = menu.classList.toggle("aberto");
    toggle.setAttribute("aria-expanded", String(aberto));
    toggle.setAttribute("aria-label", aberto ? "Fechar menu de navegação" : "Abrir menu de navegação");
  });

  // Fecha o menu após escolher uma seção
  menu.addEventListener("click", (event) => {
    if (event.target.closest("a")) fecharMenu();
  });

  // Padrão de disclosure (APG): Escape fecha e devolve o foco ao botão
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menu.classList.contains("aberto")) {
      fecharMenu();
      toggle.focus();
    }
  });

  // Fecha ao clicar fora do menu
  document.addEventListener("click", (event) => {
    if (menu.classList.contains("aberto") && !event.target.closest("nav")) {
      fecharMenu();
    }
  });
}
