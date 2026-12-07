/* Logo: tenta o .webp, depois o .jpg; se nenhum carregar, mostra o nome em texto */
export function iniciarLogo() {
  const marca = document.querySelector(".marca");
  const logo = document.querySelector(".marca-img");
  if (!marca || !logo) return;

  const falhou = () => {
    const alternativa = logo.dataset.alternativa;
    if (alternativa && !logo.src.endsWith(alternativa)) {
      logo.src = alternativa;
    } else {
      marca.classList.add("sem-logo");
    }
  };

  logo.addEventListener("error", falhou);
  if (logo.complete && logo.naturalWidth === 0) falhou();
}

/* Sobre: desenha os fios finos que irradiam ao redor da foto oval */
export function desenharRaios() {
  const svg = document.querySelector(".sobre-raios");
  if (!svg) return;

  const centro = 300;
  // Meia-largura e meia-altura do oval dentro do desenho (oval = 66% da área, proporção 4:5)
  const rx = (0.66 / 1.12) * 300 + 26;
  const ry = rx * 1.25 - 6;
  const alcance = 300;
  const linhas = [];

  // Dois leques: um à esquerda e um à direita do retrato
  const leques = [[-62, 62], [118, 242]];
  leques.forEach(([inicio, fim]) => {
    for (let a = inicio; a <= fim; a += 12) {
      const rad = (a * Math.PI) / 180;
      const cos = Math.cos(rad);
      const sin = Math.sin(rad);
      const x1 = centro + rx * cos;
      const y1 = centro + ry * sin;
      const x2 = centro + alcance * cos * 1.4;
      const y2 = centro + alcance * sin * 1.4;
      linhas.push(`<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}"/>`);
    }
  });

  svg.innerHTML = linhas.join("");
}
