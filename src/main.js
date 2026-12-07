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

// Scripts
import { iniciarLogo, desenharRaios } from "./scripts/imagens.js";
import { iniciarMenu } from "./scripts/menu.js";
import { iniciarContato } from "./scripts/contato.js";

iniciarLogo();
desenharRaios();
iniciarMenu();
iniciarContato();

// Ano no rodapé
const ano = document.querySelector(".ano");
if (ano) ano.textContent = "© " + new Date().getFullYear();
