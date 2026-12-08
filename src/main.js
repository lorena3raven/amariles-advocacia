/* Ponto de entrada do site: estilos e scripts */

// Estilos (a ordem importa: variáveis e base primeiro)
import "./styles/variaveis.css";
import "./styles/base.css";
import "./styles/cabecalho.css";
import "./styles/inicio.css";
import "./styles/sobre.css";
import "./styles/familia.css";
import "./styles/sucessoes.css";
import "./styles/consultoria.css";
import "./styles/contato.css";
import "./styles/rodape.css";
import "./styles/animacoes.css";

// Scripts
import { iniciarLogo, desenharRaios } from "./scripts/imagens.js";
import { iniciarMenu } from "./scripts/menu.js";
import { iniciarContato } from "./scripts/contato.js";
import { iniciarAnimacoes } from "./scripts/animacoes.js";

iniciarLogo();
desenharRaios();
iniciarMenu();
iniciarContato();
iniciarAnimacoes();

// Ano no rodapé
const ano = document.querySelector(".ano");
if (ano) ano.textContent = "© " + new Date().getFullYear();

// CSS já carregado: mostra a página e dispara a entrada do Início
document.documentElement.classList.remove("carregando");
document.documentElement.classList.add("pronto");
