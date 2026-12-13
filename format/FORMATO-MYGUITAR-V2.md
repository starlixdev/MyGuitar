# MyGuitar Score v2

Duplo clique numa nota da tablatura abre sua edição; num espaço de corda, prepara a inserção naquela posição. O clique simples continua buscando a música. No editor, **Voz do evento** permite separar as vozes; **Aplicar** confirma o rascunho.

O v1 continua aceito e exportado sem migração implícita. Editar um v1 cria uma cópia v2; só **Aplicar à música** substitui a música aberta. Ativar **Tocar junto** usa uma cópia de execução independente, preservando o arquivo v1 exportado.

O parser de referência é `src/app/player/score-v2.js`. O schema público descreve os campos; as restrições musicais abaixo também são obrigatórias. JSON até 8 MB, 16 instrumentos/pistas, oito vozes por pista, 30.000 eventos notados, 120.000 eventos expandidos e 8.192 visitas de compassos. Arquivos grandes ou expansões acima dos limites são rejeitados, preservando a música anterior.

## Documento e execução

```json
{
  "format": "myguitar-score",
  "version": 2,
  "title": "Estudo original de ligado",
  "ticksPerQuarter": 480,
  "duration": 1920,
  "instruments": [{"id":"g","name":"Violão","type":"acoustic","tuning":[40,45,50,55,59,64],"capo":0}],
  "tracks": [{"id":"melody","name":"Melodia","instrumentId":"g","role":"melody","volume":0.8,"pan":0,"voices":[{"id":"v1","events":[
    {"id":"n1","type":"note","tick":0,"duration":480,"string":1,"fret":0,"finger":"a"},
    {"id":"n2","type":"note","tick":480,"duration":480,"string":1,"fret":2,"techniques":{"legato":{"from":"n1","kind":"hammer-on"}}}
  ]}]}],
  "tempos": [{"tick":0,"bpm":90}],
  "measures": [{"id":"m1","start":0,"duration":1920,"meter":[4,4]}]
}
```

Identidades de evento são únicas no documento; pista e instrumento têm espaços de nomes separados. Vozes pertencem a uma pista. Eventos têm início e duração independentes: um baixo pode continuar durante várias notas de melodia. Não sobreponha duas notas na mesma corda da mesma pista. Pistas diferentes representam instrumentos/execuções independentes.

`duration`, `tick`, offsets e durações de curvas usam ticks inteiros. `ticksPerQuarter` entre 24 e 9600. O documento mantém repetições; o compilador produz notas executáveis com origem no evento/compasso e identidade própria por visita. A régua e A–B navegam na execução expandida; o editor mostra os compassos notados.

## Instrumentos, posições e dedos

Tipos: `acoustic`, `nylon`, `electric`, `bass`, `percussion`. Afinação MIDI em `tuning` da grave à aguda; de quatro a doze cordas. Percussão utiliza lista vazia. `capo` 0–12, `frets` até 36, padrão 24; casas relativas ao capotraste, limitadas a `frets-capo`. `courses` opcional agrupa números musicais de cordas, por exemplo `[[12,11],[10,9],[8,7],[6,5],[4,3],[2,1]]`. O agrupamento descreve o encordoamento; cada corda que deve soar precisa ter seu evento.

No arquivo, corda **1 é a mais aguda**; em `score.notes` compilado, índice zero é a corda grave. `pitch` é altura sonora MIDI, inclusive frações de semitom. Se houver posição e altura, ambas precisam corresponder à técnica. Se houver apenas altura, o solver sugere posição considerando afinação, capotraste, cordas ocupadas, notas sustentadas, deslocamento e abertura máxima de cinco casas. A sugestão é heurística e não identifica a mão do músico. Posições impossíveis permanecem no documento como `unplayable`, com relatório; não são executadas como notas falsas.

`finger` indica mão direita: `p`, `i`, `m`, `a`, `c` ou `t` para tapping. `leftFinger` 1–4 indica mão esquerda; 0 indica polegar. São indicações manuais ou importadas, sem alegação de reconhecimento por áudio. `positionSuggested`, `confidence` e `reviewed` preservam a origem da revisão. A confiança do Basic Pitch é uma medida de ativação/amplitude, não uma probabilidade calibrada de acerto.

## Eventos e técnicas

Eventos `note`, `rest`, `percussion`: todos têm `id`, `tick`, `duration`; intensidade `velocity` entre 0,01 e 1. Nota tem posição e/ou altura, dedo e `techniques` opcional. Pausas não contêm execução. `label` é indicação curta.

| Técnica | Objeto em `techniques` | Execução |
|---|---|---|
| Sustentação | `tieFrom: "n1"` | Mantém a mesma fonte, sem nova palhetada |
| Hammer/pull/tapping ligado | `legato: {from:"n1",kind:"hammer-on"}` | Retoma fonte da mesma corda e altera altura; também `pull-off`, `tapping`, `slide` |
| Slide | `slide:{toFret:7,offset:240,duration:240}` | Curva contínua da casa atual ao destino |
| Bend e retorno | `bend:[{offset:0,semitones:0},{offset:240,semitones:2},{offset:480,semitones:0}]` | Curva em cents; retorno precisa estar descrito |
| Vibrato | `vibrato:{rate:5.5,depth:30,delay:0}` | Oscilador de modulação real, profundidade em cents |
| Harmônico | `harmonic:{kind:"natural",partial:2,touchFret:12}` | Altura do parcial, filtro/envelope próprios; também `artificial` |
| Articulação | `palmMute:true`, `dead:true`, `tap:true` | Filtragem, amortecimento e/ou transiente modelados |
| Deixar soar | `letRing:true` | Sustentação pelo `duration` explícito; não estende notas indefinidamente |

Ligados/sustentações exigem origem anterior contígua na mesma corda/pista. Hammer-on sobe a casa; pull-off desce. O slide ligado deve descrever também a curva na nota de origem; o controle do editor propõe 1/8 de semínima para revisão. Harmônico natural usa a corda solta como fundamental; artificial usa a casa presa. Não é permitido deduzir um nó harmônico apenas da altura.

`percussion` tem `stroke`: `body`, `thumb`, `slap`, `muted-strum`, `kick`, `snare`, `hat`; `muteStrings` enumera apenas as cordas que o golpe deve interromper na mesma pista. Golpe com lista vazia convive com os baixos/notas sustentados. As vozes v2 usam o bus auxiliar do contexto original com mixer/filtros próprios. A cadeia original de efeitos por instrumento continua no instrumento manual e no caminho v1; ela ainda não é espelhada integralmente no acompanhamento v2. Os timbres de corpo/percussão são **síntese modelada**, não gravações de golpes reais. Harmônicos/abafados/ligados reutilizam bancos decodificados e processamento; não constituem uma biblioteca nova de amostras de todas as articulações.

## Compassos, tempo e estrutura

`measures` cobre o documento, sem lacunas, com `id`, `start`, `duration`, `meter:[numerador,denominador]`. `pickup:true` permite anacruse menor que o compasso; `free:true` explicita duração livre. `groups:[3,3]` em 6/8 acentua as duas subdivisões ternárias. Fórmula pode mudar a cada compasso.

`repeatStart:true`, `repeatEnd:2` (total de passagens), `ending:[1]` / `[2]` descrevem voltas e casas. `marker` é etiqueta. `jump:{target:"m2",condition:"always",times:1}` faz salto limitado; `condition:"afterJump"` permite entrada condicional em coda. `fine:"afterJump"` encerra após retorno; `fine:"always"` encerra sempre. No salto de retorno, `al:"fine"`, `al:"coda"`, `al:"doubleCoda"` ou `al:"none"` define o modo posterior. Um salto à coda pode exigir `requires:"coda"`. Assim um D.S. al Coda não para indevidamente em Fine. O importador precisa traduzir a navegação da fonte para esse caminho e relatar ambiguidades.

`tempos:[{tick:0,bpm:80,endTick:1920,endBpm:100}]` representa rampa linear de BPM, integrada analiticamente no relógio de áudio. Não é interpolação linear de segundos. `swing:[{tick:0,unit:480,ratio:0.6666666667}]` divide cada par em 2:1; `ratio:0.5` volta à execução igual. `fermatas:[{tick:960,extraTicks:480}]` adiciona sustentação **antes** do próximo ataque naquele limite. Duração qualitativa de fermata importada exige revisão; não é adivinhada.

`sections:[{name,start,end}]` nomeia trechos. Velocidade geral, local, loop e treino são opções de execução, sem mudar as alturas. Seek reconstrói altura, parte restante da curva e sustentações ativas com ataque suave; **não preserva a fase física de uma amostra anterior**. Pausa/loop cancelam somente fontes automáticas no v2.

Teclado com música carregada: ←/→ deslocam um compasso; toque em Espaço pausa/continua ao soltar. Segurar por 350 ms multiplica por dois a velocidade efetiva, incluindo o trecho e a volta do treino, sem alterar o documento nem o percentual escolhido. Soltar remove o multiplicador; se estava pausada antes de segurar, volta à pausa. Perder o foco cancela o gesto e pausa. Campos, botões secundários, abas, menus e outros diálogos mantêm suas teclas nativas. Os botões principais de reprodução mantêm o gesto musical. Funciona também em arquivos v1.

Na área **Trecho**, compassos De/Até são inclusivos; **Posições exatas** conserva ticks via tempos fracionários desde 1, com fim exclusivo. **Tocar uma vez** executa A–B e termina em B; **Repetir trecho** repete A–B até encerrar. Esses modos são opções de execução, sem novos campos no arquivo. **Selecionar na tablatura** define início e fim com dois toques sem buscar. O resumo combina velocidade global/local e mostra o intervalo real de BPM quando há mudanças de andamento. As áreas **Pistas**, **Referência** e **Gravar** conservam seu estado ao alternar; a pista visual é escolhida junto da tablatura, independentemente do mix.

As ferramentas começam fechadas e abrem individualmente, com música e passagem identificadas no cabeçalho. A tablatura permanece na superfície de leitura. Duração e Indicação usam apresentação compacta; clique/toque/teclado abre texto e ticks completos. Frações ou aproximações na grade são somente apresentação: não arredondam os eventos do documento.

## Importação, referência e transcrição

JSON v1/v2, MIDI SMF 0/1 PPQ, MusicXML/MXL e Guitar Pro são lidos localmente. O alphaTab 1.9.0 já capturado é reutilizado no worker, antes do conversor antigo que quantiza passos. A derivação gerada preserva o aviso MPL 2.0 e não modifica o módulo protegido.

O relatório diferencia adaptação, revisão e recurso sem execução equivalente. Slides e vibratos qualitativos recebem parâmetros aproximados identificados no relatório; fermatas sem tempo exato ficam pendentes. Ornamentação, alavanca, rasgueados, letras, timbres/effects externos, controladores MIDI e instrumentos GM sem equivalência não devem ser considerados preservados. MIDI não oferece necessariamente vozes notadas nem posições. Piano/banda recebem sugestões de adaptação. PDF, imagens, cifras e texto **não têm reconhecimento óptico implementado**; devem ser transcritos/revisados antes da importação.

Referência local: áudio/vídeo até 250 MB, volume próprio, offset e marcas monotônicas por posição, interpoladas em segundos. Velocidade usa `HTMLMediaElement.preservesPitch`; o mecanismo de time-stretch é do navegador. Ajuste de deriva tem tolerância de 150 ms, **não sincronismo de estúdio por amostra**. Marcas são salvas localmente e exportadas em `reference` no v2; arquivos de mídia precisam ser escolhidos novamente. Não há download/transcrição automática de links de vídeo.

Transcrição: botão explícito, até 120 s por análise, mono 22.050 Hz, Basic Pitch no worker local, cancelável. Produz rascunho no editor e não substitui automaticamente a música. BPM e compasso do rascunho são escolhas informadas pelo usuário. Modelo não separa banda, não reconhece percussão/dedos e não certifica arranjo. Posições sugeridas ou notas não executáveis ficam visíveis.

Gravação: MediaRecorder permite mix virtual completo ou acompanhamento automático isolado. Para isolar um v1 é necessário ativar Tocar junto. Não usa microfone nem inclui mídia de referência. A saída manual isolada do mix completo não foi implementada; não há separação posterior de fontes.

## Referências técnicas

- [MusicXML 4: técnicas](https://www.w3.org/2021/06/musicxml40/musicxml-reference/elements/technical/), [tempo e navegação](https://www.w3.org/2021/06/musicxml40/musicxml-reference/elements/sound/).
- [alphaTab: importação](https://docs.alphatab.net/docs/features/import-load/direct-importer-use), [código e licença](https://github.com/CoderLine/alphaTab).
- [Basic Pitch TypeScript](https://github.com/spotify/basic-pitch-ts), [limites do modelo](https://github.com/spotify/basic-pitch).
- [Web Audio API](https://www.w3.org/TR/webaudio/), [preservesPitch](https://developer.mozilla.org/en-US/docs/Web/API/HTMLMediaElement/preservesPitch).

Validade estrutural, execução audível e fidelidade à fonte são verificações diferentes. O exemplo acima é original e técnico; não é transcrição de música comercial.
