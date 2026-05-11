# Cia da Beleza - Cabelo e Esmalteria 💅✨

Bem-vindo ao repositório do site oficial do salão **Cia da Beleza**. Este projeto é uma *Landing Page* moderna, elegante e responsiva, focada em converter visitantes em clientes através de um design luxuoso (Premium Dark Theme) e integração direta com o WhatsApp para agendamentos.

## 🌟 Principais Recursos (Features)
- **Design Premium:** Layout *Dark Theme* com contrastes em dourado e rosa, perfeitamente alinhado com a identidade visual da marca.
- **Integração com WhatsApp:** Modal de agendamento interativo e personalizado. Os clientes podem selecionar o serviço, dia, hora e escrever dúvidas, enviando tudo formatado diretamente para o WhatsApp do salão.
- **Totalmente Responsivo:** Menu *hambúrguer* para celulares e adaptação de colunas (*Grid* e *Flexbox*) garantindo visualização perfeita em qualquer dispositivo (Smartphones, Tablets e Desktops).
- **Animações e Efeitos:**
  - Efeito *Blur* dinâmico (Glassmorphism) no cabeçalho ao rolar a página.
  - *Smooth Scroll* para navegar suavemente entre as seções.
  - Animação de revelação (*Fade-in* + *Translate*) ao rolar para baixo, utilizando a `IntersectionObserver API` para melhor performance.

## 🛠️ Tecnologias Utilizadas
O site foi construído focado em alta performance, não dependendo de *frameworks* pesados:
- **HTML5:** Semântico e acessível.
- **CSS3 (Vanilla):** Variáveis CSS, Flexbox, CSS Grid, Media Queries e animações *Keyframes*.
- **JavaScript (Vanilla):** Manipulação de DOM para o menu mobile, Modal de agendamento e lógicas de animação/scroll.
- **Fontes:** *Playfair Display* (para títulos clássicos e elegantes) e *Inter* (para textos limpos e legíveis) via Google Fonts.
- **Ícones:** Font Awesome 6.4.0.

## 📂 Estrutura de Arquivos
```text
salao-de-beleza/
│
├── index.html           # Estrutura principal da página (conteúdo, modal, formulários)
├── style.css            # Todas as regras de estilização (variáveis globais, tema escuro e responsividade)
├── script.js            # Lógica interativa (scroll, menu mobile, e envio do agendamento)
├── recortelogo2.png     # Logo oficial do salão em formato PNG transparente
├── README.md            # Este arquivo de documentação
│
└── assets/              # Pasta contendo as imagens geradas para a galeria/serviços
    ├── brows.png
    ├── color_hair.png
    ├── esthetic.png
    ├── hair.png
    ├── hero.png
    ├── makeup.png
    └── nails.png
```

## 🚀 Como Executar o Projeto
Por ser uma aplicação web puramente *Front-end* estática, a execução é extremamente simples. Nenhuma instalação, dependência (npm/yarn) ou servidor local complexo é exigido.

1. Baixe ou clone a pasta `salao-de-beleza` para a sua máquina.
2. Dê um clique duplo sobre o arquivo `index.html`.
3. O site abrirá instantaneamente no seu navegador padrão (Chrome, Firefox, Safari, Edge, etc.).

## 📝 Como funciona o envio para o WhatsApp
A integração acontece através da API pública oficial do WhatsApp (`wa.me`).
No arquivo `script.js`, a função `submitBooking(e)` captura todos os valores preenchidos no modal de agendamento, formata como texto legível incluindo quebras de linha (`%0A`), e abre uma nova aba no navegador diretamente na conversa do salão, economizando tempo e facilitando o atendimento para a equipe.

---
*Projeto desenvolvido sob medida para garantir a melhor presença digital da Cia da Beleza.*
