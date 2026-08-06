# Jordane Tavares — Locks & Tranças

Site institucional de uma página (*landing page*) para o Jordane Tavares, cabeleireiro especializado em locks, tranças e twists, com atendimento em Ponta d'Água, Praia (Cabo Verde). O objetivo do site é apresentar os trabalhos, gerar confiança e converter visitantes em pedidos de marcação via WhatsApp.

Instagram: [@jt_rondo_988](https://www.instagram.com/jt_rondo_988/)

## Estrutura do projeto

```
.
├── index.html      → estrutura e conteúdo da página (HTML)
├── style.css       → toda a estilização visual (CSS)
├── script.js       → toda a interatividade (JavaScript)
├── logo-icone.svg / .png                    → logótipo, versão em selo redondo (com fundo)
├── logo-icone-transparente.svg / .png       → logótipo, versão em selo redondo (sem fundo)
├── logo-horizontal-fundo-escuro.svg / .png  → logótipo horizontal, para usar em fundos escuros
├── logo-horizontal-fundo-claro.svg / .png   → logótipo horizontal, para usar em fundos claros
└── README.md       → este ficheiro
```

O projeto é **estático** (não tem backend próprio) — basta abrir `index.html` num navegador, ou publicar os três ficheiros principais em qualquer serviço de alojamento estático (GitHub Pages, Netlify, Vercel, cPanel, etc.).

## Tecnologia usada

| Camada | Tecnologia | Porquê |
|---|---|---|
| Estrutura | HTML5 semântico | Sem frameworks — leve, rápido, fácil de editar |
| Estilo | CSS puro (com variáveis CSS) | Sem Tailwind/Bootstrap; paleta e escala tipográfica centralizadas em `:root` no topo do `style.css` |
| Interatividade | JavaScript puro (Vanilla JS) | Sem React/Vue nem dependências externas — tudo roda direto no navegador |
| Tipografia | Google Fonts — `Fraunces` (títulos) + `Manrope` (texto) + `Space Mono` (rótulos) | Carregadas via `<link>` no `<head>`, não precisam de instalação |
| Vídeos | Tags `<video>` nativas do HTML5 | Os vídeos dos trabalhos são hospedados no Cloudinary e tocam direto na página |
| Mapa | `iframe` do Google Maps (`google.com/maps/embed`) | Sem necessidade de chave de API |
| Envio de pedidos | Link `wa.me` (WhatsApp) | O formulário não usa backend: monta a mensagem e abre o WhatsApp já preenchido |
| SEO | Meta tags, Open Graph, Twitter Card, JSON-LD (`schema.org/HairSalon`) | Ajuda o Google a indexar como negócio local e melhora a pré-visualização ao partilhar o link |

Não há build step, `node_modules` nem processo de compilação — é "abrir e funcionar".

## Secções da página (`index.html`)

1. **Menu (`.nav`)** — fixo no topo, com logótipo, links de navegação e botão de "Fazer Pedido" sempre visível.
2. **Faixa de imagens (`.marquee-band`)** — duas fileiras de fotos em movimento contínuo, logo abaixo do menu.
3. **Hero (`#topo`)** — frase de impacto, chamadas para ação e prévia da roleta de vídeos.
4. **Roleta de vídeos (`#roleta`)** — carrossel horizontal com os vídeos reais dos trabalhos, com setas e avanço automático.
5. **Serviços (`#servicos`)** — cartões com foto de fundo para cada tipo de penteado (Locks, Barrel Twist, Twist, Manutenção de Locks, Pintar Cabelo, Cortar Cabelo).
6. **Banner de Instagram** — convite direto para seguir @jt_rondo_988.
7. **Formulário de pedido (`#pedido`)** — nome, idade, sexo, penteado, Instagram, telefone, data e hora; ao submeter, gera e abre a mensagem no WhatsApp.
8. **Localização (`#localizacao`)** — morada e mapa incorporado do Google Maps.
9. **Rodapé** — links rápidos e Instagram.

## Configuração antes de publicar

No topo do `script.js`, existe um bloco `CONFIG` e um bloco `IMAGES` / `VIDEOS` com tudo o que precisa de ser ajustado:

```js
const CONFIG = {
  whatsappNumber: "2389999999", // trocar pelo número real de WhatsApp
  lat: null,                    // trocar pela latitude real do local
  lng: null                     // trocar pela longitude real do local
};
```

- **`whatsappNumber`** — número que recebe os pedidos vindos do formulário (formato: código do país + número, sem `+` nem espaços).
- **`lat` / `lng`** — quando preenchidos, o mapa passa a apontar exatamente para o local, em vez de usar a busca por texto "Ponta d'Água, Praia".
- **`IMAGES`** e **`VIDEOS`** — arrays com os links das fotos e vídeos usados na faixa de imagens, no hero, nos cartões de serviço e na roleta. Basta substituir os links para trocar o conteúdo.

No `index.html`, dentro do `<head>`, também vale atualizar:
- `og:url`, `twitter` e `canonical` — atualmente com um domínio de exemplo (`jordanetavares.cv`); trocar assim que o site tiver domínio próprio.
- `telephone` dentro do bloco `application/ld+json` — trocar pelo número real (o mesmo do `whatsappNumber`).

## Como publicar

Qualquer opção abaixo funciona, já que o projeto é 100% estático:

- **GitHub Pages** — subir os ficheiros para um repositório e ativar o Pages nas definições.
- **Netlify / Vercel** — arrastar a pasta do projeto para o painel, ou ligar o repositório.
- **Hospedagem tradicional (cPanel, etc.)** — enviar os ficheiros por FTP para a pasta pública (`public_html`).

Não é preciso configurar nenhuma base de dados nem servidor — só garantir que `index.html`, `style.css` e `script.js` ficam na mesma pasta.
