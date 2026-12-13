import * as tf from '@tensorflow/tfjs';
import {
  BasicPitch,
  outputToNotesPoly,
  addPitchBendsToNoteEvents,
  noteFramesToTime,
} from '@spotify/basic-pitch';
let model = null;
self.onmessage = async ({ data }) => {
  try {
    await tf.setBackend('cpu');
    await tf.ready();
    if (!model) {
      self.postMessage({
        type: 'progress',
        progress: 0,
        message: 'Carregando o modelo local Basic Pitch…',
      });
      model = await tf.loadGraphModel('/MyGuitar/vendor/basic-pitch-model/model.json');
    }
    const pitch = new BasicPitch(model),
      frames = [],
      onsets = [],
      contours = [];
    tf.engine().startScope();
    try {
      await pitch.evaluateModel(
        data.samples,
        (f, o, c) => {
          frames.push(...f);
          onsets.push(...o);
          contours.push(...c);
        },
        (progress) =>
          self.postMessage({
            type: 'progress',
            progress,
            message: 'Analisando alturas e ataques…',
          }),
      );
    } finally {
      tf.engine().endScope();
    }
    const notes = noteFramesToTime(
      addPitchBendsToNoteEvents(
        contours,
        outputToNotesPoly(frames, onsets, data.threshold ?? 0.35, data.threshold ?? 0.35, 5),
      ),
    );
    self.postMessage({
      type: 'result',
      notes,
      model: 'Spotify Basic Pitch 1.0.1',
      sampleRate: 22050,
    });
  } catch (error) {
    self.postMessage({ type: 'error', message: error.message });
  }
};
