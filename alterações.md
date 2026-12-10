# Alterações no Raiz (09/12/2026)

Tudo no `index.html`, sem dependências novas. Paleta, fontes e identidade visual foram mantidas.

## Armazenamento: localStorage → IndexedDB

- Banco `raiz`, armazém `rows`, um registro por chave. Fotos em base64 deixam de esbarrar na cota do `localStorage`.
- Na primeira carga, o conteúdo de `raiz-v1` é importado e só é apagado depois de gravado.
- Se o IndexedDB não abrir (ou demorar mais de 4 s), o app usa o `localStorage` como reserva.
- A tela fica bloqueada até os dados carregarem.
- Se uma gravação local falhar, aparece o aviso "Não consegui salvar neste aparelho".
- A sincronização com a conta Claude funciona como antes.

## Botão de tema no cabeçalho

- Alterna entre claro e escuro pelo atributo `data-theme`.
- A preferência é salva nos ajustes (sincroniza com a conta) e em `raiz-theme`.
- O modo "Automático" continua disponível na aba Corpo.

## Correções

- `go(v)`: a checagem duplicada de `"rel"` virou uma só.
- Restaurar backup, quando as medidas do arquivo são diferentes das atuais:
  - mais recentes: substituem as atuais;
  - mais antigas ou sem data: as atuais são mantidas e aparece o botão "Substituir minhas medidas pelas do backup".
- As medidas passam a guardar a data (`updated`) ao serem salvas. Dados e backups anteriores não têm essa data.
- O texto da tela de backup explica essa regra.

## Testes

Testado no navegador, em servidor local:

- importação do `raiz-v1` com uma foto grande;
- alternância e gravação do tema;
- casos de restauração do backup;
- sincronização com uma conta Claude simulada.

**Não testado:** dentro do claude.ai, no iPhone e o caminho em que o IndexedDB falha.

## Antes de publicar

Baixe um backup. Como o `raiz-v1` é apagado após a importação, voltar à versão antiga mostraria o diário vazio para quem não usa a conta Claude.

## Unidades, Meus alimentos, repetir refeição, lanches e médias

- “un” calcula pelo peso médio (ovo e pão francês 50 g, banana 70 g, maçã 130 g, fatia de muçarela 20 g, de minas 30 g) ou pelo peso informado em Meus alimentos.
- Registrar: seção “Meus alimentos” (entra no autocomplete e inclui os produtos de código de barras) e “Repetir de ontem”.
- Plano: opção “Incluir lanches no cardápio”.
- Relatório: card com a média diária (comida: dias com refeição; água: dias com registro).

## Mesclar, auto-save e nuvem

- Relatório: "Mesclar backup" junta registro por registro (água: maior ml; refeição e diário: o mais completo; peso: preenche vazios; medidas: pergunta; demais: só os novos).
- "Vincular arquivo no PC": regrava raiz-backup.json 3 s após cada mudança (só em navegadores com showSaveFilePicker).
- Card "Sincronizar nuvem (GitHub)": mescla com um Gist secreto ao abrir o app ou ao tocar em Sincronizar.
- Exclusões se propagam pela mesclagem e pelo Gist. "Restaurar backup" traz o item apagado de volta.
- Limite: reduzir (água, itens de uma refeição) não se propaga; a próxima mesclagem traz o maior de volta.

Testado em servidor local com a API do GitHub e o seletor de arquivo simulados.
