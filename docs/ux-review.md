# Revisão de UI/UX do site da Fidu

Feita com a skill ui-ux-pro-max, em 1440, 1024, 768 e 390 px, no Chrome sem janela, antes de qualquer mudança. Prints de antes em `docs/prints/antes/`.

Quem avalia chega sem contexto, tem 3 a 5 minutos e decide no primeiro minuto.

Prioridades: **P0** quebra ou confunde, **P1** incomoda, **P2** refinamento.

## O que já está bom

- Sem erro no console e sem rolagem horizontal em nenhuma rota ou largura.
- A checagem automática de contraste de texto não apontou falha em fundos de cor sólida (ela não mede texto sobre imagem ou gradiente).
- CLS entre 0 e 0,06.
- Matérias dobráveis, fontes dobradas, contador de ano e celular fixo funcionam.

## P0

| # | Rota e tela | O que acontece | Por que atrapalha | Correção proposta |
|---|---|---|---|---|
| 1 | `/` e `/historia`, todas | A noite de 4 de março fica presa por 3,8 telas de rolagem com 5 estados. O primeiro quadro fica parado por 1,25 tela. | Parece que o site travou, bem no começo. | Pin mais curto, 7 mudanças (uma a cada terço de tela), barra de progresso contínua. |
| 2 | `/` e `/historia`, celular | Júlia ocupa a metade de baixo. Em telas baixas o brilho do cartão âmbar invade o título e a cabeça dela fica atrás do cartão. | Texto espremido e composição apertada. | Coluna em fluxo: texto, cartões e a Júlia no espaço que sobrar. Nada se sobrepõe, em qualquer idioma. |
| 3 | `/` e `/historia`, 1440 | No fecho "2035 · hoje", "16,5 mi", "R$ 3,2 bi" e "R$ 9,8 bi" quebram em duas linhas. | A prova de que a empresa deu certo parece quebrada. | Colunas mais largas, número sem quebra, tamanho ajustado. |
| 4 | `/historia` | O botão "Conhecer a Fidu" no fim da história leva para `/`, não para `/produto`. | O caminho natural do avaliador volta ao começo. | Apontar para `/produto`. |
| 5 | `/`, todas | Os quatro produtos e os números de 2035 só aparecem depois de toda a história (tela 23 de 25 em 1440). | Em 60 segundos não se vê que a empresa deu certo. | **Estrutural: não aplicado.** Ver "Para você decidir". |

## P1

| # | Rota e tela | O que acontece | Por que atrapalha | Correção proposta |
|---|---|---|---|---|
| 6 | `/`, desktop | Na tese, o parágrafo é pequeno e fica solto num vazio grande. | Desequilíbrio, o texto que explica o produto some. | Duas colunas equilibradas, parágrafo em tamanho de destaque. |
| 7 | `/` | Corte seco do papel para o azul-noite. | Parece que são duas páginas coladas. | A noite sobe como uma folha de cantos arredondados sobre o papel. |
| 8 | Site todo | Textos pequenos para a área (noite, tese, corpo). Rótulos mono de 11 a 12,8 px. Tamanhos sem escala comum. | Cansa e passa ar de rascunho. | Escala única com `clamp()` em `global.css`, mono com piso de 13 px. |
| 9 | `/historia`, 390 e 768 | O contador de ano cobre texto no canto inferior direito. | Atrapalha a leitura. | Em telas sem o celular fixo, o contador vira uma aba presa sob o cabeçalho. |
| 10 | `/` e `/historia` | Revelações começam tarde (`top 90%`) e em 2029 duram 2 s. | Conteúdo parece atrasado. | Começar antes e durar no máximo 0,9 s. |
| 11 | Site todo | O foco âmbar quase some sobre papel. | Quem navega por teclado se perde. | Anel duplo, escuro e âmbar, visível em qualquer fundo. |
| 12 | 390 | Alvos de toque abaixo de 44 px: faixa do topo (32), "index" (36), fontes (19 a 32), rodapé (20), itens do menu (40). | Toque errado no celular. | Altura mínima de 44 px. |
| 13 | `/`, 768 | O hero usa a composição de desktop em retrato e corta o carrinho. | Cena parece defeituosa. | Usar a composição vertical também em tablet em pé. |
| 14 | `/produto`, 390 | O celular da demo aparece antes do título. | Não se entende o que se está vendo. | Título, depois o celular, depois os passos. |
| 15 | `/produto`, desktop | Ao trocar de passo, a coluna da esquerda se recentra e pula. | Layout instável enquanto a demo toca sozinha. | Alinhar pelo topo. |
| 16 | `/relatorio-2035` | No bloco azul, o título fica centralizado, diferente dos outros, e o parágrafo chega a 121 caracteres por linha. | Leitura longa desconfortável. | Mesmo alinhamento e largura dos outros blocos. |
| 17 | `/relatorio-2035` e `/imprensa`, 768 a 1440 | Linhas de 82 a 101 caracteres. | Acima da faixa confortável de 60 a 75. | Limitar a largura do texto corrido. |
| 18 | `/relatorio-2035`, 390 | Os valores do gráfico mensal ficam com 9,9 px. | Ilegível. | No celular, barras horizontais, uma por mês. |

## P2

| # | Onde | O que | Correção | Feito? |
|---|---|---|---|---|
| 19 | Home | `sizes` das camadas pede imagens maiores que o necessário no desktop. | `sizes` por camada. | Sim |
| 20 | Site todo | Só a fonte de título tem preload. | Preload também da Instrument Serif. | Sim |
| 21 | Home | O resto da home só baixa no primeiro gesto. | Baixar em segundo plano quando o navegador estiver ocioso. | Sim |
| 22 | Rodapé | Só tem "Na imprensa". | Repetir os links principais. | Não: decisão sua |
| 23 | Cabeçalho | Em Pesquisa e Imprensa nada indica a página atual. | Marcar o botão "index". | Sim |
| 24 | `/imprensa`, 390 | A foto é servida em 1200 px para 350 px de tela. | Versão menor da imagem. | Não: ganho pequeno (52 KB) |

## Textos que atrapalham ou se contradizem (não reescritos)

- `demo.json` e `numbers.ts` dizem "Esse anúncio foi gerado às 2h07, depois de 41 vídeos"; a cena da noite diz "foi feito pra você". Duas versões da mesma frase.
- O `takeaway` de 2029 diz "só alertar, sempre com prova", mas o box da matéria tem o nível "atenção (padrão suspeito, sem prova)".
- A matéria em `/imprensa` fala em 38 bancos e 10,5 milhões no Brasil (valores ajustados por outra edição durante a revisão); a pesquisa e o fecho falam em 41 e 16,5 milhões. Pode ser a data (janeiro x dezembro), mas o leitor não sabe.
- O rótulo "Comece pela nossa história" aparece duas vezes no primeiro quadro da home e continua visível dentro da própria história.

## Para você decidir (não aplicado)

1. **Subir a prova na home.** Colocar uma linha de 3 ou 4 números de 2035 e os quatro produtos logo depois da tese, antes da história. Recomendo: é o que mais ajuda quem tem 60 segundos.
2. **Tirar a história inteira da home.** Deixar na home a noite e um convite para `/historia`. A home cairia de cerca de 25 telas para cerca de 7. Recomendo junto com o item 1.
3. **Faixa do topo.** Hoje repete o botão do hero. Recomendo manter só "Você está em 2035" nela depois que a pessoa já estiver na história, ou escondê-la enquanto o botão do hero estiver visível. O spec pede a faixa em todas as páginas.
4. **Rodapé com navegação.** Repetir História, Produto e Pesquisa.

## O que foi corrigido

| # | Correção aplicada |
|---|---|
| 1 | Pin da noite de 3,8 para 2,24 telas, 7 mudanças e barra de progresso contínua. |
| 2 | No celular e em tablet em pé, coluna em fluxo: texto e cartões em cima, a Júlia no espaço que sobra. Testado em 390x844, 390x667, 360x640 e 768x1024. |
| 3 | Números do fecho não quebram. |
| 4 | O botão do fim da história leva a `/produto`. |
| 6, 7 | Tese em duas colunas equilibradas; a noite sobe como uma folha de cantos arredondados. |
| 8 | Escala tipográfica em `global.css` (`--fs-*`), rótulos com piso de 13 px. O celular decorativo ficou de fora. |
| 9 | Em até 900 px o contador de ano vira uma aba sob o cabeçalho. |
| 10 | Revelações começam antes e duram de 0,6 a 0,9 s. |
| 11 | Foco com anel duplo. |
| 12 | Alvos de 44 px no toque. O link "NSC Total" dentro de um parágrafo ficou com 35 px (exceção de link em texto corrido). |
| 13 | Tablet em pé usa a composição vertical do hero. |
| 14, 15 | `/produto`: título antes do celular e colunas alinhadas pelo topo. |
| 16, 17, 18 | Relatório e imprensa com linhas mais curtas, bloco azul alinhado e gráfico mensal em barras no celular. Alguns parágrafos ainda chegam a 81 ou 84 caracteres. |
| 19, 20, 21, 23 | `sizes` por camada, preload das fontes, download antecipado do resto da home, "index" marcado. |

Encontrados durante as correções e também resolvidos:

- Posições do scroll podiam ficar defasadas depois de mudanças de altura: agora são recalculadas por um `ResizeObserver` em `Story.tsx`.
- Com movimento reduzido, a noite criava 29 px de rolagem lateral em 1440 px.
- Na saída de 2029 e de 2032, o ano seguinte aparecia escuro sobre fundo escuro: cada estação agora tem fundo próprio.

Prints de depois em `docs/prints/depois/`.


## Vídeo e menu

Prints em `docs/prints/video/` (home e `/historia`, 1440 e 390, parado, tocando e terminado) e `docs/prints/menu/` (antes e depois, 1440x900, 390x844, 390x667 e 360x640).

### Vídeo de contexto

O componente `IntroVideo` entra antes da noite, na home (logo depois da tese) e no topo da `/historia`. Textos novos em `introVideo`, em `src/content/numbers.ts`.

- Nada toca sozinho e nada começa mudo. O quadro inteiro é o botão de play (disco âmbar de 72 a 104 px, duração 0:58). Depois do primeiro play aparecem os controles do navegador.
- Pausa quando menos de 25% do quadro está visível e não retoma sozinho ao voltar.
- Ao terminar aparece "Ver a história ↓" (com foco) e "Rever". "Prefiro ler ↓" e "Ver a história ↓" rolam até o começo da noite (`#comeco-da-historia`) e levam o foco para ela.
- A home não baixa o vídeo nem o poster ao carregar: o trecho abaixo do hero só monta no primeiro gesto. Os metadados só são pedidos quando a seção chega a 900 px da tela.
- O `<track>` de legenda só entra se `/video/fidu-context.en.vtt` existir e for um WebVTT. Hoje o arquivo não está em `public/video/`, então não há legenda e não há erro no console.
- Depois do poster carregar, `ScrollTrigger.refresh()` recalcula as posições.
- Na home, a seção do vídeo é a "folha" que sobe sobre o papel da tese (antes era a noite). A noite emenda no vídeo por um degradê.

Testado (Chrome sem janela, 1440 e 390, home e `/historia`):

| Teste | Resultado |
|---|---|
| Carregar a home | Nenhuma requisição do vídeo ou do poster |
| Antes do play | Pausado, no 0:00, sem controles |
| Clique no play, Enter | Toca com som; Espaço pausa |
| Sair da tela tocando | Pausa; ao voltar, continua pausado |
| Fim do vídeo | Aparece "Ver a história", com foco |
| "Ver a história" e "Prefiro ler" | A noite fica no topo da tela |
| Depois de assistir e rolar | Os 5 estados da noite aparecem e o contador mostra 2027, 2030 e 2033 nos anos certos |
| Console | Sem erros |

Atualização do vídeo (6 dez): o arquivo `public/video/fidu-context.mp4` passou a ser a versão "definitiva" (6,3 MB, 57,7 s, 1920x1080, H.264 e AAC, `faststart`). A duração é a mesma, então o "0:58" continua certo. O poster não foi trocado: ele ainda mostra a abertura ("This ad was made for one person."), só que a nova versão tem a linha "It existed for three seconds." entrando um pouco depois.

Corrigido ao retestar com o vídeo novo: com o teclado, o foco ia para o vídeo logo depois do Enter no botão de play, e o `keyup` do Enter chegava ao vídeo e o pausava. O foco agora passa ao vídeo 400 ms depois. Testado Enter e Espaço no play, e Espaço para pausar e retomar.

### Menu

Problemas encontrados no menu anterior e o que mudou:

| # | Prio. | Problema | Correção |
|---|---|---|---|
| M1 | P1 | O menu cobria o cabeçalho inteiro (faixa, logo, links) e o "fechar" ficava fora do lugar do ícone. | O cabeçalho continua no lugar. O menu abre por baixo e o mesmo botão vira um X, no mesmo ponto. |
| M2 | P1 | O botão não tinha `aria-expanded`. | `aria-expanded`, `aria-controls` e o rótulo troca entre "Abrir menu" e "Fechar menu". |
| M3 | P1 | O foco abria em "fechar" e, ao fechar com Esc, ia para o link de pular. | Abre no primeiro link e volta ao ícone ao fechar. Tab e Shift+Tab não saem do cabeçalho enquanto aberto. |
| M4 | P1 | A página por baixo continuava com a roda do mouse e o toque. | `html` sem rolagem com o menu aberto; o resto da página fica `inert`. |
| M5 | P1 | Ícone fino (24x16, barras de 2 px). | 26x18 com barras de 2,5 px, centrado com os links e com a borda direita alinhada à margem da página. |
| M6 | P2 | Lista sem hierarquia. | Linhas com fio, número em mono, página atual em âmbar e a linha do lugar no rodapé do menu. |

Testado em 1440x900, 390x844, 390x667 e 360x640: logo, História, Produto e ícone cabem em 360 px com alvos de 44 px; a lista termina antes do fim da tela em todos; Esc, clique fora e clique em link fecham; a animação dura de 220 a 260 ms; o ícone fica âmbar em Pesquisa 2035 e Imprensa.

### Para você decidir

1. **Legenda.** A narração é em inglês e o site em português. O arquivo `video/out/fidu-context.en.vtt` existe. Para ativar, copie para `public/video/fidu-context.en.vtt`. Recomendo, mas você pediu para não legendar por ora.
2. **Capa e conteúdo em inglês.** O texto grande do poster ("This ad was made for one person.") aparece abaixo de um título em português. Pode confundir quem não fala inglês. Recomendo manter, porque o vídeo é o contexto.
3. **Vídeo antes da noite na home.** Ele adiciona cerca de 1 tela e meia antes da história. Se a home for encurtada (ver os itens estruturais acima), este bloco é bom candidato a subir.
4. **Fontes dos dados do vídeo.** O link do The Decoder não traz os US$ 45, e o 63% da Omnisend não pôde ser confirmado.


Atualização do vídeo (6 dez, manhã): `public/video/fidu-context.mp4` trocado pela versão com o cartão final novo (6,3 MB, 57,7 s, `faststart`). Testado de novo o play, o fim e os botões, em 1440 e 390 px.
