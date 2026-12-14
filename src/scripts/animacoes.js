/* Revela os blocos do site conforme a pessoa rola a página */

// [seletor, efeito, intervalo entre itens do mesmo grupo em segundos]
const GRUPOS = [
  [".citacao blockquote", "fade", 0],
  [".atuacao-cab > *", "subir", 0.1],
  [".cartoes li", "subir", 0.05],
  [".civil-lista li", "subir", 0.1],
  [".faixa-marca", "fade", 0],
  [".escritorio-texto > *", "subir", 0.08],
  [".etapas li", "subir", 0.1],
  [".advogada-foto", "esquerda", 0],
  [".advogada-texto > *", "subir", 0.06],
  [".contato-foto", "esquerda", 0],
  [".contato-texto > *", "subir", 0.08],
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
