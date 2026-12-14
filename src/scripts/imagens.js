/* Foto opcional da faixa da marca (logo na parede de ripas).
   Se o arquivo ainda não existir em public/images/:
   - com data-alternativa, troca pela foto indicada;
   - sem ela, marca a figura com .sem-foto (o CSS mostra a logo branca). */
export function iniciarFotosOpcionais() {
  document.querySelectorAll(".faixa-marca").forEach((figura) => {
    const foto = figura.querySelector("img");
    if (!foto) return;

    const falhou = () => {
      const alternativa = foto.dataset.alternativa;
      if (alternativa && !foto.src.endsWith(alternativa)) {
        foto.src = alternativa;
        if (foto.dataset.altAlternativa) foto.alt = foto.dataset.altAlternativa;
      } else {
        figura.classList.add("sem-foto");
      }
    };

    foto.addEventListener("error", falhou);
    if (foto.complete && foto.naturalWidth === 0) falhou();
  });
}
