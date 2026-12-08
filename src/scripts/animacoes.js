/* Revela os blocos do site conforme a pessoa rola a página */

// [seletor, efeito, intervalo entre itens do mesmo grupo em segundos]
const GRUPOS = [
  [".faixa li", "subir", 0.08],
  [".sobre-foto", "esquerda", 0],
  [".sobre-texto > *", "subir", 0.1],
  [".familia-cab > *", "subir", 0.1],
  [".lista-familia li", "subir", 0.08],
  [".sucessoes-cab > *", "subir", 0.1],
  [".temas-sucessoes .tema", "subir", 0.1],
  [".marca-dagua", "fade", 0],
  [".cartao-texto > *", "subir", 0.08],
  [".cartao-foto", "direita", 0.1],
  [".contato-in > *", "subir", 0.08],
  [".rodape-in > *", "fade", 0.1],
];

export function iniciarAnimacoes() {
  const reduzir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduzir || !("IntersectionObserver" in window)) return;

  const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
      if (!entrada.isIntersecting) return;
      entrada.target.classList.add("visivel");
      observador.unobserve(entrada.target);
    });
  }, { threshold: 0.15, rootMargin: "0px 0px -8% 0px" });

  GRUPOS.forEach(([seletor, efeito, intervalo]) => {
    document.querySelectorAll(seletor).forEach((el, i) => {
      el.classList.add("revelar");
      el.dataset.efeito = efeito;
      el.style.setProperty("--atraso", `${(i * intervalo).toFixed(2)}s`);
      observador.observe(el);
    });
  });
}
