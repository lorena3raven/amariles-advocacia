np/* ---------------------------------------------------------
   DADOS DE CONTATO OFICIAIS
   Preencha entre as aspas. Campos vazios ficam ocultos no site.
   whatsapp: só números, com DDI e DDD. Ex.: "5511900000000"
   email:    ex.: "contato@dominio.adv.br"
   oab:      ex.: "OAB/SP 000.000"
   --------------------------------------------------------- */
export const CONTATO = {
  whatsapp: "",
  email: "",
  oab: ""
};

/* Mostra na seção Contato só os campos preenchidos acima */
function preencher(campo, texto, href) {
  const item = document.querySelector(`[data-campo="${campo}"]`);
  if (!item || !texto) return;
  const link = item.querySelector("a");
  if (link) {
    link.textContent = texto;
    link.href = href;
  } else {
    item.querySelector("dd").textContent = texto;
  }
  item.hidden = false;
}

export function iniciarContato() {
  const zap = (CONTATO.whatsapp || "").replace(/\D/g, "");
  if (zap) {
    const local = zap.startsWith("55") ? zap.slice(2) : zap;
    const legivel = local.length >= 10
      ? `(${local.slice(0, 2)}) ${local.slice(2, -4)}-${local.slice(-4)}`
      : zap;
    preencher("whatsapp", legivel, `https://wa.me/${zap}`);
  }

  const email = (CONTATO.email || "").trim();
  if (email) preencher("email", email, `mailto:${email}`);

  const oab = (CONTATO.oab || "").trim();
  if (oab) preencher("oab", oab);
}
