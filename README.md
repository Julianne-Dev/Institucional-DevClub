# DevClub — Página Institucional

<p>Página institucional desenvolvida como desafio do processo seletivo para vaga de Programador(a) Full Stack no DevClub. <br> O objetivo do desafio era criar uma página que fugisse do modelo comum de "página institucional" e gerasse a reação surpreendente ao ser aberta. </p>

## 🔗 Sobre o desafio

O briefing pedia uma página que apresentasse:
- O que é o DevClub
- As formações oferecidas
- Quem somos / a história por trás da escola
- Alunos formados
- Empresas que contratam os alunos
- Tutores

Com a exigência explícita de **não ser uma página comum**, e a liberdade (e recomendação) de usar IA no processo, desde que o autor entenda e saiba explicar cada decisão tomada.

## 🧠 Conceito

A ideia central da página é usar a própria linguagem de programação como metáfora visual da proposta do DevClub: **transformar pessoas sem experiência em desenvolvedores contratáveis**.

Isso aparece em dois pontos principais:

1. **Hero com terminal animado** — em vez de uma imagem estática, o hero mostra um terminal "rodando" um script (`transformacao.sh`) que digita, em tempo real, a jornada de alguém saindo de `whoami: eletricista` até `deploy concluído: Desenvolvedor(a) Full Stack`. É a metáfora "código muda vidas" acontecendo na tela.
2. **Header com rede de partículas animada** — inspirado no estilo de fundos "hipnóticos" que a Asimov Academy usa em seus materiais (mencionada como referência de gosto do fundador durante o processo seletivo), o cabeçalho tem uma rede de pontos que se movem lentamente e reagem ao mouse, remetendo a redes neurais / conexões de código.

O restante do layout (hero centralizado, visual grande abaixo do texto, faixa de empresas logo em seguida) segue o padrão de estrutura usado pela [Adapta](https://adapta.org/home-g), referência de identidade visual sugerida no material de apoio do desafio.

## 🛠️ Tecnologias

Projeto construído **sem frameworks e sem bibliotecas externas de UI** — HTML, CSS e JavaScript puros (vanilla), de propósito, para deixar todo o código auditável e fácil de explicar linha a linha em entrevista.

- **HTML5** semântico
- **CSS3** — variáveis (custom properties), Grid, Flexbox, `backdrop-filter`, animações via `@keyframes` e `transition`
- **JavaScript (ES6+)** — sem libs, sem `canvas`; toda a animação é feita manipulando elementos DOM reais (`<div>`) via `requestAnimationFrame`
- **Google Fonts** — Space Grotesk (títulos), JetBrains Mono (labels/código), Inter (corpo de texto)

Nenhuma dependência de build (Webpack, Vite etc.) é necessária — é só abrir o `index.html` no navegador.

## 📁 Estrutura de arquivos

```
├── index.html      → estrutura e conteúdo da página
├── style.css        → todo o estilo (design tokens em :root, layout, animações)
├── script.js         → toda a lógica JavaScript (ver detalhes abaixo)
└── assets/
    ├── logo devclub.jpg
    └── fotos dos tutores (.jpeg)
```

## ✨ Funcionalidades e como funcionam

### 1. Rede de partículas no header (`script.js`)
Cria de 14 a 28 elementos `<div class="particle">` (a quantidade escala com o tamanho do header) que se movem lentamente e quicam nas bordas. Para cada **par** de partículas, existe um `<div class="link">` pré-criado (um retângulo de 1px de altura, esticado e rotacionado via `transform`) que liga os dois pontos quando eles estão próximos o suficiente — é isso que cria o efeito de "rede/constelação". O mouse exerce uma leve atração sobre os pontos próximos. Tudo é feito com DOM puro (sem `<canvas>`), reaproveitando os mesmos elementos a cada frame por performance. Respeita `prefers-reduced-motion`, desenhando um único frame estático para quem tem essa preferência ativada no sistema.

### 2. Terminal animado no hero (`script.js`)
Um array de "linhas" é digitado caractere por caractere dentro do `.term-body`, simulando comandos reais de terminal (`whoami`, `npm install`, `node transformar.js`) intercalados com uma barra de progresso animada via CSS `transition`. Ao final da sequência, o terminal se limpa e recomeça em loop.

### 3. Scroll reveal (`script.js`)
Usa a API nativa `IntersectionObserver` para adicionar a classe `.in` em elementos `.reveal` conforme entram na viewport, disparando a transição de opacidade/posição já definida no CSS — sem precisar escutar o evento `scroll` manualmente (mais performático).

### 4. Design tokens (`style.css`)
Toda a paleta de cores, fontes e espaçamentos-chave estão centralizados em variáveis CSS (`:root`), o que facilita trocar a identidade visual inteira mudando poucos valores.

## 🤖 Uso de IA no desenvolvimento

Conforme incentivado pelo próprio desafio, o projeto foi construído com apoio de IA (Claude) em todas as etapas — geração de estrutura inicial, animações, ajustes de responsividade e depuração de bugs de HTML mal fechado. Todo o código foi revisado e é de conhecimento do autor: cada função, seletor e decisão de layout pode ser explicada em detalhes durante a entrevista técnica.

## ⚠️ Dados de exemplo 

Os seguintes conteúdos são **placeholders** e os depoimentos de alunos sao meramente ilustrativos:
- Depoimentos de alunos (seção `#alunos`) — nomes e resultados 
- Nome/cargo dos tutores — conferir se os dados e fotos usados em `assets/` refletem o time real e têm autorização de uso de imagem

## 🚀 Como rodar

Não é necessário nenhum servidor ou instalação. Basta:

1. Clonar/baixar o repositório
2. Garantir que a pasta `assets/` está no mesmo diretório do `index.html`
3. Abrir o `index.html` diretamente no navegador

## 👤 Autor

Desenvolvido para o desafio técnico da vaga de Programador(a) Full Stack — DevClub.
