# MyGuitar Score 1

Formato aberto de execução para um violão de seis cordas. Extensão recomendada: `.myguitar.json`; codificação UTF-8, JSON estrito, sem comentários. Importe pelo botão **Importar música**. O arquivo permanece neste navegador: não é enviado a um serviço de IA. Outra IA pode gerar o arquivo fora do aplicativo.

## Por que este formato

Foram comparados [alphaTex/alphaTab](https://www.alphatab.net/docs/alphatex/introduction/) e [MusicXML 4.0](https://www.w3.org/2021/06/musicxml40/tutorial/tablature/). alphaTex é uma linguagem compacta de partituras, com casas, cordas e técnicas; MusicXML representa notação, vozes, ritmo e indicações técnicas, incluindo corda/casa. Ambos seriam bons formatos de intercâmbio com editores de partituras.

Aqui o objetivo é controlar o motor já existente, sem instalar um segundo sintetizador, sem deduzir a digitação a partir de alturas e sem prometer a execução de técnicas que o adaptador ainda não representa. Um JSON pequeno, validável, com ataques e finais explícitos serve melhor a esse contrato. O custo dessa escolha é interoperabilidade menor: esta versão **não importa alphaTex, MusicXML, Guitar Pro, MIDI, MP3 ou tablatura em texto**. Uma conversão externa precisa expandir repetições e escrever posições e durações reais. Não renomeie um desses arquivos para `.json`.

O parser executável é `src/app/player/score.js`. O esquema JSON publicado acompanha a documentação, mas a validação musical adicional do aplicativo é normativa: referências, sobreposições e limites relativos não são todos exprimíveis pelo esquema.

## Exemplo mínimo completo

```json
{
  "format": "myguitar-score",
  "version": 1,
  "title": "Duas notas e uma pausa",
  "ticksPerQuarter": 480,
  "duration": 1920,
  "tuning": [40, 45, 50, 55, 59, 64],
  "capo": 0,
  "meter": [4, 4],
  "tempos": [{"tick": 0, "bpm": 80}],
  "events": [
    {"type":"note", "tick":0, "duration":480, "string":6, "fret":0},
    {"type":"rest", "tick":480, "duration":480},
    {"type":"note", "tick":960, "duration":960, "string":1, "fret":3}
  ]
}
```

## Unidades e coordenadas

- O tempo musical é sempre um **tick inteiro**; posição inicial zero. `ticksPerQuarter` é a resolução de uma semínima. Recomendação: 480; aceito: 24–9600.
- Com 480 ticks/semínima: semínima 480, colcheia 240, semicolcheia 120, tercina de colcheias 160, semínima pontuada 720. Para outras divisões, escolha uma resolução divisível pelo denominador desejado.
- BPM é sempre semínimas por minuto, inclusive em 3/4 e 6/8. Em 6/8, por exemplo, o clique ocorre a cada colcheia, com acento a cada seis cliques. Não há agrupamento composto 3+3 configurável nesta versão.
- `string: 1` é a corda mais aguda; `string: 6`, a mais grave. `fret: 0` é corda solta. Casas são relativas ao capotraste.
- **Arrays de afinação e casas de acordes seguem a ordem inversa: 6ª → 1ª**, como o motor. `null` em um acorde significa não tocar a corda. Não use `-1`, `"x"` ou zero para indicar corda abafada.
- Altura efetiva = `tuning[6 - string] + capo + fret`, em MIDI. MIDI 60 = C4. Não há campo de altura redundante: a nota resulta exatamente da posição e da afinação.
- `duration` de nota determina o início do abafamento; existe uma cauda curta de aproximadamente 4 ms do motor, além do efeito de reverberação configurado. Não confunda duração musical com duração natural do sample.
- Todos os intervalos são `[início, fim)`. Um evento em 480 pode começar exatamente quando outro termina em 480.

## Cabeçalho

| Campo | Obrigatório | Significado |
|---|---|---|
| `format` | sim | Literal `"myguitar-score"` |
| `version` | sim | Inteiro `1`; versões desconhecidas são recusadas |
| `title` | sim | Texto não vazio, até 160 caracteres |
| `artist` | não | Autor/intérprete, até 160 caracteres |
| `ticksPerQuarter` | sim | Inteiro 24–9600 |
| `duration` | sim | Duração total em ticks; também inclui silêncio final |
| `tuning` | sim | Seis MIDI inteiros 28–88, da 6ª à 1ª |
| `capo` | não | Inteiro 0–12; padrão 0 |
| `meter` | sim | `[numerador, denominador]`; numerador 1–16, denominador 2, 4, 8 ou 16 |
| `tempos` | sim | Lista de mudanças de andamento, começando no tick 0 |
| `chords` | não | Dicionário de formas, em lista; padrão vazio |
| `sections` | não | Lista ordenada de trechos, sem sobreposição |
| `events` | sim | Eventos de execução; ordem no arquivo é livre |

Campos desconhecidos são rejeitados. Não inclua propriedades como `lyrics`, `audio`, `url`, `technique`, `bend` ou `repeat` esperando que sejam executadas.

### Mudanças de andamento

```json
"tempos": [{"tick":0,"bpm":80},{"tick":3840,"bpm":96}]
```

`tick` deve estar dentro da música; BPM numérico entre 20 e 300. A lista começa em 0 e é estritamente crescente. A mudança é instantânea e afeta inclusive a duração restante de notas sustentadas. Rallentandos devem ser escritos como mudanças discretas. A fórmula integra o tempo por trecho, não arredonda cada nota para milissegundos.

### Acordes

```json
"chords": [
  {"id":"C","name":"C","frets":[null,3,2,0,1,0]},
  {"id":"F10","name":"Forma na casa 10","frets":[10,10,10,11,10,10]}
]
```

IDs únicos, textos até 80 caracteres. O nome é uma indicação visual, nunca uma instrução para adivinhar uma forma. Uma pestana não impede notas acima dela; o arquivo descreve a casa efetivamente pressionada em cada corda. Não há um campo de pestana obrigatório, porque a execução depende das casas finais. As casas válidas vão de 0 a `24 - capo`.

### Trechos

```json
"sections": [
  {"name":"Introdução","start":0,"end":3840},
  {"name":"Parte A","start":3840,"end":7680}
]
```

Nomes até 80 caracteres. `start < end <= duration`; ordenados e não sobrepostos. Lacunas são permitidas. Cada trecho pode receber um multiplicador de velocidade na interface; isso não altera o arquivo original. Seções não repetem a música automaticamente.

## Eventos

Campos comuns: `type`, `tick`, `duration`; `velocity` opcional, número 0,05–1 (padrão 0,7); `label` opcional até 80 caracteres. A intensidade controla o motor, não um nível absoluto em dB.

### Nota / dedilhado

```json
{"type":"note","tick":0,"duration":480,"string":5,"fret":3,"finger":"p","velocity":0.75,"label":"C"}
```

`string` e `fret` são obrigatórios. `finger` opcional: `p`, `i`, `m`, `a`. Indica a mão direita e solicita o modo de ataque por dedos do motor; não mede nem anima dedos humanos. Um dedilhado é uma sequência explícita de notas com seus respectivos ticks. Para manter o baixo soando sob a melodia, dê a ele uma duração maior; cordas diferentes podem sobrepor.

### Acorde simultâneo

```json
{"type":"chord","tick":0,"duration":960,"chord":"C"}
```

Ou uma lista explícita, sem referência:

```json
{"type":"chord","tick":960,"duration":480,"notes":[
  {"string":4,"fret":2,"finger":"p"},
  {"string":2,"fret":1,"finger":"m"},
  {"string":1,"fret":0,"finger":"a"}
]}
```

Escolha **exatamente um** entre `chord` e `notes`. Acordes simultâneos são ataques individuais agendados no mesmo instante, sem aleatoriedade temporal adicionada pelo importador. Não é uma batida com atraso implícito.

### Batida

```json
{"type":"strum","tick":0,"duration":480,"chord":"C","direction":"down","spread":48}
```

`direction`: `down` = grave para aguda; `up` = aguda para grave. `spread` é o intervalo total, em ticks inteiros, do primeiro ao último ataque; 0 permite simultaneidade. Cada posição intermediária é arredondada ao tick inteiro mais próximo, uniformemente. Exige `0 <= spread < duration`. Também aceita `notes` no lugar de `chord`.

Na tablatura, a batida aparece como um acorde vertical no seu tempo inicial, com a direção indicada abaixo. Os atrasos individuais continuam valendo no áudio e no destaque de cada corda. Notas independentes com o mesmo `tick` também compartilham uma coluna, mesmo com durações diferentes. Se vozes intercaladas causarem duas casas na mesma célula, a visualização preserva os ataques individuais para não ocultar nenhuma nota.

**Todas as cordas terminam em `tick + duration`**, portanto as últimas têm sustentação menor. Para outro desenho rítmico, use eventos `note` independentes. A velocidade global, local e mudanças de BPM também escalam o espalhamento da batida. Não há um atraso fixo em milissegundos que distorça o ritmo ao desacelerar.

### Pausa

```json
{"type":"rest","tick":480,"duration":240}
```

Não produz ataque nem abafa notas de outros eventos: é uma indicação de silêncio daquela posição rítmica, sem conceito de voz separado. Para silêncio total, encerre todas as notas anteriores no início da pausa e não escreva notas sobrepostas. Lacunas entre eventos também são silêncio. A tablatura identifica pausas explícitas; a posição e o metrônomo continuam avançando.

## Consistência e limites

- Arquivo até 2 MB; até 10.000 eventos e 30.000 notas depois da expansão dos acordes. Até 500 mudanças de BPM, acordes e trechos. Duração total até duas horas no andamento original.
- Pelo menos uma nota executável. Todas as notas/eventos devem terminar até `duration`.
- Uma corda física não sustenta duas casas ao mesmo tempo: notas na mesma corda **não podem sobrepor**, inclusive após expandir batidas/acordes. Encerre a anterior no próximo ataque. Cordas diferentes podem soar simultaneamente.
- Não escreva técnicas não suportadas esperando aproximação silenciosa. V1 executa ataques normais, por dedos, intensidade, sustentação com abafamento, simultaneidade e batidas. Slides, bends contínuos, vibrato programado, ligados especializados, harmônicos, percussão, palm mute por evento e mudança de compasso não fazem parte do contrato v1.
- Para ligados entre duas notas da mesma altura, una as durações em um único evento. Repetições e casas alternativas devem vir expandidas na ordem de execução.
- O timbre e seus efeitos são os do instrumento selecionado. Alterar a velocidade muda tempos, nunca as alturas. O reprodutor não faz time-stretch de gravações.
- Músicas de seis cordas selecionam violão caso o baixo esteja aberto. Afinação/capotraste são aplicados durante a reprodução e os ajustes anteriores voltam na pausa/fim/fechamento. A retomada reaplica a afinação da música.

## Reprodução e prática

Os recursos escolhidos após pesquisa foram loop A–B, alteração de velocidade sem mudança de altura, contagem de entrada, metrônomo e treino progressivo. Referências: [Soundslice — loops](https://www.soundslice.com/help/en/player/basic/4/looping/), [Soundslice — treino progressivo](https://www.soundslice.com/help/en/player/basic/286/speed-training/), [Guitar Pro — velocidade](https://www.guitar-pro.com/docs/gp8/audio/playback/speed), [Amazing Slow Downer](https://www.ronimusic.com/software.htm). A composição visual e a implementação são próprias; não usamos seus motores.

- **Reproduzir/Pausar/Continuar**; reinício na posição A quando o loop está ativo; avanço/retrocesso por compasso e régua para qualquer tick.
- **Tablatura**: 1ª corda acima, 6ª abaixo; cabeçalho em tempos de semínima a partir de 1. Duração usa tempos com frações simples (1/2, 1/3); valores sem fração simples têm aproximação marcada com ≈. Durações diferentes na mesma coluna mostram Várias. Os valores de duração e indicação são botões: abrem texto completo, durações individuais, cordas/casas e ticks exatos, sem mudar o arquivo ou buscar. Não é uma gravura de partitura tradicional. As páginas se ajustam à largura e ao zoom, até 100 posições; com **Acompanhar** ligado, avançam sozinhas. Um cursor vertical acompanha o relógio de áudio, inclusive nas pausas. Azul preenchido identifica as notas ainda ativas do ataque mais recente; âmbar contornado identifica notas anteriores que continuam soando. Uma nota sustentada não volta ao azul quando o ataque posterior termina. Ao terminar a duração ou pausar, o destaque é removido. A rolagem permanece nativa, com barra fina, e os nomes das notas são opcionais.
- Clique em uma casa ou posição para ir até ela. Nos espaços vazios da grade, a coordenada horizontal define o ponto musical, inclusive entre ataques: cursor e áudio são reposicionados juntos, mantendo a reprodução se ela estava em andamento. Arrastar ou tocar nos nomes das cordas não busca. Clique e depois Shift + clique em outra posição, inclusive vazia, para definir A–B. **Selecionar na tablatura** permite os mesmos limites com dois toques, sem buscar. Em **Trecho**, escolha compassos inclusivos De/Até ou abra **Posições exatas**: A/B aceitam tempos fracionários, convertidos ao tick inteiro mais próximo, e B é exclusivo. **Tocar uma vez** começa em A e termina em B sem repetir; **Repetir trecho** ativa o loop explícito. **Encerrar repetição** pausa e desativa o loop; **Limpar seleção** restaura o alcance da música inteira.
- **Página atual** volta à página que contém o cursor e reativa **Acompanhar**, sem buscar outra posição, pausar ou iniciar o áudio.
- **Teclado com música carregada**: ←/→ voltam/avançam um compasso. Um toque em Espaço pausa/continua ao soltar; segurar por 350 ms dobra a velocidade efetiva enquanto mantém a tecla pressionada. Ao soltar, restaura a velocidade escolhida, sem alterar percentuais de trecho ou treino. Se começou pausada, volta à pausa. Campos, botões secundários, abas, menus e diálogos mantêm suas teclas nativas. Os botões principais de reprodução mantêm o gesto musical; perder o foco cancela o gesto e pausa.
- **Velocidade geral** 20–200%. **Local** 20–200% por seção ou para qualquer seleção A–B, mesmo sem trechos no arquivo; multiplicadores são combinados. Exemplo: geral 80% e local 75% = 60% do BPM original. Se configurada, a velocidade da seleção A–B substitui a local das seções dentro desse intervalo e acompanha novas posições de A/B. Fora dele, as velocidades das seções continuam valendo; trechos não configurados usam multiplicador 1.
- **Progressão**: requer Loop A–B. A cada N voltas completas, soma pontos percentuais à velocidade geral, até o limite. Exemplo: 60%, +5%, cada 2 voltas → 60,60,65,65,70… Não aumenta se o limite estiver abaixo da velocidade inicial; nunca desacelera automaticamente. Pausar/continuar mantém a velocidade atingida e a volta atual. Buscar outra posição ou alterar opções reinicia o contador na velocidade geral configurada. Um início no meio do trecho não é creditado como volta completa.
- **Contagem**: zero, um ou dois compassos, antes de iniciar/continuar manualmente; não é inserida entre voltas nem ao mover a régua. O metrônomo usa o compasso, mudanças de BPM e multiplicadores de velocidade.
- Pause cancela eventos futuros e abafa as vozes. Ao continuar ou buscar no meio de uma sustentação, o motor **reataca as notas ainda ativas**, apenas pelo tempo restante. Não tenta reconstruir a fase de um sample antigo. Mudanças de opções durante reprodução reaplicam essa regra na posição atual, com uma breve janela de preparação (80 ms).
- Loops são agendados de forma contínua no relógio de áudio. Notas que cruzam B são cortadas em B; notas que começaram antes de A são reatacadas em A pelo restante do trecho. O fim pode ter cauda de reverberação do timbre. O intervalo deve durar ao menos 0,1 segundo na maior velocidade escolhida.
- Tocar manualmente no violão/teclado, sair da aba ou abrir outra atividade pausa a reprodução. Não há áudio oculto quando o navegador suspende a aba. Se a thread atrasar mais de 150 ms além de um evento, o aplicativo pausa e explica a recuperação.
- A última música válida fica no IndexedDB deste navegador, sem autoplay. **Fechar música** remove somente essa retomada. Gravações, acordes próprios e dados antigos não são apagados.

## Arquivos de exemplo

- [`arpejo.myguitar.json`](../public/examples/arpejo.myguitar.json): 8 compassos, C/Am/F/G, dedilhado com sustentações entre cordas.
- [`batidas.myguitar.json`](../public/examples/batidas.myguitar.json): 4 compassos, batidas para baixo/cima, acorde simultâneo e pausas.
- [`melodia.myguitar.json`](../public/examples/melodia.myguitar.json): 3/4, mudança de 72 para 96 BPM.

São composições demonstrativas do projeto, não transcrições de canções comerciais. Os mesmos arquivos são acessíveis no importador e validados nos testes.

## Instrução pronta para outra IA

> Gere somente JSON válido MyGuitar Score v1. Use format "myguitar-score", version 1, ticksPerQuarter 480, título, duração total em ticks, tuning [40,45,50,55,59,64], capo 0, meter [4,4], tempos começando em tick 0 e events. Cada note exige tick, duration, string (1 aguda a 6 grave) e fret (0 solta). Chord/strum exigem exatamente chord referenciando chords ou notes com string/fret explícitos. Arrays frets são da 6ª à 1ª; null não toca. Strum exige direction down/up e spread inteiro menor que duration. Dedilhados são eventos note individuais, finger opcional p/i/m/a. Não sobreponha notas na mesma corda. Encerre todas até duration. Expanda repetições. Não inclua técnicas ou campos fora do formato. Use sections ordenadas sem sobreposição para trechos. Sem Markdown, comentários ou URLs. Confira cada posição e duração antes de responder.

Para uma transcrição fiel, forneça à IA a fonte musical e a digitação desejada. O formato e a validação garantem consistência estrutural; não garantem que uma transcrição inventada corresponda à canção solicitada.


## Formato v2

O v1 permanece compatível. Pistas, vozes, técnicas, compassos variáveis e editor estão descritos no [formato v2](FORMATO-MYGUITAR-V2.md).
