import { createScoreEditor } from './editor-model.js';
import { parseScore } from './score.js';

export function mountScoreEditor(parent, { onApply, onPreview = () => {}, onClose = () => {} }) {
  const dialog = document.createElement('dialog');
  dialog.id = 'music-editor';
  dialog.setAttribute('aria-labelledby', 'music-editor-title');
  dialog.innerHTML = `<header><h2 id="music-editor-title">Editor da partitura</h2><button type="button" data-close>Fechar</button></header><p>Edite notas, pausas e técnicas por compasso. Use Aplicar à música para ouvir as alterações. As repetições são expandidas na reprodução.</p><div class="music-studio-fields"><label>Pista<select data-track></select></label><label>Voz<select data-voice></select></label><label>Compasso<select data-measure></select></label><button type="button" data-voice-add>Adicionar voz</button><button type="button" data-undo>Desfazer</button><button type="button" data-redo>Refazer</button></div><div class="music-editor-events" role="region" aria-label="Eventos do compasso" tabindex="0"><table><thead><tr><th>Evento</th><th>Tempo</th><th>Duração</th><th>Posição / altura</th><th>Técnica</th></tr></thead><tbody data-events></tbody></table></div><form data-event-form><fieldset><legend>Nota, pausa ou golpe</legend><div class="music-studio-fields"><label>Voz do evento<select data-event-voice></select></label><label>Tipo<select data-type><option value="note">Nota</option><option value="rest">Pausa</option><option value="percussion">Percussão</option></select></label><label>Tempo no compasso · semínimas<input data-onset type="number" min="1" step="any" value="1" required></label><label>Duração · semínimas<input data-duration type="number" min=".001" step="any" value="1" required></label><label>Corda · 1 é aguda<input data-string type="number" min="1" max="12" value="1"></label><label>Casa<input data-fret type="number" min="0" max="36" value="0"></label><label>Altura MIDI · se sem posição<input data-pitch type="number" min="0" max="127" step="any" placeholder="Opcional"></label><label>Intensidade<input data-velocity type="number" min=".01" max="1" step=".01" value=".7"></label><label>Dedo esquerdo · 0 polegar<input data-left-finger type="number" min="0" max="4" placeholder="Opcional"></label><label>Dedo direito<select data-finger><option value="">Não indicado</option><option>p</option><option>i</option><option>m</option><option>a</option><option>c</option><option>t</option></select></label><label>Golpe<select data-stroke><option value="body">Corpo</option><option value="thumb">Polegar</option><option value="slap">Slap</option><option value="muted-strum">Cordas abafadas</option><option value="kick">Bumbo</option><option value="snare">Caixa</option><option value="hat">Chimbal</option></select></label><label>Técnica<select data-technique><option value="">Sem técnica adicional</option><option value="palmMute">Palm mute</option><option value="dead">Nota morta</option><option value="letRing">Deixar soar</option><option value="tap">Tapping com ataque</option><option value="vibrato">Vibrato</option><option value="harmonic">Harmônico natural · parcial 2</option><option value="hammer-on">Hammer-on</option><option value="pull-off">Pull-off</option><option value="tapping">Tapping ligado</option><option value="tie">Ligadura de sustentação</option><option value="slide">Slide ligado</option><option value="bend">Bend e retorno · 1 tom</option></select></label><label>Origem do ligado<select data-origin><option value="">Selecione a nota anterior</option></select></label></div><details><summary>Curvas e técnicas exatas</summary><label>Objeto de técnicas · JSON<textarea data-tech-json rows="4" spellcheck="false">{}</textarea></label><label>Cordas abafadas pelo golpe · números separados por vírgula<input data-mute-strings placeholder="6,5,4"></label><p>Offsets e durações das curvas usam ticks. Ligados exigem origem contígua na mesma corda. Para indicar uma altura MIDI sem posição, deixe corda e casa vazias.</p></details><div class="music-studio-actions"><button type="submit">Salvar evento</button><button type="button" data-new>Nova nota</button><button type="button" data-delete>Excluir evento</button><button type="button" data-preview>Ouvir evento</button></div></fieldset></form><details><summary>Compassos, andamento e estrutura</summary><div class="music-studio-fields"><label>Copiar este compasso para<select data-copy-target></select></label><button type="button" data-copy>Copiar compasso em todas as vozes</button></div><label>Compasso selecionado · JSON<textarea data-measure-json rows="6" spellcheck="false"></textarea></label><button type="button" data-save-measure>Salvar compasso</button><label>Andamentos · JSON<textarea data-tempos rows="4" spellcheck="false"></textarea></label><label>Swing · JSON<textarea data-swing rows="3" spellcheck="false"></textarea></label><label>Fermatas · JSON<textarea data-fermatas rows="3" spellcheck="false"></textarea></label><button type="button" data-save-conductor>Salvar andamento e expressão</button></details><details><summary>Documento completo e instrumentos</summary><p>Afinação grave→aguda; 4–12 cordas, vozes e pistas têm identidades próprias. Alterações de posição precisam corresponder à altura. PDF, imagem e cifras ainda exigem transcrição revisada.</p><label>MyGuitar Score v2<textarea data-document rows="14" spellcheck="false"></textarea></label><button type="button" data-replace>Validar e substituir rascunho</button></details><section aria-label="Revisões pendentes"><ul data-review></ul></section><p data-status role="status"></p><footer><button type="button" data-apply>Aplicar à música</button><button type="button" data-download>Baixar rascunho v2</button></footer>`;
  parent.append(dialog);
  const q = (s) => dialog.querySelector(s);
  let model = null,
    trackId = '',
    voiceId = '',
    measureId = '',
    eventId = null,
    opener = null;
  const doc = () => model.state().document,
    track = () => doc().tracks.find((t) => t.id === trackId),
    voice = () => track().voices.find((v) => v.id === voiceId),
    measure = () => doc().measures.find((m) => m.id === measureId);
  const status = (text) => (q('[data-status]').textContent = text);
  const run = (fn) => {
    try {
      const result = fn();
      if (result?.catch) result.catch((e) => status(e.message));
      else status('Rascunho atualizado.');
    } catch (error) {
      status(error.message);
    }
  };
  function options(select, items, value) {
    select.replaceChildren(...items.map(([id, label]) => new Option(label, id)));
    select.value = items.some(([id]) => id === value) ? value : (items[0]?.[0] ?? '');
    return select.value;
  }
  function render() {
    const state = model.state(),
      d = state.document;
    trackId = options(
      q('[data-track]'),
      d.tracks.map((t) => [t.id, t.name]),
      trackId,
    );
    voiceId = options(
      q('[data-voice]'),
      track().voices.map((v) => [v.id, v.name || v.id]),
      voiceId,
    );
    measureId = options(
      q('[data-measure]'),
      d.measures.map((m, i) => [
        m.id,
        `${i + 1} · ${m.meter.join('/')}${m.pickup ? ' · anacruse' : m.free ? ' · livre' : ''}`,
      ]),
      measureId,
    );
    options(
      q('[data-copy-target]'),
      d.measures.filter((m) => m.id !== measureId).map((m) => [m.id, m.id]),
      q('[data-copy-target]').value,
    );
    options(
      q('[data-event-voice]'),
      track().voices.map((v) => [v.id, v.name || v.id]),
      voiceId,
    );
    q('[data-undo]').disabled = !state.canUndo;
    q('[data-redo]').disabled = !state.canRedo;
    const m = measure(),
      events = voice()
        .events.filter((e) => e.tick >= m.start && e.tick < m.start + m.duration)
        .sort((a, b) => a.tick - b.tick);
    q('[data-events]').replaceChildren(
      ...events.map((e) => {
        const tr = document.createElement('tr');
        if (e.id === eventId) tr.dataset.selected = 'true';
        for (const text of [
          e.id,
          (e.tick - m.start) / d.ticksPerQuarter + 1,
          e.duration / d.ticksPerQuarter,
          e.type === 'note'
            ? `${e.string ?? '?'}ª / ${e.fret ?? '?'} · MIDI ${Number(e.pitch?.toFixed(2))}${e.positionSuggested ? ' · sugerida' : ''}${e.unplayable ? ' · pendente' : ''}`
            : e.type === 'rest'
              ? 'Pausa'
              : e.stroke,
          Object.keys(e.techniques || {}).join(', '),
        ]) {
          const td = document.createElement('td');
          td.textContent = String(text);
          tr.append(td);
        }
        const b = document.createElement('button');
        b.type = 'button';
        b.textContent = 'Editar';
        b.onclick = () => select(e);
        tr.firstChild.replaceChildren(b);
        b.setAttribute('aria-label', `Editar ${e.id}`);
        return tr;
      }),
    );
    const origins = track()
      .voices.flatMap((v) => v.events)
      .filter((e) => e.type === 'note' && e.id !== eventId);
    options(
      q('[data-origin]'),
      [
        ['', 'Selecione a nota anterior'],
        ...origins.map((e) => [
          e.id,
          `${e.id} · ${e.string ?? '?'}ª/${e.fret ?? '?'} · tempo ${1 + e.tick / d.ticksPerQuarter}`,
        ]),
      ],
      q('[data-origin]').value,
    );
    q('[data-document]').value = JSON.stringify(d, null, 2);
    q('[data-measure-json]').value = JSON.stringify(m, null, 2);
    for (const key of ['tempos', 'swing', 'fermatas'])
      q(`[data-${key}]`).value = JSON.stringify(d[key] || [], null, 2);
    const parsed = parseScore(d);
    q('[data-review]').replaceChildren(
      ...parsed.issues.slice(0, 100).map((issue) => {
        const li = document.createElement('li');
        li.textContent = `${issue.eventId ? issue.eventId + ': ' : ''}${issue.message}`;
        return li;
      }),
    );
  }
  function select(event) {
    eventId = event?.id ?? null;
    const d = doc(),
      m = measure();
    q('[data-type]').value = event?.type ?? 'note';
    q('[data-onset]').value = 1 + ((event?.tick ?? m.start) - m.start) / d.ticksPerQuarter;
    q('[data-duration]').value = (event?.duration ?? d.ticksPerQuarter) / d.ticksPerQuarter;
    q('[data-string]').value = event?.string ?? (event ? '' : 1);
    q('[data-fret]').value = event?.fret ?? (event ? '' : 0);
    q('[data-pitch]').value = event?.pitch ?? '';
    q('[data-velocity]').value = event?.velocity ?? 0.7;
    q('[data-finger]').value = event?.finger ?? '';
    q('[data-left-finger]').value = event?.leftFinger ?? '';
    q('[data-stroke]').value = event?.stroke ?? 'body';
    q('[data-technique]').value = '';
    q('[data-tech-json]').value = JSON.stringify(event?.techniques ?? {}, null, 2);
    q('[data-mute-strings]').value = event?.muteStrings?.join(',') ?? '';
    render();
    q('[data-origin]').value = event?.techniques?.tieFrom ?? event?.techniques?.legato?.from ?? '';
    q('[data-delete]').disabled = !eventId;
  }
  function eventValue() {
    const d = doc(),
      type = q('[data-type]').value,
      duration = Math.round(Number(q('[data-duration]').value) * d.ticksPerQuarter),
      event = {
        id: eventId ?? 'preview',
        type,
        tick:
          measure().start + Math.round((Number(q('[data-onset]').value) - 1) * d.ticksPerQuarter),
        duration,
        velocity: Number(q('[data-velocity]').value),
      };
    if (type === 'note') {
      if (q('[data-string]').value !== '' || q('[data-fret]').value !== '') {
        event.string = Number(q('[data-string]').value);
        event.fret = Number(q('[data-fret]').value);
      } else event.pitch = Number(q('[data-pitch]').value);
      if (q('[data-left-finger]').value !== '')
        event.leftFinger = Number(q('[data-left-finger]').value);
      if (q('[data-finger]').value) event.finger = q('[data-finger]').value;
      const t = JSON.parse(q('[data-tech-json]').value || '{}'),
        kind = q('[data-technique]').value,
        origin = q('[data-origin]').value;
      if (['palmMute', 'dead', 'letRing', 'tap'].includes(kind)) t[kind] = true;
      else if (kind === 'vibrato') t.vibrato = { rate: 5.5, depth: 30, delay: 0 };
      else if (kind === 'harmonic')
        t.harmonic = { kind: 'natural', partial: 2, touchFret: event.fret };
      else if (kind === 'bend')
        t.bend = [
          { offset: 0, semitones: 0 },
          { offset: Math.round(duration / 2), semitones: 2 },
          { offset: duration, semitones: 0 },
        ];
      else if (kind === 'tie') t.tieFrom = origin;
      else if (['hammer-on', 'pull-off', 'tapping', 'slide'].includes(kind))
        t.legato = { from: origin, kind };
      event.techniques = t;
    } else if (type === 'percussion') {
      event.stroke = q('[data-stroke]').value;
      event.muteStrings = q('[data-mute-strings]')
        .value.split(',')
        .map((s) => s.trim())
        .filter(Boolean)
        .map(Number);
    }
    return event;
  }
  function prepareSlide(copy, event) {
    if (event.techniques?.legato?.kind !== 'slide') return;
    const origin = copy.tracks
      .find((t) => t.id === trackId)
      .voices.flatMap((v) => v.events)
      .find((n) => n.id === event.techniques.legato.from);
    if (!origin) throw Error('Selecione a origem do slide.');
    const duration = Math.min(origin.duration, Math.max(1, Math.round(copy.ticksPerQuarter / 8)));
    origin.techniques ??= {};
    origin.techniques.slide = { toFret: event.fret, offset: origin.duration - duration, duration };
  }
  q('[data-event-form]').onsubmit = (e) => {
    e.preventDefault();
    run(() => {
      const event = eventValue();
      const next = doc(),
        targetVoice = q('[data-event-voice]').value,
        selectedTrack = next.tracks.find((t) => t.id === trackId);
      if (eventId) {
        const origin = selectedTrack.voices.find((v) => v.id === voiceId);
        origin.events = origin.events.filter((e) => e.id !== eventId);
      } else event.id = `note-${crypto.randomUUID()}`;
      selectedTrack.voices
        .find((v) => v.id === targetVoice)
        .events.push({ ...event, reviewed: true });
      prepareSlide(next, event);
      model.replace(next);
      voiceId = targetVoice;
      eventId = event.id;
      render();
    });
  };
  for (const key of ['track', 'voice', 'measure'])
    q(`[data-${key}]`).onchange = () => {
      if (key === 'track') trackId = q('[data-track]').value;
      if (key === 'voice') voiceId = q('[data-voice]').value;
      if (key === 'measure') measureId = q('[data-measure]').value;
      eventId = null;
      render();
      select(null);
    };
  q('[data-new]').onclick = () => select(null);
  q('[data-delete]').onclick = () =>
    run(() => {
      model.deleteEvent(trackId, voiceId, eventId);
      eventId = null;
      render();
      select(null);
    });
  q('[data-voice-add]').onclick = () =>
    run(() => {
      model.addVoice(trackId);
      render();
    });
  for (const action of ['undo', 'redo'])
    q(`[data-${action}]`).onclick = () =>
      run(() => {
        model[action]();
        eventId = null;
        render();
      });
  q('[data-copy]').onclick = () =>
    run(() => {
      model.copyMeasure(measureId, q('[data-copy-target]').value);
      render();
    });
  q('[data-save-measure]').onclick = () =>
    run(() => {
      const next = doc();
      next.measures[next.measures.findIndex((m) => m.id === measureId)] = JSON.parse(
        q('[data-measure-json]').value,
      );
      model.replace(next);
      render();
    });
  q('[data-save-conductor]').onclick = () =>
    run(() => {
      const next = doc();
      for (const key of ['tempos', 'swing', 'fermatas'])
        next[key] = JSON.parse(q(`[data-${key}]`).value);
      model.replace(next);
      render();
    });
  q('[data-replace]').onclick = () =>
    run(() => {
      model.replace(JSON.parse(q('[data-document]').value));
      eventId = null;
      render();
    });
  q('[data-preview]').onclick = () =>
    run(async () => {
      const event = eventValue(),
        copy = doc(),
        v = copy.tracks.find((t) => t.id === trackId).voices.find((v) => v.id === voiceId);
      v.events = v.events.filter((e) => e.id !== event.id);
      v.events.push(event);
      prepareSlide(copy, event);
      const parsed = parseScore(copy),
        note = parsed.notes.find((n) => n.eventId === event.id);
      if (!note && event.type !== 'percussion') throw Error('Evento sem posição executável.');
      await onPreview(parsed, event.id);
      status('Prévia do evento; o rascunho ainda não foi aplicado.');
    });
  q('[data-apply]').onclick = () =>
    run(async () => {
      await onApply(model.export());
      dialog.close();
    });
  q('[data-download]').onclick = () => {
    const url = URL.createObjectURL(new Blob([model.export()], { type: 'application/json' })),
      a = document.createElement('a');
    a.href = url;
    a.download = 'rascunho.myguitar.json';
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  q('[data-close]').onclick = () => dialog.close();
  dialog.addEventListener('close', () => {
    onClose();
    opener?.focus?.();
  });
  for (const type of ['keydown', 'keyup'])
    dialog.addEventListener(type, (e) => e.stopPropagation());
  return {
    open(score, context = {}) {
      opener = document.activeElement;
      model = createScoreEditor(score);
      trackId = context.trackId || '';
      voiceId = context.voiceId || '';
      measureId = '';
      eventId = null;
      if (context.tick !== undefined)
        measureId =
          doc().measures.find((m) => m.start <= context.tick && m.start + m.duration > context.tick)
            ?.id || '';
      render();
      const selected = context.eventId
        ? voice().events.find((e) => e.id === context.eventId)
        : null;
      if (selected) {
        measureId =
          doc().measures.find(
            (m) => m.start <= selected.tick && m.start + m.duration > selected.tick,
          )?.id || measureId;
        render();
      }
      select(selected);
      if (!selected && context.tick !== undefined) {
        q('[data-onset]').value = 1 + (context.tick - measure().start) / doc().ticksPerQuarter;
        q('[data-string]').value = context.string || 1;
        q('[data-duration]').value =
          Math.min(doc().ticksPerQuarter, measure().start + measure().duration - context.tick) /
          doc().ticksPerQuarter;
      }
      status(
        score.version === 1
          ? 'Cópia v2 para edição. Seu arquivo v1 permanece intacto até aplicar.'
          : 'Rascunho local; confira as revisões antes de aplicar.',
      );
      if (!dialog.open) dialog.showModal();
      q('[data-track]').focus();
    },
    destroy() {
      dialog.remove();
    },
  };
}
