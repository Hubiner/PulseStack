# PulseStack Landing Page

Landing page SaaS estática criada como peça de portfólio front-end, com estética premium, responsividade, microinterações úteis e documentação preparada para GitHub e deploy na Vercel.

## Preview

### Desktop

![Preview desktop](docs/readme/preview-desktop.png)

### Mobile

![Preview mobile](docs/readme/preview-mobile.png)

## Sobre o Projeto

O PulseStack simula a apresentação comercial de um produto SaaS voltado para analytics, automação operacional e visibilidade de receita. O foco deste repositório é demonstrar organização, cuidado visual, consistência de interface e qualidade de acabamento em um projeto estático feito sem framework.

O site foi refinado para manter a identidade original, mas com melhor hierarquia visual, melhor leitura em diferentes larguras de tela, acessibilidade básica reforçada e estrutura mais adequada para um portfólio público.

## Objetivo do Projeto

- Demonstrar domínio de HTML, CSS e JavaScript puro em uma interface moderna.
- Exibir uma landing page comercial com aparência profissional e boa adaptabilidade.
- Servir como projeto de apresentação para GitHub, portfólio e deploy estático na Vercel.

## Tecnologias Utilizadas

- HTML5 semântico
- CSS3 com variáveis, responsividade e animações sutis
- JavaScript vanilla
- Google Fonts (`Manrope` e `Space Grotesk`)

## Funcionalidades

- Hero section com métricas e painel visual de produto.
- Demo interativa de dashboard com abas, dados dinâmicos e controle de intensidade.
- Alternância mensal/anual nos preços com animação.
- Tema claro/escuro com persistência em `localStorage`.
- FAQ acessível com `aria-expanded`, `aria-controls` e regiões associadas.
- Estados visuais refinados de hover, foco e navegação por teclado.
- Layout responsivo para mobile, tablet e desktop.
- Metadados e assets preparados para publicação pública.

## Estrutura de Pastas

```text
site-2-saas/
├─ docs/
│  └─ readme/
│     ├─ preview-desktop.png
│     └─ preview-mobile.png
├─ src/
│  ├─ assets/
│  │  ├─ favicon.svg
│  │  └─ social-preview.svg
│  ├─ scripts/
│  │  ├─ main.js
│  │  └─ site-state.js
│  └─ styles/
│     └─ styles.css
├─ tests/
│  ├─ content.test.mjs
│  ├─ run-tests.mjs
│  └─ site-state.test.mjs
├─ .editorconfig
├─ .gitignore
├─ index.html
└─ README.md
```

## Como Clonar o Repositório

```bash
git clone URL_DO_REPOSITORIO
cd site-2-saas
```

## Como Instalar Dependências

Este projeto não exige dependências externas para rodar localmente.

## Como Rodar Localmente

Como o projeto usa múltiplos arquivos estáticos e scripts separados, o ideal é servir a pasta por HTTP local.

### Opção com Python

```bash
python -m http.server 4173
```

### Opção com Node.js

```bash
npx serve .
```

Depois, abra no navegador:

```text
http://localhost:4173
```

## Como Gerar Build de Produção

Não existe etapa de build. O projeto é estático e pode ser publicado diretamente como arquivos HTML, CSS, JS e assets.

## Como Visualizar no Navegador

- Inicie um servidor HTTP local.
- Acesse `http://localhost:4173`.
- Navegue pelas seções, teste o tema claro/escuro, o toggle de preços, a demo e o FAQ.

## Deploy na Vercel

Este projeto é compatível com deploy estático na Vercel sem necessidade de build customizado.

Fluxo recomendado:

1. Importar o repositório na Vercel.
2. Selecionar a pasta raiz do projeto.
3. Usar preset estático ou `Other`.
4. Manter `index.html` como entrada principal.
5. Publicar normalmente.

## Testes e Validação

Checagens úteis no ambiente local:

```bash
node --check src/scripts/main.js
node tests/run-tests.mjs
```

## Possíveis Melhorias Futuras

- Adicionar versão multi-page com páginas internas de produto e contato.
- Incluir um formulário real com validação e envio.
- Criar mais estados de conteúdo para a demo interativa.
- Adicionar analytics, monitoramento e preview Open Graph com URL absoluta em produção.

## Autor / Créditos

- Projeto demonstrativo para portfólio front-end.
- Identidade visual, marca e dados apresentados são fictícios.
- Qualquer contato institucional deve usar placeholders genéricos, como `contato@empresaexemplo.com`, até a personalização final do projeto.

## Licença

Este repositório ainda não possui uma licença definida.
