# Amariles Valente Advocacia

Site institucional de página única: Direito de Família e Sucessões e consultoria jurídica em São Paulo.

Feito com HTML, CSS e JavaScript simples, usando o [Vite](https://vitejs.dev/) só para rodar e gerar a versão final.

## Como rodar

Precisa do [Node.js](https://nodejs.org/) instalado.

```bash
npm install      # só na primeira vez
npm run dev      # abre o site em http://localhost:5173
npm run build    # gera a versão final na pasta dist/
npm run preview  # mostra a versão final antes de publicar
```

Para publicar, envie o conteúdo da pasta `dist/` para a hospedagem.

## Estrutura

```
amariles-site/
├── index.html              Todo o conteúdo das seis seções
├── public/
│   └── images/             Logos (e, depois, o retrato oficial)
├── src/
│   ├── main.js             Junta os estilos e os scripts
│   ├── scripts/
│   │   ├── contato.js      WhatsApp, e-mail e OAB (preencha aqui)
│   │   ├── imagens.js      Logo (.webp → .jpg → texto) e retrato
│   │   └── menu.js         Menu do celular, rolagem e seção ativa
│   └── styles/
│       ├── variaveis.css   Cores da marca e fontes
│       ├── base.css        Reset, foco, botões e rótulos
│       ├── cabecalho.css
│       ├── inicio.css      1. Início
│       ├── sobre.css       2. Sobre Amariles
│       ├── familia.css     3. Direito de Família
│       ├── sucessoes.css   4. Direito das Sucessões
│       ├── consultoria.css 5. Consultoria jurídica
│       ├── contato.css     6. Contato
│       └── rodape.css
├── package.json
└── vite.config.js
```

## Edições comuns

- **Textos e temas das áreas:** em `index.html`. Na lista de Família, cada tema é um `<li>`; em Sucessões, cada tema é um `<div class="tema">`. Copie ou apague o bloco inteiro.
- **WhatsApp, e-mail e OAB:** preencha o objeto `CONTATO` em `src/scripts/contato.js`. Campos vazios não aparecem.
- **Retrato oficial:** salve a foto como `public/images/retrato-amariles.jpg` e descomente a linha `<img>` indicada em `index.html`.
- **Logo em .webp:** salve `Logotipo_Oficial_AV_JPG.webp` em `public/images/`. Sem ele, o site usa o `.jpg`.
- **Cores:** `src/styles/variaveis.css` (paleta do Manual da Marca).
