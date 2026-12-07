# Raiz · diário de nutrição

App web de dieta feito para o celular, com visual terroso (terracota, oliva, areia) e ícones desenhados à mão. Funciona no claude.ai e também como site próprio (GitHub Pages), instalável no iPhone e funcionando offline.

## Recursos

**Hoje**
- Anel de calorias do dia contra a meta e barras de proteína, carboidrato e gordura que enchem ao longo do dia
- Água: copos clicáveis, meta diária, aviso de "último copo há X h" e guia de lembretes pelo app Atalhos
- Favoritas: um toque registra a refeição que você come sempre
- Jejum intermitente: cronômetro com meta (12 a 24 h), horário de término e histórico
- Como foi o dia: humor, sono e treino

**Registrar**
- Foto do prato e lista de ingredientes em g, ml ou unidades; cerca de 50 alimentos comuns (base TACO) se preenchem sozinhos
- Código de barras: foto do código (lido no aparelho com ZXing) ou digitação; busca nos seus produtos salvos e no Open Food Facts; se não achar, o Claude lê a foto da tabela nutricional
- "Estimar com Claude" a partir da foto ou da lista

**Corpo**
- Metabolismo basal (Mifflin-St Jeor), gasto diário, meta calórica, IMC, cintura/quadril, cintura/altura
- Evolução em gráfico (peso, IMC, cintura/quadril, cintura) e médias por semana
- Fotos de progresso com comparação lado a lado
- Metas de macros e de água editáveis, tamanho do copo, modo claro, escuro ou automático

**Plano**
- Lê a dieta do nutricionista (PDF com texto, DOCX, TXT ou texto colado) e cria um cardápio de café da manhã, almoço e jantar; exporta PDF com o visual do app
- Modelo de dieta para preencher (pasta `modelo/`)
- Vários planos guardados e lista de compras que junta todos, com itens para marcar e soma de quantidades pelo Claude

**Relatório**
- Resumo por período, PDF do diário, padrões cruzando humor, sono e treino com o que você comeu
- Backup (.json) e restauração; guia de atalho do iPhone para salvar o backup no iCloud Drive

## Estrutura

```
index.html              o app inteiro (HTML, CSS e JavaScript)
manifest.webmanifest    dados para instalar como app (PWA)
sw.js                   service worker: guarda os arquivos para funcionar offline
logo.svg, apple-touch-icon.png, icon-192.png, icon-512.png   ícones
lib/                    bibliotecas (cópias locais)
  jspdf.umd.min.js        jsPDF 2.5.1 (MIT)
  html2canvas.min.js      html2canvas 1.4.1 (MIT)
  pdf.min.js, pdf.worker.min.js   pdf.js 3.11.174 (Apache-2.0)
  mammoth.browser.min.js  mammoth 1.6.0 (BSD-2)
  zxing.min.js            @zxing/library 0.21.3 (Apache-2.0): leitura de código de barras
modelo/                 modelo de dieta (.txt e .docx; o .docx também vai embutido em modelo-docx.js)
assets/                 logo em PNG 512 e 1024, ICO e SVG
```

## Como publicar no GitHub Pages e instalar no iPhone

1. Crie um repositório e suba o conteúdo desta pasta (o index.html precisa ficar na raiz).
2. Em Settings › Pages, escolha "Deploy from a branch", branch `main`, pasta `/ (root)`.
3. Abra `https://SEU-USUARIO.github.io/NOME-DO-REPO/` no Safari do iPhone.
4. Toque em Compartilhar › "Adicionar à Tela de Início". O Raiz abre em tela cheia, com o ícone dele, e funciona sem internet depois da primeira visita.

No computador: rode `python3 -m http.server` dentro da pasta e abra `http://localhost:8000`.

## O que muda fora do claude.ai

| Recurso | No claude.ai | GitHub Pages ou local |
|---|---|---|
| Guardar dados | Na sua conta, sincroniza entre aparelhos | Só no navegador; use o backup |
| Fotos | Miniatura + foto grande na conta | Miniatura + versão média no navegador |
| Código de barras: leitura da foto | Sim | Sim |
| Código de barras: Open Food Facts | Não (o claude.ai bloqueia sites externos) | Sim |
| Recursos com Claude (estimar, ler tabela, criar plano, somar lista) | Sim | Não aparecem |
| Instalar como app e usar offline | Não | Sim |
| PDFs, backup, calculadoras, gráficos, jejum, leitura de PDF/DOCX | Sim | Sim |

Para ter os recursos com IA fora do claude.ai, seria preciso um pequeno servidor que chame a API da Anthropic com uma chave sua. Nunca coloque a chave no index.html.

## Dados e privacidade

No claude.ai os dados ficam numa área privada da sua conta. Fora dele, ficam só no navegador do aparelho. Valores nutricionais são estimativas e não substituem o acompanhamento de um nutricionista.
