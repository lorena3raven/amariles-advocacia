markdown
<div align="center">

  # Amariles Valente Advocacia

  Site institucional de página única (One Page) focado em Direito de Família e Sucessões e consultoria jurídica em São Paulo.
  
  [![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://vercel.com/)
  [![Vite](https://img.shields.io/badge/Vite-B73BFE?style=for-the-badge&logo=vite&logoColor=FFD62E)](https://vitejs.dev/)
  [![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)]()
  [![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)]()
  [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)]()
</div>

<br>

## 📋 Sobre o Projeto

Este projeto foi desenvolvido para apresentar de forma elegante, moderna e responsiva os serviços jurídicos da advogada Amariles Valente. O site conta com uma navegação fluida, design sofisticado (utilizando paleta de cores e tipografia personalizadas) e foco em acessibilidade.

## ✨ Funcionalidades

- **Design Responsivo:** Adaptado para desktops, tablets e celulares.
- **Navegação Suave:** Rolagem animada entre as seções.
- **Menu Mobile:** Menu hambúrguer interativo para dispositivos móveis.
- **Acessibilidade:** Estrutura semântica, foco visível e links de atalho (Skip to content).
- **Performance:** Otimização de imagens e carregamento rápido com Vite.
- **Fontes Locais:** Uso da fonte Quiche Sans (hospedada localmente) e Montserrat (Google Fonts).

## 🚀 Tecnologias Utilizadas

- **[Vite](https://vitejs.dev/):** Build tool e servidor de desenvolvimento.
- **HTML5 & CSS3:** Estrutura e estilização (Flexbox, CSS Grid, Variáveis CSS).
- **JavaScript (Vanilla):** Lógica do menu, contatos dinâmicos e efeitos visuais.
- **[Vercel](https://vercel.com/):** Hospedagem e deploy contínuo.

## 📁 Estrutura de Pastas

```text
amariles-site/
├── public/
│   └── images/             # Imagens do site (logos, retratos, fundos)
├── src/
│   ├── fonts/              # Arquivos da fonte Quiche Sans (.otf)
│   ├── scripts/
│   │   ├── contato.js      # Lógica de exibição de WhatsApp, e-mail e OAB
│   │   ├── imagens.js      # Fallback da logo e desenho dos raios
│   │   └── menu.js         # Menu mobile, scroll suave e seção ativa
│   ├── styles/
│   │   ├── variaveis.css   # Cores da marca, fontes e tokens globais
│   │   ├── base.css        # Reset, tipografia, botões e acessibilidade
│   │   ├── cabecalho.css   # Estilos do header e menu
│   │   ├── inicio.css      # Seção 1: Início (Hero)
│   │   ├── sobre.css       # Seção 2: Sobre Amariles
│   │   ├── familia.css     # Seção 3: Direito de Família
│   │   ├── sucessoes.css   # Seção 4: Direito das Sucessões
│   │   ├── consultoria.css # Seção 5: Consultoria Jurídica
│   │   ├── contato.css     # Seção 6: Contato
│   │   └── rodape.css      # Estilos do rodapé
│   └── main.js             # Ponto de entrada (importa estilos e scripts)
├── index.html              # Todo o conteúdo do site (One Page)
├── package.json
├── vite.config.js
└── README.md
```

## 🛠️ Como Rodar o Projeto Localmente

Você precisará do [Node.js](https://nodejs.org/) instalado em sua máquina.

1. Clone o repositório:
   ```bash
   git clone https://github.com/seu-usuario/amariles-site.git
   ```
2. Acesse a pasta do projeto:
   ```bash
   cd amariles-site
   ```
3. Instale as dependências:
   ```bash
   npm install
   ```
4. Inicie o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```
5. Abra `http://localhost:5173` no seu navegador.

## ⚙️ Edições Comuns

- **Textos e temas das áreas:** Altere diretamente no `index.html`.
- **WhatsApp, e-mail e OAB:** Preencha o objeto `CONTATO` em `src/scripts/contato.js`. Campos vazios não aparecem no site.
- **Cores e Fontes:** Altere as variáveis no arquivo `src/styles/variaveis.css`.
- **Imagens:** Substitua os arquivos na pasta `public/images/`.

## 🌐 Deploy

O deploy é feito automaticamente via **Vercel** a cada `push` na branch `main`. 
Para gerar a versão de produção manualmente:
```bash
npm run build
```
Os arquivos otimizados estarão na pasta `dist/`.

---

<div align="center">
  <p>Desenvolvido por <strong>Paula Melo</strong></p>
  <p>📧 Contato: <a href="mailto:paulamelo2404@gmail.com">paulamelo2404@gmail.com</a></p>
</div>
