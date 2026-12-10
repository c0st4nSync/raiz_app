# DESIGN.md — Raiz (diário de nutrição)

Fonte: `index.html` (bloco `<style>` e estrutura das telas).

## Conceito
Diário de cozinha em papel quente. Tom calmo e acolhedor, com faixas onduladas de terra e oliva. Imagem-chave: o anel do dia (kcal consumidas/meta).

## Cores (tokens em `:root`; `data-theme` força claro/escuro)
| Token | Claro | Escuro | Uso |
|---|---|---|---|
| `--bg` | #F6EEE1 | #1E140D | fundo da página |
| `--card` | #FFFAF2 | #2A1D13 | cards e barra de navegação |
| `--ink` | #442D1C | #F1E3CC | texto |
| `--mut` | #84592B | #C9AE88 | texto secundário, rótulos |
| `--terra` | #743014 | #C8673F | cabeçalho, botão primário, aba ativa |
| `--olive` / `--oliveF` | #7F7650 / #9D9167 | #B3A87C / #5E5638 | botão alt, faixa `.band`, foco |
| `--sand` | #E8D1A7 | #4A3725 | trilhos de barra, miniaturas |
| `--line` | #E3D3BA | #3D2C1E | bordas e divisórias |
| `--onF` | #FFF7EA | — | texto sobre terra e oliva |

## Tipografia
- Títulos (`h1`, `h2`, `h3`, `.big`, `.stat b`, `.meal .k`): **Cormorant Garamond**, serif, 600. Ênfase com `em` em itálico 500.
- Texto e controles: **Jost**, sans, 16px / 1.55. Rótulos `label` a 14px em `--mut`.
- Escala: h2 `clamp(30px,6vw,40px)`, h3 24px, números de destaque `clamp(28px,7vw,36px)`.
- Números tabulares (`.num`) para valores que mudam.

## Forma e espaçamento
- Raios: cards 22px; stats e fotos 18–22px; botões e chips em pílula (999px); campos 14px; miniaturas 16–18px.
- Bordas de 1px em `--line`. Divisórias de item tracejadas (`dashed`).
- Largura máxima de conteúdo: 760px, com padding lateral `max(4vw,16px)`.
- Cards: `padding:18px; margin:14px 0`.

## Estrutura da tela (HTML)
- `header` terra com `.wrap` (logo SVG, `h1` + `small`, `.datenav` com botões ‹ ›). Termina em `svg.wave` (faixa ondulada que vai de borda a borda, cor `--bg`).
- `main` contém `section.view` (`#v-hoje`, etc.). Só a `.on` aparece.
- Dentro de cada seção: `div.wrap` > `.card` (blocos), `.hero` (grid 2 colunas, 1 coluna abaixo de 600px) e `.row` (grid auto-fit, mín. 120px).
- Navegação inferior: `nav.tabs` fixa, botões de 60px de altura, aba ativa com `aria-current=true` em `--terra`.
- Listas: `.meal` (miniatura 64px + texto + kcal à direita) e `.item` (grid de campos).
- Resumo: `.stats` (grid auto-fit, mín. 150px) com `.stat` (valor grande + `span` + `p`).
- Seleção: `.seg` (botões em pílula; ativo com `aria-pressed=true` em terra) e `.chips` (rolagem horizontal).
- Faixa: `.band` em `--oliveF`, com onda no topo (`.wave.top`).
- Exportação: `#pp` fora da tela, `.pg` (794×1123) com cabeçalho terra arredondado.

## Componentes
- **Botões**: `.btn` terra (padrão), `.alt` oliva, `.ghost` com borda. Altura mínima 46px; `.sm` 38px.
- **Campos**: fundo `--bg`, borda `--line`, mínimo 44px, foco com contorno de 3px em `--oliveF`.
- **Barras**: `.bar` de 10px com `--sand` de fundo.
- **Mensagem**: `.msg` flutuante, pílula em `--ink`.
- **Estados vazios**: `.empty` centralizado, ícone 90px em `--oliveF`.
- **Ícones**: SVG em `<symbol>` com traço de 2.2–2.4, `currentColor`, cantos arredondados.

## Movimento e acessibilidade
- Única animação: anel `.ring circle.p` (0,8s) e spinner `.busy`. Ambos respeitam `prefers-reduced-motion`.
- Foco visível em todos os controles.

## Regras
1. Use só os tokens acima; não crie cores novas fora da paleta.
2. Títulos sempre em Cormorant; o resto em Jost.
3. Cards e pílulas são o padrão. Evite bordas retas e sombras pesadas.
4. Novas telas seguem o padrão `section.view` > `.wrap` > `.card`.
