# 🐱 Adventure Kitty

**Site oficial do jogo Adventure Kitty** – Página de apresentação de um jogo de aventura em plataforma que estou desenvolvendo. Reúne a história do jogo e os requisitos do sistema, com download previsto para uma versão futura.

<div align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5" />
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3" />
  <img src="https://img.shields.io/badge/Responsive-4EC0D7?style=for-the-badge&logo=data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iMjAiIGN5PSIyMCIgcj0iMjAiIGZpbGw9IiM0RUMwRDciLz48L3N2Zz4=" alt="Responsive" />
  <img src="https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white" alt="Vercel" />
</div>

## 🔗 Acessar o site

Hospedado gratuitamente na Vercel:

<div align="center">

**[adventure-kitty.vercel.app](https://adventure-kitty.vercel.app/)**

</div>

## 📸 Capturas de tela

<div align="center">
  <img src="/imagens/captura_de_tela1.webp" alt="Visão do site em desktop: seção inicial" width="100%" />
  <img src="/imagens/captura_de_tela2.webp" alt="Visão do site em desktop: seção de história" width="100%" />
  <img src="/imagens/captura_de_tela3.webp" alt="Visão do site em desktop: requisitos do sistema" width="100%" />
</div>

## ✨ Funcionalidades

- **Design responsivo** – adaptado para desktop, tablet e celulares
- **Navegação por âncoras** – rolagem suave entre as seções, com compensação do menu fixo
- **Animações discretas** – transições de hover na navegação e nos cartões de requisitos
- **UI moderna** – tema escuro com paleta própria e tipografia dedicada

## 🛠️ Tecnologias

- HTML5
- CSS3 (variáveis customizadas, Flexbox, `clamp()`)

## 📁 Estrutura do projeto

```
AdventureKitty/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── vercel.json
└── imagens/
    ├── captura_de_tela1.webp ... captura_de_tela3.webp
    └── favicon.ico
```

## ▶️ Como executar localmente

O site é estático e não depende de build. Basta abrir o `index.html` no navegador ou servir a pasta raiz do projeto (recomendado, pois os caminhos são absolutos):

```bash
# na raiz do projeto
python -m http.server 8080
# depois acesse http://localhost:8080
```

## ℹ️ Estado do projeto

- O jogo Adventure Kitty está **em desenvolvimento**; enquanto isso, o botão da seção inicial permanece desabilitado.
- Dados de requisitos e de história refletem o planejamento atual do jogo e podem mudar.
