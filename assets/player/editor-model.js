import { parseScore } from './score.js';
import { upgradeV1 } from './score-v2.js';
const clone = (value) => structuredClone(value);
export function createScoreEditor(initial, { limit = 60 } = {}) {
  let document = initial.version === 1 ? upgradeV1(initial) : clone(initial.document || initial),
    past = [],
    future = [],
    revision = 0;
  const listeners = new Set();
  const publish = () => {
    revision++;
    for (const listener of listeners) listener();
  };
  function commit(next) {
    const valid = parseScore(next);
    past.push(document);
    past = past.slice(-limit);
    document = clone(valid.document);
    future = [];
    publish();
    return state();
  }
  const state = () => ({
    document: clone(document),
    canUndo: !!past.length,
    canRedo: !!future.length,
    revision,
  });
  const find = (trackId, voiceId) => {
    const track = document.tracks.find((t) => t.id === trackId),
      voice = track?.voices.find((v) => v.id === voiceId);
    if (!voice) throw Error('Pista/voz não encontrada.');
    return voice;
  };
  const unique = (prefix) => `${prefix}-${crypto.randomUUID()}`;
  return {
    state,
    subscribe(fn) {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
    replace(next) {
      return commit(clone(next));
    },
    editEvent(trackId, voiceId, eventId, patch) {
      find(trackId, voiceId);
      const next = clone(document),
        voice = next.tracks.find((t) => t.id === trackId).voices.find((v) => v.id === voiceId),
        event = voice.events.find((e) => e.id === eventId);
      if (!event) throw Error('Evento não encontrado.');
      Object.assign(event, clone(patch));
      if (patch.string !== undefined || patch.fret !== undefined || patch.techniques !== undefined)
        delete event.pitch;
      event.reviewed = true;
      delete event.unplayable;
      delete event.positionSuggested;
      return commit(next);
    },
    addEvent(trackId, voiceId, event) {
      find(trackId, voiceId);
      const next = clone(document);
      next.tracks
        .find((t) => t.id === trackId)
        .voices.find((v) => v.id === voiceId)
        .events.push({ ...clone(event), id: unique('note') });
      return commit(next);
    },
    deleteEvent(trackId, voiceId, eventId) {
      find(trackId, voiceId);
      const next = clone(document),
        voice = next.tracks.find((t) => t.id === trackId).voices.find((v) => v.id === voiceId);
      voice.events = voice.events.filter((e) => e.id !== eventId);
      for (const track of next.tracks)
        for (const v of track.voices)
          for (const e of v.events) {
            if (e.techniques?.tieFrom === eventId) delete e.techniques.tieFrom;
            if (e.techniques?.legato?.from === eventId) delete e.techniques.legato;
          }
      return commit(next);
    },
    addVoice(trackId, name = 'Nova voz') {
      const next = clone(document),
        track = next.tracks.find((t) => t.id === trackId);
      if (!track) throw Error('Pista não encontrada.');
      track.voices.push({ id: unique('voice'), name, events: [] });
      return commit(next);
    },
    copyMeasure(measureId, targetMeasureId) {
      const from = document.measures.find((m) => m.id === measureId),
        to = document.measures.find((m) => m.id === targetMeasureId);
      if (!from || !to) throw Error('Compasso não encontrado.');
      if (from.duration !== to.duration)
        throw Error('Copie para um compasso da mesma duração ou ajuste o compasso antes.');
      const next = clone(document),
        ids = new Map(),
        copies = [];
      for (const track of next.tracks)
        for (const voice of track.voices) {
          const events = voice.events
            .filter((e) => e.tick >= from.start && e.tick < from.start + from.duration)
            .map((e) => {
              const id = unique('copy');
              ids.set(e.id, id);
              return { ...clone(e), id, tick: to.start + e.tick - from.start };
            });
          copies.push({ voice, events });
        }
      for (const { voice, events } of copies) {
        voice.events = voice.events.filter(
          (e) => e.tick < to.start || e.tick >= to.start + to.duration,
        );
        for (const event of events) {
          if (event.techniques?.tieFrom) {
            if (ids.has(event.techniques.tieFrom))
              event.techniques.tieFrom = ids.get(event.techniques.tieFrom);
            else delete event.techniques.tieFrom;
          }
          if (event.techniques?.legato) {
            if (ids.has(event.techniques.legato.from))
              event.techniques.legato.from = ids.get(event.techniques.legato.from);
            else delete event.techniques.legato;
          }
          voice.events.push(event);
        }
      }
      return commit(next);
    },
    undo() {
      if (!past.length) return state();
      future.push(document);
      document = past.pop();
      publish();
      return state();
    },
    redo() {
      if (!future.length) return state();
      past.push(document);
      document = future.pop();
      publish();
      return state();
    },
    export() {
      return JSON.stringify(document, null, 2);
    },
  };
}
