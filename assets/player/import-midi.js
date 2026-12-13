export function readMIDI(
  bytes,
  { name = 'MIDI importado', tuning = [40, 45, 50, 55, 59, 64], capo = 0 } = {},
) {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  let at = 0;

  const need = (n) => {
    if (at + n > bytes.length) throw Error(`MIDI truncado no byte ${at}.`);
  };

  const u8 = () => {
      need(1);
      return bytes[at++];
    },
    u16 = () => {
      need(2);
      const n = view.getUint16(at);
      at += 2;
      return n;
    },
    u32 = () => {
      need(4);
      const n = view.getUint32(at);
      at += 4;
      return n;
    };

  const ascii = (n) => {
    need(n);
    const value = String.fromCharCode(...bytes.subarray(at, at + n));
    at += n;
    return value;
  };

  const vlq = () => {
    let value = 0;
    for (let i = 0; i < 4; i++) {
      const b = u8();
      value = (value << 7) | (b & 127);
      if (!(b & 128)) return value;
    }
    throw Error('VLQ MIDI acima de quatro bytes.');
  };

  if (ascii(4) !== 'MThd') throw Error('Cabeçalho MIDI ausente.');
  const header = u32(),
    format = u16(),
    trackCount = u16(),
    division = u16();

  if (
    header < 6 ||
    header > 1024 ||
    format > 1 ||
    trackCount > 256 ||
    division & 32768 ||
    division < 24 ||
    division > 9600
  )
    throw Error(
      'MIDI exige formato 0/1 e resolução PPQ entre 24 e 9600; SMPTE/formato 2 não são convertidos.',
    );

  at = 8 + header;
  const ppq = division,
    issues = [],
    parts = [],
    tempos = [],
    meters = [];
  let end = 1,
    total = 0,
    messages = 0;

  for (let trackIndex = 0; trackIndex < trackCount; trackIndex++) {
    if (ascii(4) !== 'MTrk') throw Error(`Bloco MIDI ${trackIndex} não é uma pista.`);
    const length = u32(),
      finish = at + length;
    if (finish > bytes.length) throw Error('Pista MIDI truncada.');

    let tick = 0,
      running = 0,
      trackName = `Pista ${trackIndex + 1}`;

    const channels = new Map();

    const channel = (n) => {
      if (!channels.has(n))
        channels.set(n, {
          channel: n,
          program: 0,
          notes: [],
          open: new Map(),
          sustain: false,
          deferred: [],
          bends: [],
          bendRange: 2,
          rpn: [127, 127],
        });
      return channels.get(n);
    };

    const close = (part, note, when) => {
      note.duration = Math.max(1, when - note.tick);
      part.notes.push(note);
    };

    while (at < finish) {
      if (++messages > 500000) throw Error('MIDI acima de 500.000 mensagens.');
      tick += vlq();
      end = Math.max(end, tick);
      let status = u8();

      if (status < 128) {
        if (!running) throw Error('Running status MIDI sem origem.');
        at--;
        status = running;
      } else if (status < 240) running = status;

      if (status === 255) {
        running = 0;
        const type = u8(),
          size = vlq();
        need(size);
        const data = bytes.subarray(at, at + size);
        at += size;

        if (type === 3) trackName = new TextDecoder().decode(data).slice(0, 150) || trackName;

        if (type === 81 && size === 3) {
          const micros = (data[0] << 16) | (data[1] << 8) | data[2];
          if (micros) tempos.push({ tick, bpm: 60000000 / micros });
        }

        if (type === 88 && size >= 2) meters.push({ tick, meter: [data[0], 2 ** data[1]] });

        if (type === 47) break;

        if ([6, 7].includes(type))
          issues.push({
            severity: 'review',
            tick,
            message: `Marcador MIDI: ${new TextDecoder().decode(data).slice(0, 150)}. A navegação precisa ser conferida.`,
          });

        continue;
      }

      if (status === 240 || status === 247) {
        running = 0;
        const size = vlq();
        need(size);
        at += size;
        continue;
      }

      if (status >= 240) throw Error(`Mensagem MIDI não suportada 0x${status.toString(16)}.`);

      const part = channel(status & 15),
        type = status >> 4,
        a = u8(),
        b = [12, 13].includes(type) ? 0 : u8();

      if (a > 127 || b > 127) throw Error('Byte de dados MIDI inválido.');

      if (type === 9 && b > 0) {
        const key = a,
          queue = part.open.get(key) || [];
        queue.push({
          id: `midi-${trackIndex}-${part.channel}-${++total}`,
          type: 'note',
          tick,
          pitch: key,
          velocity: Math.max(0.01, b / 127),
        });
        part.open.set(key, queue);
        if (total > 30000) throw Error('MIDI acima de 30.000 notas.');
      } else if (type === 8 || (type === 9 && b === 0)) {
        const queue = part.open.get(a),
          note = queue?.shift();
        if (note) {
          if (part.sustain) part.deferred.push(note);
          else close(part, note, tick);
        }
      } else if (type === 12) {
        if (part.notes.length || part.open.size)
          issues.push({
            severity: 'unsupported',
            tick,
            message:
              'Mudança de programa no decorrer da pista: o último timbre é usado nesta importação.',
          });
        part.program = a;
      } else if (type === 14)
        part.bends.push({ tick, semitones: ((((b << 7) | a) - 8192) / 8192) * part.bendRange });
      else if (type === 11) {
        if (a === 64) {
          part.sustain = b >= 64;
          if (!part.sustain) {
            for (const n of part.deferred) close(part, n, tick);
            part.deferred = [];
          }
        } else if (a === 101) part.rpn[0] = b;
        else if (a === 100) part.rpn[1] = b;
        else if (a === 6 && part.rpn[0] === 0 && part.rpn[1] === 0)
          part.bendRange = Math.min(24, b);
        else if (!issues.some((issue) => issue.controller === a && issue.channel === part.channel))
          issues.push({
            severity: 'unsupported',
            tick,
            controller: a,
            channel: part.channel,
            message: `Pista ${trackIndex + 1}, canal ${part.channel + 1}: controlador MIDI ${a}=${b} não convertido.`,
          });
      }
    }

    at = finish;

    for (const part of channels.values()) {
      for (const queue of part.open.values())
        for (const note of queue) {
          close(part, note, Math.max(tick, note.tick + ppq));
          issues.push({
            severity: 'review',
            eventId: note.id,
            tick: note.tick,
            message: 'Note Off ausente; nota encerrada no fim da pista.',
          });
        }

      for (const note of part.deferred) close(part, note, tick);

      if (part.notes.length)
        parts.push({
          ...part,
          name: trackName + (channels.size > 1 ? ` · canal ${part.channel + 1}` : ''),
          sourceTrack: trackIndex,
        });
    }
  }

  if (!parts.length) throw Error('O MIDI não contém notas executáveis.');

  end = Math.max(end, ...parts.flatMap((p) => p.notes.map((n) => n.tick + n.duration)));

  const unique = (items) => [
    ...new Map(items.sort((a, b) => a.tick - b.tick).map((item) => [item.tick, item])).values(),
  ];

  const cleanTempos = unique(tempos);
  if (!cleanTempos.length || cleanTempos[0].tick !== 0) cleanTempos.unshift({ tick: 0, bpm: 120 });

  const cleanMeters = unique(meters);
  if (!cleanMeters.length || cleanMeters[0].tick !== 0)
    cleanMeters.unshift({ tick: 0, meter: [4, 4] });

  const measures = [];
  let cursor = 0;

  while (cursor < end) {
    const current = cleanMeters.filter((m) => m.tick <= cursor).at(-1),
      length = (ppq * 4 * current.meter[0]) / current.meter[1],
      next = cleanMeters.find((m) => m.tick > cursor)?.tick ?? end,
      duration = Math.min(length, next - cursor, end - cursor);
    if (!Number.isInteger(duration) || duration < 1)
      throw Error('Compasso MIDI não representável nesta resolução.');
    measures.push({
      id: `bar${measures.length + 1}`,
      start: cursor,
      duration,
      meter: current.meter,
      ...(duration !== length ? { free: true } : {}),
    });
    cursor += duration;
  }

  const instruments = [],
    tracks = [];

  for (const [index, part] of parts.entries()) {
    const id = `track${index + 1}`,
      percussion = part.channel === 9,
      bass = part.program >= 32 && part.program <= 39;

    const type = percussion
      ? 'percussion'
      : bass
        ? 'bass'
        : part.program === 24
          ? 'nylon'
          : part.program >= 26 && part.program <= 31
            ? 'electric'
            : 'acoustic';

    const instrument = {
      id: `instrument${index + 1}`,
      name: part.name,
      type,
      tuning: percussion ? [] : bass ? [28, 33, 38, 43] : [...tuning],
      capo: percussion || bass ? 0 : capo,
      frets: 24,
    };
    instruments.push(instrument);

    if (!percussion && !(part.program >= 24 && part.program <= 39))
      issues.push({
        severity: 'adaptation',
        trackId: id,
        message: `Programa MIDI ${part.program + 1} foi destinado a um instrumento de cordas para revisão. Isso é adaptação, não identificação da digitação original.`,
      });

    const events = [];

    for (const note of part.notes) {
      if (percussion) {
        const stroke = [35, 36].includes(note.pitch)
          ? 'kick'
          : [38, 40].includes(note.pitch)
            ? 'snare'
            : [42, 44, 46].includes(note.pitch)
              ? 'hat'
              : null;

        if (stroke)
          events.push({
            id: note.id,
            type: 'percussion',
            tick: note.tick,
            duration: note.duration,
            stroke,
            velocity: note.velocity,
            muteStrings: [],
          });
        else
          issues.push({
            severity: 'unsupported',
            trackId: id,
            eventId: note.id,
            tick: note.tick,
            message: `Percussão GM ${note.pitch} não possui timbre correspondente e não foi executada.`,
          });
      } else {
        const before = part.bends.filter((b) => b.tick <= note.tick).at(-1)?.semitones ?? 0;

        const points = [
          { offset: 0, semitones: before },
          ...part.bends
            .filter((b) => b.tick > note.tick && b.tick < note.tick + note.duration)
            .map((b) => ({ offset: b.tick - note.tick, semitones: b.semitones })),
        ];

        // Position solving uses the unbent fundamental; sounding pitch/curves stay explicit.

        events.push({
          ...note,
          pitch: note.pitch + before,
          ...(points.some((p) => Math.abs(p.semitones) > 0.001)
            ? { techniques: { bend: points } }
            : {}),
        });
      }
    }

    if (events.length)
      tracks.push({
        id,
        name: part.name,
        instrumentId: instrument.id,
        role: percussion ? 'percussion' : bass ? 'bass' : 'other',
        voices: [{ id: 'voice1', events }],
      });
  }

  const document = {
    format: 'myguitar-score',
    version: 2,
    title: name.replace(/\.[^.]+$/, ''),
    ticksPerQuarter: ppq,
    duration: end,
    instruments,
    tracks,
    tempos: cleanTempos.filter((t) => t.tick < end),
    measures,
    provenance: {
      format: 'MIDI',
      tracks: parts.map((p) => ({
        sourceTrack: p.sourceTrack,
        channel: p.channel + 1,
        program: p.program + 1,
      })),
      notice: 'MIDI não informa necessariamente cordas, casas ou vozes notadas.',
    },
    review: issues,
  };

  return { document, issues };
}
