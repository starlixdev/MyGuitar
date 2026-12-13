import { parsePianoScore, PIANO_MIN, PIANO_MAX } from './score.js';

// The SMF framing follows the existing local importer. Piano notes are never
// converted to strings, frets, octave substitutions or GM guitar instruments.
export function parsePianoMIDI(input, { name = 'MIDI importado' } = {}) {
  const bytes =
    input instanceof Uint8Array
      ? input
      : input instanceof ArrayBuffer
        ? new Uint8Array(input)
        : Uint8Array.from(input);
  if (bytes.length > 8_000_000) throw Error('MIDI: limite de 8 MB.');
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  let at = 0,
    limit = bytes.length;
  const need = (n) => {
    if (!Number.isInteger(n) || n < 0 || at + n > limit)
      throw Error('MIDI truncado no byte ' + at + '.');
  };
  const u8 = () => {
    need(1);
    return bytes[at++];
  };
  const u16 = () => {
    need(2);
    const value = view.getUint16(at);
    at += 2;
    return value;
  };
  const u32 = () => {
    need(4);
    const value = view.getUint32(at);
    at += 4;
    return value;
  };
  const ascii = (n) => {
    need(n);
    let value = '';
    for (let i = 0; i < n; i++) value += String.fromCharCode(bytes[at++]);
    return value;
  };
  const vlq = () => {
    let value = 0;
    for (let i = 0; i < 4; i++) {
      const b = u8();
      value = value * 128 + (b & 127);
      if (!(b & 128)) return value;
    }
    throw Error('VLQ MIDI acima de quatro bytes.');
  };
  if (ascii(4) !== 'MThd') throw Error('Cabeçalho MIDI ausente.');
  const header = u32();
  if (header < 6 || header > 1024) throw Error('Cabeçalho MIDI inválido.');
  const format = u16(),
    count = u16(),
    ppq = u16();
  if (format > 1)
    throw Error(
      'MIDI formato 2 possui sequências independentes e não é suportado. Use formato 0 ou 1.',
    );
  if (!count || count > 256 || (format === 0 && count !== 1))
    throw Error('MIDI: número de pistas inválido (limite 256).');
  if (ppq & 32768)
    throw Error('MIDI com relógio SMPTE não é suportado. Exporte com resolução PPQ.');
  if (!ppq) throw Error('Resolução MIDI PPQ inválida.');
  need(header - 6);
  at += header - 6;
  const raw = [],
    metadata = [],
    tempos = [],
    meters = [],
    issues = [],
    controls = [];
  let messages = 0,
    serial = 0,
    globalEnd = 1;
  for (let index = 0; index < count; index++) {
    limit = bytes.length;
    if (ascii(4) !== 'MTrk') throw Error('Bloco MIDI ' + (index + 1) + ' não é uma pista.');
    const size = u32(),
      finish = at + size;
    if (finish > bytes.length) throw Error('Pista MIDI truncada.');
    limit = finish;
    const track = {
      id: 'midi-track-' + index,
      name: 'Pista ' + (index + 1),
      sourceTrack: index,
      channels: [],
      programs: [],
      volume: 1,
      muted: false,
      solo: false,
      end: 0,
    };
    let tick = 0,
      running = 0;
    while (at < finish) {
      if (++messages > 500000) throw Error('MIDI acima de 500.000 mensagens.');
      tick += vlq();
      if (!Number.isSafeInteger(tick)) throw Error('Posição MIDI fora do limite.');
      globalEnd = Math.max(globalEnd, tick);
      let status = u8();
      if (status < 128) {
        if (!running) throw Error('Running status MIDI sem origem.');
        at--;
        status = running;
      } else if (status < 240) running = status;
      if (status === 255) {
        running = 0;
        const type = u8(),
          length = vlq();
        need(length);
        const data = bytes.subarray(at, at + length);
        at += length;
        if (type === 3)
          track.name = new TextDecoder().decode(data).slice(0, 180).trim() || track.name;
        else if (type === 81) {
          if (length !== 3) throw Error('Evento MIDI de andamento inválido.');
          const micros = (data[0] << 16) | (data[1] << 8) | data[2];
          if (!micros) throw Error('Andamento MIDI zero é inválido.');
          tempos.push({ tick, bpm: 60000000 / micros, serial: serial++ });
        } else if (type === 88) {
          if (length < 2 || !data[0] || data[1] > 7)
            throw Error('Fórmula de compasso MIDI inválida.');
          meters.push({ tick, meter: [data[0], 2 ** data[1]], serial: serial++ });
        } else if (type === 47) {
          if (length !== 0) throw Error('Fim de pista MIDI inválido.');
          break;
        }
        continue;
      }
      if (status === 240 || status === 247) {
        running = 0;
        const length = vlq();
        need(length);
        at += length;
        continue;
      }
      if (status >= 240) throw Error('Mensagem MIDI não suportada 0x' + status.toString(16) + '.');
      const channel = status & 15,
        type = status >> 4,
        a = u8(),
        b = [12, 13].includes(type) ? 0 : u8();
      if (a > 127 || b > 127) throw Error('Byte de dados MIDI inválido.');
      if (!track.channels.includes(channel)) track.channels.push(channel);
      if (type === 12 && !track.programs.includes(a)) track.programs.push(a);
      raw.push({
        tick,
        type,
        channel,
        a,
        b,
        trackId: track.id,
        sourceTrack: index,
        serial: serial++,
      });
    }
    track.end = tick;
    metadata.push(track);
    at = finish;
  }
  raw.sort((a, b) => a.tick - b.tick || a.serial - b.serial);
  const channels = Array.from({ length: 16 }, () => ({
    pedal: false,
    program: 0,
    open: new Map(),
    deferred: [],
  }));
  const notes = [];
  const issueKeys = new Set();
  const issue = (key, message, extra = {}) => {
    if (!issueKeys.has(key)) {
      issueKeys.add(key);
      issues.push({ severity: 'review', message, ...extra });
    }
  };
  const finishNote = (note, tick) => {
    note.end = Math.max(note.keyEnd, tick);
  };
  const keyOff = (channel, note, tick, immediate = false) => {
    note.keyEnd = Math.max(note.tick, tick);
    if (channel.pedal && !immediate) channel.deferred.push(note);
    else finishNote(note, tick);
  };
  for (const event of raw) {
    const channel = channels[event.channel];
    if (event.type === 9 && event.b > 0) {
      if (notes.length >= 60000) throw Error('MIDI acima de 60.000 notas.');
      const note = {
        id: 'midi-note-' + notes.length,
        trackId: event.trackId,
        channel: event.channel,
        program: channel.program,
        pitch: event.a,
        tick: event.tick,
        keyEnd: null,
        end: null,
        velocity: event.b / 127,
      };
      const queue = channel.open.get(note.pitch) || [];
      queue.push(note);
      channel.open.set(note.pitch, queue);
      notes.push(note);
      if (event.channel === 9)
        issue(
          'percussion',
          'O canal MIDI 10 contém percussão GM. Suas alturas foram preservadas; executá-las no piano é uma adaptação explícita.',
          { channel: 9 },
        );
    } else if (event.type === 8 || (event.type === 9 && !event.b)) {
      const queue = channel.open.get(event.a),
        note = queue?.shift();
      if (note) keyOff(channel, note, event.tick);
      if (queue && !queue.length) channel.open.delete(event.a);
    } else if (event.type === 12) channel.program = event.a;
    else if (event.type === 11) {
      if (controls.length >= 100000) throw Error('MIDI acima de 100.000 eventos de controle.');
      controls.push({
        tick: event.tick,
        channel: event.channel,
        trackId: event.trackId,
        controller: event.a,
        value: event.b,
      });
      if (event.a === 64) {
        channel.pedal = event.b >= 64;
        if (!channel.pedal) {
          for (const note of channel.deferred) finishNote(note, event.tick);
          channel.deferred = [];
        }
      } else if (event.a === 120 || event.a === 123) {
        for (const queue of channel.open.values())
          for (const note of queue) keyOff(channel, note, event.tick, event.a === 120);
        channel.open.clear();
        if (event.a === 120) {
          for (const note of channel.deferred) finishNote(note, event.tick);
          channel.deferred = [];
        }
      } else if (event.a === 121) {
        channel.pedal = false;
        for (const note of channel.deferred) finishNote(note, event.tick);
        channel.deferred = [];
      } else if (![0, 32].includes(event.a))
        issue(
          'cc-' + event.a + '-' + event.channel,
          'Controlador MIDI ' + event.a + ' preservado nos dados, sem efeito no timbre de piano.',
          { channel: event.channel, controller: event.a },
        );
    } else if (event.type === 14 && (event.a !== 0 || event.b !== 64))
      issue(
        'bend-' + event.channel,
        'Pitch bend MIDI preservado no arquivo original, sem aplicação às alturas do piano.',
        { channel: event.channel },
      );
    else if ([10, 13].includes(event.type))
      issue('pressure-' + event.channel, 'Aftertouch MIDI não modifica o timbre de piano.', {
        channel: event.channel,
      });
  }
  if (!notes.length) throw Error('O MIDI não contém notas.');
  for (const channel of channels) {
    for (const queue of channel.open.values())
      for (const note of queue) {
        const track = metadata[note.trackId.split('-').at(-1)];
        keyOff(channel, note, Math.max(note.tick, track.end));
        issue('missing-off', 'Há notas sem Note Off; foram encerradas no fim de suas pistas.');
      }
    for (const note of channel.deferred) finishNote(note, globalEnd);
  }
  const unique = (items, fallback) => {
    const values = [
      ...new Map(
        items
          .sort((a, b) => a.tick - b.tick || a.serial - b.serial)
          .map(({ serial, ...item }) => [item.tick, item]),
      ).values(),
    ];
    if (!values.length || values[0].tick !== 0) values.unshift(fallback);
    return values;
  };
  const cleanTempos = unique(tempos, { tick: 0, bpm: 120 });
  const cleanMeters = unique(meters, { tick: 0, meter: [4, 4] });
  const outside = notes.filter((note) => note.pitch < PIANO_MIN || note.pitch > PIANO_MAX);
  if (outside.length)
    issue(
      'range',
      outside.length +
        ' nota(s) fora de A0–C8 (MIDI 21–108). As alturas permanecem no arquivo; a execução deve informar a limitação.',
      { count: outside.length },
    );
  const used = new Set(notes.map((note) => note.trackId));
  const tracks = metadata
    .filter((track) => used.has(track.id))
    .map(({ end, ...track }) => ({
      ...track,
      percussion: track.channels.length === 1 && track.channels[0] === 9,
    }));
  return parsePianoScore({
    format: 'myguitar-piano',
    version: 1,
    kind: 'piano',
    title: name.replace(/\.[^.]+$/, '').slice(0, 180) || 'MIDI importado',
    ppq,
    ticksPerQuarter: ppq,
    duration: globalEnd,
    tempos: cleanTempos,
    meters: cleanMeters,
    tracks,
    notes,
    controls,
    sections: [],
    issues,
    source: {
      format: 'MIDI',
      smfFormat: format,
      tracks: count,
      notice: 'Execução ao piano; programas e percussão do arquivo não constituem um arranjo fiel.',
    },
  });
}
