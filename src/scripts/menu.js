/* Menu: abre e fecha no celular, rola até as seções e marca a seção visível */
export function iniciarMenu() {
  const botao = document.querySelector(".menu-botao");
  const menu = document.getElementById("menu");
  if (!botao || !menu) return;

  const fechar = (devolverFoco) => {
    menu.classList.remove("aberto");
    botao.setAttribute("aria-expanded", "false");
    if (devolverFoco) botao.focus();
  };

  botao.addEventListener("click", () => {
    const abrir = botao.getAttribute("aria-expanded") !== "true";
    menu.classList.toggle("aberto", abrir);
    botao.setAttribute("aria-expanded", String(abrir));
    if (abrir) menu.querySelector("a").focus();
  });

  // Sombra no cabeçalho depois que a página rola
  const topo = document.querySelector(".topo");
  const marcarRolagem = () => topo.classList.toggle("rolado", window.scrollY > 8);
  window.addEventListener("scroll", marcarRolagem, { passive: true });
  marcarRolagem();

  // Esc fecha o menu
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.classList.contains("aberto")) fechar(true);
  });

  // Clique fora do cabeçalho fecha o menu
  document.addEventListener("click", (e) => {
    if (menu.classList.contains("aberto") && !e.target.closest(".topo")) fechar(false);
  });

  // Links âncora: rolagem suave e foco no destino (bom para teclado e leitor de tela)
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      const id = link.getAttribute("href").slice(1);
      const alvo = id && document.getElementById(id);
      if (!alvo) return;
      e.preventDefault();
      fechar(false);
      const reduzir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      alvo.scrollIntoView({ behavior: reduzir ? "auto" : "smooth", block: "start" });
      alvo.setAttribute("tabindex", "-1");
      alvo.focus({ preventScroll: true });
      try { history.replaceState(null, "", "#" + id); } catch { /* sem histórico */ }
    });
  });

  // Destaca no menu a seção que está na tela
  const links = [...menu.querySelectorAll("a")];
  const secoes = links.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);
  if (!("IntersectionObserver" in window)) return;

  const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
      if (!entrada.isIntersecting) return;
      links.forEach((a) => {
        if (a.getAttribute("href") === "#" + entrada.target.id) a.setAttribute("aria-current", "true");
        else a.removeAttribute("aria-current");
      });
    });
  }, { rootMargin: "-45% 0px -50% 0px" });

  secoes.forEach((secao) => observador.observe(secao));
}
