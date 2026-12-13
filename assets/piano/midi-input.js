// Only one explicitly selected input is listened to. No MIDI output or SysEx.
export function createMidiInput({
  requestAccess = globalThis.navigator?.requestMIDIAccess?.bind(globalThis.navigator),
  onState = () => {},
  onNote = () => {},
  onRelease = () => {},
  onPedal = () => {},
} = {}) {
  let access = null,
    port = null,
    generation = 0,
    preferred = '',
    pending = false;
  let status = requestAccess ? 'idle' : 'unsupported',
    error = '';
  const held = new Map(),
    pedals = new Set();
  const devices = () => [...(access?.inputs.values() || [])].filter((p) => p.state === 'connected');
  const state = () => ({
    status,
    error,
    deviceId: port?.id || '',
    devices: devices().map((p) => ({ id: p.id, name: p.name || 'Teclado MIDI' })),
  });
  const publish = () => onState(state());
  function reset(channel) {
    for (const [owner, note] of held) {
      if (channel !== undefined && note.channel !== channel) continue;
      held.delete(owner);
      onRelease({ owner, pitch: note.pitch });
    }
    if (channel === undefined) pedals.clear();
    else pedals.delete(channel);
    onPedal(!!pedals.size);
  }
  function message(event) {
    const [statusByte, pitch, velocity] = event.data || [];
    if (!Number.isInteger(statusByte)) return;
    const type = statusByte & 0xf0,
      channel = statusByte & 0x0f;
    const owner = `midi:${port?.id}:${channel}:${pitch}`;
    if (
      (type === 0x90 || type === 0x80) &&
      pitch >= 0 &&
      pitch <= 127 &&
      velocity >= 0 &&
      velocity <= 127
    ) {
      if (type === 0x90 && velocity > 0) {
        if (held.has(owner)) return;
        held.set(owner, { pitch, channel });
        onNote({ owner, pitch, velocity: velocity / 127 });
      } else if (held.delete(owner)) onRelease({ owner, pitch });
    } else if (type === 0xb0) {
      if (pitch === 64) {
        if (velocity >= 64) pedals.add(channel);
        else pedals.delete(channel);
        onPedal(!!pedals.size);
      } else if ([120, 123].includes(pitch)) reset(channel);
      else if (pitch === 121) {
        pedals.delete(channel);
        onPedal(!!pedals.size);
      }
    }
  }
  function detach() {
    const previous = port;
    port = null;
    previous?.removeEventListener('midimessage', message);
    reset();
    void previous?.close().catch(() => {});
  }
  async function refresh() {
    const choices = devices();
    const next = choices.find((p) => p.id === preferred) || choices[0] || null;
    if (next === port) {
      if (!next) {
        status = 'empty';
        error = '';
      }
      publish();
      return;
    }
    const token = ++generation;
    detach();
    error = '';
    if (!next) {
      status = 'empty';
      publish();
      return;
    }
    port = next;
    status = 'connecting';
    publish();
    try {
      await next.open();
      if (token !== generation || port !== next) return;
      next.addEventListener('midimessage', message);
      status = 'connected';
    } catch {
      if (token !== generation) return;
      detach();
      status = 'error';
      error = 'Não foi possível abrir este teclado MIDI. Tente conectar novamente.';
    }
    publish();
  }
  return {
    state,
    async connect() {
      if (!requestAccess || pending) {
        publish();
        return;
      }
      const requestToken = {};
      pending = requestToken;
      const token = ++generation;
      status = 'connecting';
      error = '';
      publish();
      try {
        const granted = await requestAccess({ sysex: false });
        if (token !== generation) return;
        access?.removeEventListener('statechange', refresh);
        access = granted;
        access.addEventListener('statechange', refresh);
        await refresh();
      } catch (cause) {
        if (token !== generation) return;
        status = 'error';
        error =
          cause?.name === 'NotAllowedError'
            ? 'Acesso MIDI não autorizado. Libere o MIDI no navegador e tente novamente.'
            : 'MIDI não está disponível. Use um navegador compatível em HTTPS ou localhost.';
        publish();
      } finally {
        if (pending === requestToken) pending = false;
      }
    },
    select(id) {
      preferred = id;
      return refresh();
    },
    reset: () => reset(),
    disconnect() {
      generation++;
      pending = false;
      access?.removeEventListener('statechange', refresh);
      access = null;
      detach();
      status = requestAccess ? 'idle' : 'unsupported';
      error = '';
      publish();
    },
  };
}
