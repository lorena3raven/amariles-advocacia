/* Ponto de entrada do site: estilos e scripts */

// Estilos (a ordem importa: variáveis e base primeiro; depois, na ordem da página)
import "./styles/variaveis.css";
import "./styles/base.css";
import "./styles/cabecalho.css";
import "./styles/inicio.css";
import "./styles/citacao.css";
import "./styles/atuacao.css";
import "./styles/marca.css";
import "./styles/escritorio.css";
import "./styles/advogada.css";
import "./styles/contato.css";
import "./styles/rodape.css";
import "./styles/animacoes.css";

// Scripts
import { iniciarFotosOpcionais } from "./scripts/imagens.js";
import { iniciarMenu } from "./scripts/menu.js";
import { iniciarAnimacoes } from "./scripts/animacoes.js";

iniciarFotosOpcionais();
iniciarMenu();
iniciarAnimacoes();

// Ano no rodapé
const ano = document.querySelector(".ano");
if (ano) ano.textContent = "© " + new Date().getFullYear();

// CSS já carregado: mostra a página e dispara a entrada do Início
document.documentElement.classList.remove("carregando");
document.documentElement.classList.add("pronto");
