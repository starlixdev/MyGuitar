import { t as e } from './rolldown-runtime-DK3Fl9T5.js';
import { t } from './msg-Dfvzj6n2.js';
import { n } from './music-B3Lp4KF_.js';
import { c as r } from './notes-B0u1JHH8.js';
function i(e) {
  return typeof location < `u` ? new URLSearchParams(location.search).get(e) : null;
}
function a(e, t, n) {
  let r = i(e),
    a = r === null || r === `` ? NaN : Number(r);
  return Number.isFinite(a) ? Math.max(t, Math.min(n, a)) : null;
}
function o(e, t) {
  let n = [...e, ...t],
    r = (e, t) => {
      let r = (e - 1) * 16;
      for (let e = 0; e < 16; e++) n[r + e] = t[e] ?? `-`;
    };
  (r(3, {
    0: `4:7 3:5 2:6`,
    2: `4:5p 2:5p`,
    4: `.`,
    6: `4:5 3:5 2:5`,
    12: `3:5~ 2:5~`,
    14: `3:/10 2:/10`,
  }),
    r(4, { 2: `3:9 2:8`, 4: `.`, 6: `3:9 2:8v` }),
    (n[111] = `5:5/7~`),
    (n[112] = `-`),
    (n[174] = `. 3:5`),
    r(12, {
      0: `3:5p`,
      2: `4:5`,
      3: `4:7h`,
      4: `4:5p`,
      6: `5:5`,
      7: `5:7h`,
      8: `5:5p`,
      10: `5:3~`,
      12: `.`,
    }),
    r(13, {
      6: `x3:7~`,
      7: `x2:8`,
      8: `2:10`,
      9: `2:8p`,
      10: `3:10`,
      11: `2:8`,
      12: `3:10`,
      14: `3:7v`,
    }),
    r(14, { 2: `. 2:8~`, 4: `.`, 6: `3:7`, 8: `2:8~`, 10: `.`, 12: `x3:7 x2:8`, 14: `3:7/9` }));
  let i = [`1:8`, `2:10`, `2:8p`, `3:9`];
  return (
    n.splice(224, 16, `2:8`, `2:10h`, `2:8p`, `3:9`, ...i, ...i, ...i),
    r(16, {
      0: `1:8`,
      1: `2:10`,
      2: `2:8p`,
      3: `3:9`,
      4: `1:8`,
      5: `2:10`,
      6: `2:8p`,
      8: `x3:9`,
      10: `x3:9~`,
      12: `x3:9`,
      14: `.`,
    }),
    (n[263] = `3:10p`),
    r(18, { 0: `3:12>`, 1: `3:V`, 4: `.`, 12: `4:10`, 14: `3:9` }),
    r(19, {
      0: `2:10v`,
      4: `3:0~`,
      6: `4:10`,
      7: `3:9`,
      8: `2:11`,
      12: `x3:9 x2:11`,
      14: `x3:9~ x2:11~`,
    }),
    r(20, {
      0: `. 2:11B13`,
      4: `1:12`,
      6: `2:11pb13`,
      8: `2:b11`,
      10: `1:10>`,
      12: `. x3:10`,
      14: `x3:10~`,
    }),
    n
  );
}
var s = (() => {
  let e = `R ~ g g R R - R`,
    t = `~ ~ ~ R 5, 6, 4 3`,
    n = `~ ~ ~ R 5, 6, R 7,`,
    r = `5 ~ g R ~ ~ b7, 5,`,
    i = `R ~ g R ~ ~ 6, R`,
    a = `R ~ g R R ~ b7, 5,`;
  return [
    e,
    t,
    r,
    i,
    e,
    t,
    r,
    i,
    `R ~ g g R ~ g g`,
    `R ~ 7, R ~ ~ 5, 6,`,
    `R ~ g R ~ ~ b7, 5,`,
    i,
    `R ~ g g R b7, - b6,`,
    n,
    a,
    `R ~ g R ~ R 6, R`,
    `R ~ g R R b7, - b6,`,
    n,
    a,
    i,
  ]
    .flatMap((e) => e.split(` `).flatMap((e) => [e, e === `-` || e === `g` ? `-` : `~`]))
    .join(` `);
})();
function c(e) {
  let t = [
      `chhhhhhh`,
      `hhhhhoho`,
      `rhhhhhhh`,
      `hrhhhoho`,
      `hhhhrhhr`,
      `hhhhhoho`,
      `hhhrhhhh`,
      `hr......`,
      `crhhhhho`,
      `hhhhhhhh`,
      `chhohrhh`,
      `chhohhhr`,
      `rhhhhoho`,
      `hhhhhrho`,
      `hhhhhchh`,
      `hhhhrohh`,
      `chhhhhro`,
      `hhhhrhho`,
      `hohohoho`,
      `hrhhhohr`,
    ],
    n = {};
  for (let [e, r] of Object.entries({ h: `hatClosed`, o: `hatOpen`, r: `ride`, c: `crash` }))
    n[r] = t
      .join(``)
      .split(``)
      .map((t) => (t === e ? (e === `c` ? `X.` : `x.`) : `..`))
      .join(``);
  let r = Array(20).fill(`.... x... .... x...`);
  ((r[7] = `.... x... .... ....`),
    (r[15] = `.... x... ..g. x.x.`),
    (r[19] = `..g. ..x. x.x. x.x.`));
  let i = [
      `x... .... x... ..x.`,
      `.... ..x. x... ....`,
      `x... ..x. .... ..x.`,
      `x... ..x. .... ..x.`,
      `x... .... x... ..x.`,
      `.... ..x. x... ....`,
      `x... ..x. .... ....`,
      `x... .... x... ....`,
      `x... ..x. x... ..x.`,
      `.... ..x. x... ....`,
      `x... ..x. .... ....`,
      `x... ..x. .... ....`,
      `x... ..x. x... ..x.`,
      `.... ..x. x... ....`,
      `x... ..x. ..x. ..x.`,
      `x... .... x... ....`,
      `x... ..x. ..x. ..x.`,
      `x... ..x. ..x. ..x.`,
      `x... ..x. ..x. ..x.`,
      `x... .... .... ....`,
    ],
    a = `................`,
    o = (e) => a.repeat(7) + e.replace(/ /g, ``) + a.repeat(12);
  return (
    (n.kick = i.join(``).replace(/ /g, ``)),
    (n.snare = r.join(``).replace(/ /g, ``)),
    (n.tomHigh = o(`..x. ...x x... ....`)),
    (n.tomLow = o(`.... .... ..x. x.x.`)),
    (n.hatPedal = o(`x... x... x... x...`)),
    {
      id: `sultans-of-swing-drums-2`,
      name: e,
      kit: `rock`,
      meter: { beats: 4, unit: 4 },
      stepsPerBeat: 4,
      bars: 20,
      tracks: n,
      defaultBpm: 149,
    }
  );
}
var l = JSON.parse(
  `{"progressions":[{"id":"sweet-child-solo","name":"Sweet Child O' Mine Solo (Special Edition) (Guns N' Roses)","bars":["D5 Em/B","C","B5","Am","Em/B","C","B5","Am","Em/B","C","B5","Am","Em/B","C","B5","A5","A5 A","Emadd9","G5","A5","C5 Gsus2","Emadd9","G5","A5","C5 Gsus2","Emadd9","G5","A5","C5 Gsus2","Emadd9","G5","A5","C5 Gsus2","G"],"song":{"key":"Em","bpm":120,"pattern":{"kind":"pick","id":"sweet-child-solo:p0"},"drums":"pop","heldTops":false,"capo":0,"tuning":[39,44,49,54,58,63],"voicings":{"D5":{"root":"D","quality":"5","frets":[null,null,0,2,3,null],"fingers":[null,null,null,1,2,null]},"Em/B":{"root":"E","quality":"min","frets":[null,2,2,0,0,0],"fingers":[null,1,1,null,null,null],"barre":{"fret":2,"from":1,"to":2},"bass":"B"},"C":{"root":"C","quality":"maj","frets":[null,3,2,0,1,0],"fingers":[null,3,2,null,1,null]},"B5":{"root":"B","quality":"5","frets":[null,2,4,4,null,null],"fingers":[null,1,3,4,null,null]},"Am":{"root":"A","quality":"min","frets":[null,0,2,2,1,0],"fingers":[null,null,2,3,1,null]},"A5":{"root":"A","quality":"5","frets":[null,0,2,2,null,null],"fingers":[null,null,1,1,null,null],"barre":{"fret":2,"from":2,"to":3}},"A":{"root":"A","quality":"maj","frets":[null,0,2,2,2,0],"fingers":[null,null,1,1,1,null],"barre":{"fret":2,"from":2,"to":4}},"Emadd9":{"root":"E","quality":"min","frets":[0,2,4,0,0,0],"fingers":[null,1,3,null,null,null]},"G5":{"root":"G","quality":"5","frets":[3,5,5,null,null,null],"fingers":[1,3,4,null,null,null]},"C5":{"root":"C","quality":"5","frets":[null,3,5,5,null,null],"fingers":[null,1,3,4,null,null]},"Gsus2":{"root":"G","quality":"sus2","frets":[3,0,0,0,3,3],"fingers":[1,null,null,null,2,2],"barre":{"fret":3,"from":4,"to":5}},"G":{"root":"G","quality":"maj","frets":[3,2,0,0,0,3],"fingers":[2,1,null,null,null,3]}},"barPatterns":[{"kind":"pick","id":"sweet-child-solo:p0"},{"kind":"pick","id":"sweet-child-solo:p0"},{"kind":"pick","id":"sweet-child-solo:p4"},{"kind":"pick","id":"sweet-child-solo:p8"},{"kind":"pick","id":"sweet-child-solo:p12"},{"kind":"pick","id":"sweet-child-solo:p16"},{"kind":"pick","id":"sweet-child-solo:p16"},{"kind":"pick","id":"sweet-child-solo:p16"},{"kind":"pick","id":"sweet-child-solo:p20"},{"kind":"pick","id":"sweet-child-solo:p20"},{"kind":"pick","id":"sweet-child-solo:p20"},{"kind":"pick","id":"sweet-child-solo:p20"},{"kind":"pick","id":"sweet-child-solo:p20"},{"kind":"pick","id":"sweet-child-solo:p20"},{"kind":"pick","id":"sweet-child-solo:p20"},{"kind":"pick","id":"sweet-child-solo:p24"},{"kind":"pick","id":"sweet-child-solo:p28"},{"kind":"pick","id":"sweet-child-solo:p32"},{"kind":"pick","id":"sweet-child-solo:p32"},{"kind":"pick","id":"sweet-child-solo:p32"},{"kind":"pick","id":"sweet-child-solo:p32"},{"kind":"pick","id":"sweet-child-solo:p32"},{"kind":"pick","id":"sweet-child-solo:p32"},{"kind":"pick","id":"sweet-child-solo:p32"},{"kind":"pick","id":"sweet-child-solo:p36"},{"kind":"pick","id":"sweet-child-solo:p36"},{"kind":"pick","id":"sweet-child-solo:p36"},{"kind":"pick","id":"sweet-child-solo:p36"},{"kind":"pick","id":"sweet-child-solo:p40"},{"kind":"pick","id":"sweet-child-solo:p44"},{"kind":"pick","id":"sweet-child-solo:p48"},{"kind":"pick","id":"sweet-child-solo:p48"},{"kind":"pick","id":"sweet-child-solo:p52"},{"kind":"pick","id":"sweet-child-solo:p56"}],"barPatternStart":[0,0,2,3,4,5,5,5,8,8,8,8,8,8,8,15,16,17,17,17,17,17,17,17,24,24,24,24,28,29,30,30,32,33],"bass":"sweet-child-solo:bass","drumPart":"sweet-child-solo:drums","strings":{"off":true},"bassVolume":0.33,"drumVolume":0.84,"band":true,"wah":{"bars":[[18,25],[28,34]],"follow":2,"sweep":0.5,"back":0.5,"rest":0.5,"focus":6,"level":[[0.01,0.3],[0.125,0.1],[0.25,1],[0.375,2.6],[0.5,2.9],[0.625,2],[0.75,0.7],[0.875,0]]},"instrument":"electric","preset":"classic-rock","guitar":"lp-neck","amp":{"gain":1,"tone":0.35,"level":0.5},"eq":{"low":1,"mid":4,"high":6},"reverb":{"mix":0.25,"type":"hall"},"rig":{"post":[{"type":"peaking","hz":241,"q":1.2,"db":6},{"type":"peaking","hz":802,"q":1.2,"db":-6},{"type":"peaking","hz":1200,"q":1.2,"db":-6},{"type":"lowpass","hz":3000,"q":1},{"type":"lowpass","hz":12000,"q":0.5}]},"delay":{"mix":0.25,"timeMs":350,"feedback":0.25},"group":"Sweet Child O' Mine Solo (Special Edition) (Guns N' Roses)","partners":["sweet-child-solo:g2","sweet-child-solo:g3","sweet-child-solo:g4"],"partName":"Gtr 1","added":"2026-12-03","handShapes":true}},{"id":"sweet-child-solo:g2","name":"Sweet Child O' Mine Solo (Special Edition) (Guns N' Roses)","bars":["D5 Em/B","C","B5","Am","Em/B","C","B5","Am","Em/B","C","B5","Am","Em/B","C","B5","A5","A5 A","Emadd9","G5","A5","C5 Gsus2","Emadd9","G5","A5","C5 Gsus2","Emadd9","G5","A5","C5 Gsus2","Emadd9","G5","A5","C5 Gsus2","G"],"song":{"key":"Em","bpm":120,"pattern":{"kind":"pick","id":"sweet-child-solo:p1"},"drums":"pop","heldTops":false,"capo":0,"tuning":[39,44,49,54,58,63],"voicings":{"D5":{"root":"D","quality":"5","frets":[null,null,0,2,3,null],"fingers":[null,null,null,1,2,null]},"Em/B":{"root":"E","quality":"min","frets":[null,2,2,0,0,0],"fingers":[null,1,1,null,null,null],"barre":{"fret":2,"from":1,"to":2},"bass":"B"},"C":{"root":"C","quality":"maj","frets":[null,3,2,0,1,0],"fingers":[null,3,2,null,1,null]},"B5":{"root":"B","quality":"5","frets":[null,2,4,4,null,null],"fingers":[null,1,3,4,null,null]},"Am":{"root":"A","quality":"min","frets":[null,0,2,2,1,0],"fingers":[null,null,2,3,1,null]},"A5":{"root":"A","quality":"5","frets":[null,0,2,2,null,null],"fingers":[null,null,1,1,null,null],"barre":{"fret":2,"from":2,"to":3}},"A":{"root":"A","quality":"maj","frets":[null,0,2,2,2,0],"fingers":[null,null,1,1,1,null],"barre":{"fret":2,"from":2,"to":4}},"Emadd9":{"root":"E","quality":"min","frets":[0,2,4,0,0,0],"fingers":[null,1,3,null,null,null]},"G5":{"root":"G","quality":"5","frets":[3,5,5,null,null,null],"fingers":[1,3,4,null,null,null]},"C5":{"root":"C","quality":"5","frets":[null,3,5,5,null,null],"fingers":[null,1,3,4,null,null]},"Gsus2":{"root":"G","quality":"sus2","frets":[3,0,0,0,3,3],"fingers":[1,null,null,null,2,2],"barre":{"fret":3,"from":4,"to":5}},"G":{"root":"G","quality":"maj","frets":[3,2,0,0,0,3],"fingers":[2,1,null,null,null,3]}},"barPatterns":[{"kind":"pick","id":"sweet-child-solo:p1"},{"kind":"pick","id":"sweet-child-solo:p1"},{"kind":"pick","id":"sweet-child-solo:p5"},{"kind":"pick","id":"sweet-child-solo:p9"},{"kind":"pick","id":"sweet-child-solo:p13"},{"kind":"pick","id":"sweet-child-solo:p17"},{"kind":"pick","id":"sweet-child-solo:p17"},{"kind":"pick","id":"sweet-child-solo:p17"},{"kind":"pick","id":"sweet-child-solo:p21"},{"kind":"pick","id":"sweet-child-solo:p21"},{"kind":"pick","id":"sweet-child-solo:p21"},{"kind":"pick","id":"sweet-child-solo:p21"},{"kind":"pick","id":"sweet-child-solo:p21"},{"kind":"pick","id":"sweet-child-solo:p21"},{"kind":"pick","id":"sweet-child-solo:p21"},{"kind":"pick","id":"sweet-child-solo:p25"},{"kind":"pick","id":"sweet-child-solo:p29"},{"kind":"pick","id":"sweet-child-solo:p33"},{"kind":"pick","id":"sweet-child-solo:p33"},{"kind":"pick","id":"sweet-child-solo:p33"},{"kind":"pick","id":"sweet-child-solo:p33"},{"kind":"pick","id":"sweet-child-solo:p33"},{"kind":"pick","id":"sweet-child-solo:p33"},{"kind":"pick","id":"sweet-child-solo:p33"},{"kind":"pick","id":"sweet-child-solo:p37"},{"kind":"pick","id":"sweet-child-solo:p37"},{"kind":"pick","id":"sweet-child-solo:p37"},{"kind":"pick","id":"sweet-child-solo:p37"},{"kind":"pick","id":"sweet-child-solo:p41"},{"kind":"pick","id":"sweet-child-solo:p45"},{"kind":"pick","id":"sweet-child-solo:p49"},{"kind":"pick","id":"sweet-child-solo:p49"},{"kind":"pick","id":"sweet-child-solo:p53"},{"kind":"pick","id":"sweet-child-solo:p57"}],"barPatternStart":[0,0,2,3,4,5,5,5,8,8,8,8,8,8,8,15,16,17,17,17,17,17,17,17,24,24,24,24,28,29,30,30,32,33],"bass":"sweet-child-solo:bass","drumPart":"sweet-child-solo:drums","strings":{"off":true},"bassVolume":0.33,"drumVolume":0.84,"band":true,"instrument":"electric","preset":"crunch","guitar":"tele-neck","delay":{"mix":0.1,"timeMs":350,"feedback":0.25},"group":"Sweet Child O' Mine Solo (Special Edition) (Guns N' Roses)","partners":["sweet-child-solo","sweet-child-solo:g3","sweet-child-solo:g4"],"partName":"Gtr 2","level":0.53,"hidden":true,"added":"2026-12-03","handShapes":true}},{"id":"sweet-child-solo:g3","name":"Sweet Child O' Mine Solo (Special Edition) (Guns N' Roses)","bars":["D5 Em/B","C","B5","Am","Em/B","C","B5","Am","Em/B","C","B5","Am","Em/B","C","B5","A5","A5 A","Emadd9","G5","A5","C5 Gsus2","Emadd9","G5","A5","C5 Gsus2","Emadd9","G5","A5","C5 Gsus2","Emadd9","G5","A5","C5 Gsus2","G"],"song":{"key":"Em","bpm":120,"pattern":{"kind":"pick","id":"sweet-child-solo:p2"},"drums":"pop","heldTops":false,"capo":0,"tuning":[39,44,49,54,58,63],"voicings":{"D5":{"root":"D","quality":"5","frets":[null,null,0,2,3,null],"fingers":[null,null,null,1,2,null]},"Em/B":{"root":"E","quality":"min","frets":[null,2,2,0,0,0],"fingers":[null,1,1,null,null,null],"barre":{"fret":2,"from":1,"to":2},"bass":"B"},"C":{"root":"C","quality":"maj","frets":[null,3,2,0,1,0],"fingers":[null,3,2,null,1,null]},"B5":{"root":"B","quality":"5","frets":[null,2,4,4,null,null],"fingers":[null,1,3,4,null,null]},"Am":{"root":"A","quality":"min","frets":[null,0,2,2,1,0],"fingers":[null,null,2,3,1,null]},"A5":{"root":"A","quality":"5","frets":[null,0,2,2,null,null],"fingers":[null,null,1,1,null,null],"barre":{"fret":2,"from":2,"to":3}},"A":{"root":"A","quality":"maj","frets":[null,0,2,2,2,0],"fingers":[null,null,1,1,1,null],"barre":{"fret":2,"from":2,"to":4}},"Emadd9":{"root":"E","quality":"min","frets":[0,2,4,0,0,0],"fingers":[null,1,3,null,null,null]},"G5":{"root":"G","quality":"5","frets":[3,5,5,null,null,null],"fingers":[1,3,4,null,null,null]},"C5":{"root":"C","quality":"5","frets":[null,3,5,5,null,null],"fingers":[null,1,3,4,null,null]},"Gsus2":{"root":"G","quality":"sus2","frets":[3,0,0,0,3,3],"fingers":[1,null,null,null,2,2],"barre":{"fret":3,"from":4,"to":5}},"G":{"root":"G","quality":"maj","frets":[3,2,0,0,0,3],"fingers":[2,1,null,null,null,3]}},"barPatterns":[{"kind":"pick","id":"sweet-child-solo:p2"},{"kind":"pick","id":"sweet-child-solo:p2"},{"kind":"pick","id":"sweet-child-solo:p6"},{"kind":"pick","id":"sweet-child-solo:p10"},{"kind":"pick","id":"sweet-child-solo:p14"},{"kind":"pick","id":"sweet-child-solo:p18"},{"kind":"pick","id":"sweet-child-solo:p18"},{"kind":"pick","id":"sweet-child-solo:p18"},{"kind":"pick","id":"sweet-child-solo:p22"},{"kind":"pick","id":"sweet-child-solo:p22"},{"kind":"pick","id":"sweet-child-solo:p22"},{"kind":"pick","id":"sweet-child-solo:p22"},{"kind":"pick","id":"sweet-child-solo:p22"},{"kind":"pick","id":"sweet-child-solo:p22"},{"kind":"pick","id":"sweet-child-solo:p22"},{"kind":"pick","id":"sweet-child-solo:p26"},{"kind":"pick","id":"sweet-child-solo:p30"},{"kind":"pick","id":"sweet-child-solo:p34"},{"kind":"pick","id":"sweet-child-solo:p34"},{"kind":"pick","id":"sweet-child-solo:p34"},{"kind":"pick","id":"sweet-child-solo:p34"},{"kind":"pick","id":"sweet-child-solo:p34"},{"kind":"pick","id":"sweet-child-solo:p34"},{"kind":"pick","id":"sweet-child-solo:p34"},{"kind":"pick","id":"sweet-child-solo:p38"},{"kind":"pick","id":"sweet-child-solo:p38"},{"kind":"pick","id":"sweet-child-solo:p38"},{"kind":"pick","id":"sweet-child-solo:p38"},{"kind":"pick","id":"sweet-child-solo:p42"},{"kind":"pick","id":"sweet-child-solo:p46"},{"kind":"pick","id":"sweet-child-solo:p50"},{"kind":"pick","id":"sweet-child-solo:p50"},{"kind":"pick","id":"sweet-child-solo:p54"},{"kind":"pick","id":"sweet-child-solo:p58"}],"barPatternStart":[0,0,2,3,4,5,5,5,8,8,8,8,8,8,8,15,16,17,17,17,17,17,17,17,24,24,24,24,28,29,30,30,32,33],"bass":"sweet-child-solo:bass","drumPart":"sweet-child-solo:drums","strings":{"off":true},"bassVolume":0.33,"drumVolume":0.84,"band":true,"instrument":"electric","preset":"crunch","guitar":"lp-bridge","delay":{"mix":0.1,"timeMs":350,"feedback":0.25},"group":"Sweet Child O' Mine Solo (Special Edition) (Guns N' Roses)","partners":["sweet-child-solo","sweet-child-solo:g2","sweet-child-solo:g4"],"partName":"Gtr 3","level":0.3,"hidden":true,"added":"2026-12-03","handShapes":true}},{"id":"sweet-child-solo:g4","name":"Sweet Child O' Mine Solo (Special Edition) (Guns N' Roses)","bars":["D5 Em/B","C","B5","Am","Em/B","C","B5","Am","Em/B","C","B5","Am","Em/B","C","B5","A5","A5 A","Emadd9","G5","A5","C5 Gsus2","Emadd9","G5","A5","C5 Gsus2","Emadd9","G5","A5","C5 Gsus2","Emadd9","G5","A5","C5 Gsus2","G"],"song":{"key":"Em","bpm":120,"pattern":{"kind":"pick","id":"sweet-child-solo:p3"},"drums":"pop","heldTops":false,"capo":0,"tuning":[39,44,49,54,58,63],"voicings":{"D5":{"root":"D","quality":"5","frets":[null,null,0,2,3,null],"fingers":[null,null,null,1,2,null]},"Em/B":{"root":"E","quality":"min","frets":[null,2,2,0,0,0],"fingers":[null,1,1,null,null,null],"barre":{"fret":2,"from":1,"to":2},"bass":"B"},"C":{"root":"C","quality":"maj","frets":[null,3,2,0,1,0],"fingers":[null,3,2,null,1,null]},"B5":{"root":"B","quality":"5","frets":[null,2,4,4,null,null],"fingers":[null,1,3,4,null,null]},"Am":{"root":"A","quality":"min","frets":[null,0,2,2,1,0],"fingers":[null,null,2,3,1,null]},"A5":{"root":"A","quality":"5","frets":[null,0,2,2,null,null],"fingers":[null,null,1,1,null,null],"barre":{"fret":2,"from":2,"to":3}},"A":{"root":"A","quality":"maj","frets":[null,0,2,2,2,0],"fingers":[null,null,1,1,1,null],"barre":{"fret":2,"from":2,"to":4}},"Emadd9":{"root":"E","quality":"min","frets":[0,2,4,0,0,0],"fingers":[null,1,3,null,null,null]},"G5":{"root":"G","quality":"5","frets":[3,5,5,null,null,null],"fingers":[1,3,4,null,null,null]},"C5":{"root":"C","quality":"5","frets":[null,3,5,5,null,null],"fingers":[null,1,3,4,null,null]},"Gsus2":{"root":"G","quality":"sus2","frets":[3,0,0,0,3,3],"fingers":[1,null,null,null,2,2],"barre":{"fret":3,"from":4,"to":5}},"G":{"root":"G","quality":"maj","frets":[3,2,0,0,0,3],"fingers":[2,1,null,null,null,3]}},"barPatterns":[{"kind":"pick","id":"sweet-child-solo:p3"},{"kind":"pick","id":"sweet-child-solo:p3"},{"kind":"pick","id":"sweet-child-solo:p7"},{"kind":"pick","id":"sweet-child-solo:p11"},{"kind":"pick","id":"sweet-child-solo:p15"},{"kind":"pick","id":"sweet-child-solo:p19"},{"kind":"pick","id":"sweet-child-solo:p19"},{"kind":"pick","id":"sweet-child-solo:p19"},{"kind":"pick","id":"sweet-child-solo:p23"},{"kind":"pick","id":"sweet-child-solo:p23"},{"kind":"pick","id":"sweet-child-solo:p23"},{"kind":"pick","id":"sweet-child-solo:p23"},{"kind":"pick","id":"sweet-child-solo:p23"},{"kind":"pick","id":"sweet-child-solo:p23"},{"kind":"pick","id":"sweet-child-solo:p23"},{"kind":"pick","id":"sweet-child-solo:p27"},{"kind":"pick","id":"sweet-child-solo:p31"},{"kind":"pick","id":"sweet-child-solo:p35"},{"kind":"pick","id":"sweet-child-solo:p35"},{"kind":"pick","id":"sweet-child-solo:p35"},{"kind":"pick","id":"sweet-child-solo:p35"},{"kind":"pick","id":"sweet-child-solo:p35"},{"kind":"pick","id":"sweet-child-solo:p35"},{"kind":"pick","id":"sweet-child-solo:p35"},{"kind":"pick","id":"sweet-child-solo:p39"},{"kind":"pick","id":"sweet-child-solo:p39"},{"kind":"pick","id":"sweet-child-solo:p39"},{"kind":"pick","id":"sweet-child-solo:p39"},{"kind":"pick","id":"sweet-child-solo:p43"},{"kind":"pick","id":"sweet-child-solo:p47"},{"kind":"pick","id":"sweet-child-solo:p51"},{"kind":"pick","id":"sweet-child-solo:p51"},{"kind":"pick","id":"sweet-child-solo:p55"},{"kind":"pick","id":"sweet-child-solo:p59"}],"barPatternStart":[0,0,2,3,4,5,5,5,8,8,8,8,8,8,8,15,16,17,17,17,17,17,17,17,24,24,24,24,28,29,30,30,32,33],"bass":"sweet-child-solo:bass","drumPart":"sweet-child-solo:drums","strings":{"off":true},"bassVolume":0.33,"drumVolume":0.84,"band":true,"instrument":"electric","preset":"clean-electric","guitar":"tele-bridge","delay":{"mix":0.1,"timeMs":350,"feedback":0.25},"group":"Sweet Child O' Mine Solo (Special Edition) (Guns N' Roses)","partners":["sweet-child-solo","sweet-child-solo:g2","sweet-child-solo:g3"],"partName":"Gtr 4","level":0.4,"hidden":true,"added":"2026-12-03","handShapes":true}}],"picks":[{"id":"sweet-child-solo:p0","name":"Part 1 picking","stepsPerBeat":4,"beatsPerBar":4,"steps":["1:17B19","-","-","-","-","-","-","-","-","-","-","-","1:17p","-","1:15","-","1:14","-","-","-","1:15h","1:14p","1:/12","1:v","-","-","-","-","-","-","1:15","-"],"technique":"pick","neck":"played","sections":[{"from":0,"vibrato":false,"levelDb":2.9}],"noteFingers":[[null,null,null,null,null,3],null,null,null,null,null,null,null,null,null,null,null,[null,null,null,null,null,3],null,[null,null,null,null,null,1],null,[null,null,null,null,null,3],null,null,null,[null,null,null,null,null,4],[null,null,null,null,null,3],[null,null,null,null,null,3],null,null,null,null,null,null,null,[null,null,null,null,null,4],null],"shapes":[{"from":0,"to":16,"index":15,"places":[{"s":5,"f":17,"k":3},{"s":5,"f":15,"k":1}],"notes":[{"step":0,"s":5,"f":17,"k":3},{"step":12,"s":5,"f":17,"k":3},{"step":14,"s":5,"f":15,"k":1}]},{"from":16,"to":48,"index":11,"places":[{"s":5,"f":14,"k":3},{"s":5,"f":15,"k":4},{"s":5,"f":12,"k":2},{"s":5,"f":11,"k":1}],"notes":[{"step":16,"s":5,"f":14,"k":3},{"step":20,"s":5,"f":15,"k":4},{"step":21,"s":5,"f":14,"k":3},{"step":22,"s":5,"f":12,"k":3,"from":14},{"step":30,"s":5,"f":15,"k":4},{"step":32,"s":5,"f":14,"k":3},{"step":36,"s":5,"f":15,"k":4},{"step":36.666666666666664,"s":5,"f":14,"k":3},{"step":37.333333333333336,"s":5,"f":12,"k":2},{"step":38,"s":5,"f":11,"k":1},{"step":42.666666666666664,"s":5,"f":12,"k":2},{"step":45.333333333333336,"s":5,"f":14,"k":3}]}]},{"id":"sweet-child-solo:p1","name":"Part 1 guitar 2","stepsPerBeat":2,"beatsPerBar":4,"steps":["D 5:2> 4:2 3:0 2:0","-","-","U 5:2> 4:2 3:0 2:0","-","-","D 5:2 4:2 3:0 2:0","-","D 5:3> 4:2 3:0 2:1","-","-","U 5:3> 4:2 3:0 2:1","-","-","D 5:3 4:2 3:0 2:1","-"],"technique":"pick","neck":"played","sections":[{"from":0,"drive":-1}]},{"id":"sweet-child-solo:p2","name":"Part 1 guitar 3","stepsPerBeat":2,"beatsPerBar":4,"steps":["D 5:2> 4:2 3:0 2:0","-","-","U 5:2> 4:2 3:0 2:0","-","-","D 5:2 4:2 3:0 2:0","-","D 5:3> 4:2 3:0 2:1","-","-","U 5:3> 4:2 3:0 2:1","-","-","D 5:3 4:2 3:0 2:1","-"],"technique":"pick","neck":"played","sections":[{"from":0,"drive":-1}]},{"id":"sweet-child-solo:p3","name":"Part 1 guitar 4","stepsPerBeat":2,"beatsPerBar":4,"steps":["6:0","3:0","2:0","1:0","2:0","3:0","4:2","3:0","4:2","3:0","2:1","1:3","2:1","3:0","4:2","3:0"],"technique":"pick","neck":"played"},{"id":"sweet-child-solo:p4","name":"Part 2 picking","stepsPerBeat":6,"beatsPerBar":4,"steps":["1:14","-","-","-","-","-","1:15h","1:14p","1:12p","1:11p","-","-",".","-","-","-","1:12","-","-","-","1:14","-","-","-"],"technique":"pick","neck":"played","sections":[{"from":0,"levelDb":2.9}],"noteFingers":[[null,null,null,null,null,3],null,null,null,null,null,[null,null,null,null,null,4],[null,null,null,null,null,3],[null,null,null,null,null,2],[null,null,null,null,null,1],null,null,null,null,null,null,[null,null,null,null,null,2],null,null,null,[null,null,null,null,null,3],null,null,null],"shapes":[{"from":0,"to":24,"index":11,"places":[{"s":5,"f":14,"k":3},{"s":5,"f":15,"k":4},{"s":5,"f":12,"k":2},{"s":5,"f":11,"k":1}],"notes":[{"step":-24,"s":5,"f":14,"k":3},{"step":-18,"s":5,"f":15,"k":4},{"step":-16.5,"s":5,"f":14,"k":3},{"step":-15,"s":5,"f":12,"k":3,"from":14},{"step":-3,"s":5,"f":15,"k":4},{"step":0,"s":5,"f":14,"k":3},{"step":6,"s":5,"f":15,"k":4},{"step":7,"s":5,"f":14,"k":3},{"step":8,"s":5,"f":12,"k":2},{"step":9,"s":5,"f":11,"k":1},{"step":16,"s":5,"f":12,"k":2},{"step":20,"s":5,"f":14,"k":3}]}]},{"id":"sweet-child-solo:p5","name":"Part 2 guitar 2","stepsPerBeat":2,"beatsPerBar":4,"steps":[". 5:2> 4:4> 3:4>","-","-","5:2> 4:4> 3:4>","-","-","5:2 4:4 3:4","-"],"technique":"pick","neck":"played","sections":[{"from":0,"drive":-1}]},{"id":"sweet-child-solo:p6","name":"Part 2 guitar 3","stepsPerBeat":2,"beatsPerBar":4,"steps":[". 5:2> 4:4> 3:4>","-","-","5:2> 4:4> 3:4>","-","-","5:2 4:4 3:4","-"],"technique":"pick","neck":"played","sections":[{"from":0,"drive":-1}]},{"id":"sweet-child-solo:p7","name":"Part 2 guitar 4","stepsPerBeat":2,"beatsPerBar":4,"steps":[". 4:1","3:2","2:0","1:2","2:0","3:2","4:1","3:2"],"technique":"pick","neck":"played"},{"id":"sweet-child-solo:p8","name":"Part 3 picking","stepsPerBeat":4,"beatsPerBar":4,"steps":[". 2:15b16.5","-","2:b15","-","2:12","-",". 3:14b15.5","-","3:b14","-","3:12","-","3:11","-","3:12h","3:11p"],"technique":"pick","neck":"played","sections":[{"from":0,"levelDb":2.9}],"noteFingers":[[null,null,null,null,3,null],null,null,null,[null,null,null,null,1,null],null,[null,null,null,3,null,null],null,null,null,[null,null,null,2,null,null],null,[null,null,null,1,null,null],null,[null,null,null,2,null,null],[null,null,null,1,null,null]],"shapes":[{"from":0,"to":6,"index":12,"places":[{"s":4,"f":15,"k":3},{"s":4,"f":12,"k":1}],"notes":[{"step":0,"s":4,"f":15,"k":3},{"step":4,"s":4,"f":12,"k":1}]},{"from":6,"to":16,"index":11,"places":[{"s":3,"f":12,"k":2},{"s":3,"f":11,"k":1},{"s":3,"f":14,"k":3}],"notes":[{"step":6,"s":3,"f":14,"k":3},{"step":10,"s":3,"f":12,"k":2},{"step":12,"s":3,"f":11,"k":1},{"step":14,"s":3,"f":12,"k":2},{"step":15,"s":3,"f":11,"k":1}]}]},{"id":"sweet-child-solo:p9","name":"Part 3 guitar 2","stepsPerBeat":4,"beatsPerBar":4,"steps":["D 5:0> 4:2 3:2 2:1","-","-","-","-","-","U 5:0> 4:2 3:2 2:1","-","-","-","-","-","D 5:0 4:2 3:2 2:1","-","x","x"],"technique":"pick","neck":"played","sections":[{"from":0,"drive":-1}]},{"id":"sweet-child-solo:p10","name":"Part 3 guitar 3","stepsPerBeat":4,"beatsPerBar":4,"steps":["D 5:0> 4:2 3:2 2:1","-","-","-","-","-","U 5:0> 4:2 3:2 2:1","-","-","-","-","-","D 5:0 4:2 3:2 2:1","-","x","x"],"technique":"pick","neck":"played","sections":[{"from":0,"drive":-1}]},{"id":"sweet-child-solo:p11","name":"Part 3 guitar 4","stepsPerBeat":2,"beatsPerBar":4,"steps":["5:0","4:2","3:2","1:0","2:1","3:2","6:3","6:2"],"technique":"pick","neck":"played"},{"id":"sweet-child-solo:p12","name":"Part 4 picking","stepsPerBeat":6,"beatsPerBar":4,"steps":["3:12/9","3:v","-","-","-","-","-","-","-","-","-","-","-","-","3:11","-","3:12","-",". 2:10","-","2:13","-","2:12","-"],"technique":"pick","neck":"played","sections":[{"from":0,"vibrato":false,"levelDb":2.9}],"noteFingers":[[null,null,null,1,null,null],null,null,null,null,null,null,null,null,null,null,null,null,null,[null,null,null,2,null,null],null,[null,null,null,3,null,null],null,[null,null,null,null,1,null],null,[null,null,null,null,4,null],null,[null,null,null,null,3,null],null],"shapes":[{"from":0,"to":33,"index":9,"places":[{"s":3,"f":9,"k":1},{"s":3,"f":11,"k":2},{"s":3,"f":12,"k":3},{"s":4,"f":10,"k":1},{"s":4,"f":13,"k":4},{"s":4,"f":12,"k":3}],"notes":[{"step":0,"s":3,"f":9,"k":1,"from":12},{"step":14,"s":3,"f":11,"k":2},{"step":16,"s":3,"f":12,"k":3},{"step":18,"s":4,"f":10,"k":1},{"step":20,"s":4,"f":13,"k":4},{"step":22,"s":4,"f":12,"k":3},{"step":30,"s":4,"f":13,"k":4},{"step":31.5,"s":4,"f":12,"k":3}]}]},{"id":"sweet-child-solo:p13","name":"Part 4 guitar 2","stepsPerBeat":2,"beatsPerBar":4,"steps":["D 5:2> 4:2 3:0 2:0","-","-","U 5:2> 4:2 3:0 2:0","-","-","D 5:2 4:2 3:0 2:0","-"],"technique":"pick","neck":"played","sections":[{"from":0,"drive":-1}]},{"id":"sweet-child-solo:p14","name":"Part 4 guitar 3","stepsPerBeat":2,"beatsPerBar":4,"steps":["D 5:2> 4:2 3:0 2:0","-","-","U 5:2> 4:2 3:0 2:0","-","-","D 5:2 4:2 3:0 2:0","-"],"technique":"pick","neck":"played","sections":[{"from":0,"drive":-1}]},{"id":"sweet-child-solo:p15","name":"Part 4 guitar 4","stepsPerBeat":2,"beatsPerBar":4,"steps":["6:0","3:0","2:0","1:0","2:0","3:0","4:2","3:0"],"technique":"pick","neck":"played"},{"id":"sweet-child-solo:p16","name":"Part 5 picking","stepsPerBeat":4,"beatsPerBar":4,"steps":["-","-","-","-","2:13h","2:12p","2:/10","2:v","-","-","2:13B15","-","-","-","-","-","2:13","-","-","-","2:12","-","2:12v","-","-","-","-","-","-","-","2:12B13","-","2:12p","-","-","-","2:10","-",". 1:15B17","-","-","-","1:15p","-",".","-","2:7B8","-"],"technique":"pick","neck":"played","sections":[{"from":0,"vibrato":false,"levelDb":2.9}],"noteFingers":[null,null,null,null,[null,null,null,null,4,null],[null,null,null,null,3,null],[null,null,null,null,3,null],null,null,null,[null,null,null,null,3,null],null,null,null,null,null,[null,null,null,null,3,null],null,null,null,[null,null,null,null,3,null],null,[null,null,null,null,3,null],null,null,null,null,null,null,null,[null,null,null,null,3,null],null,[null,null,null,null,3,null],null,null,null,[null,null,null,null,1,null],null,[null,null,null,null,null,3],null,null,null,[null,null,null,null,null,3],null,null,null,[null,null,null,null,1,null],null],"shapes":[{"from":4,"to":6,"index":9,"places":[{"s":3,"f":9,"k":1},{"s":3,"f":11,"k":2},{"s":3,"f":12,"k":3},{"s":4,"f":10,"k":1},{"s":4,"f":13,"k":4},{"s":4,"f":12,"k":3}],"notes":[{"step":-16,"s":3,"f":9,"k":1,"from":12},{"step":-6.666666666666667,"s":3,"f":11,"k":2},{"step":-5.333333333333333,"s":3,"f":12,"k":3},{"step":-4,"s":4,"f":10,"k":1},{"step":-2.6666666666666665,"s":4,"f":13,"k":4},{"step":-1.3333333333333333,"s":4,"f":12,"k":3},{"step":4,"s":4,"f":13,"k":4},{"step":5,"s":4,"f":12,"k":3}]},{"from":20,"to":38,"index":10,"places":[{"s":4,"f":12,"k":3},{"s":4,"f":10,"k":1}],"notes":[{"step":20,"s":4,"f":12,"k":3},{"step":22,"s":4,"f":12,"k":3},{"step":30,"s":4,"f":12,"k":3},{"step":32,"s":4,"f":12,"k":3},{"step":36,"s":4,"f":10,"k":1}]},{"from":46,"to":86,"index":7,"places":[{"s":4,"f":7,"k":1},{"s":3,"f":9,"k":3},{"s":3,"f":8,"k":2}],"notes":[{"step":46,"s":4,"f":7,"k":1},{"step":48,"s":4,"f":7,"k":1},{"step":52,"s":3,"f":9,"k":3},{"step":54,"s":3,"f":9,"k":3},{"step":62,"s":4,"f":7,"k":1},{"step":64,"s":4,"f":7,"k":1},{"step":68,"s":3,"f":9,"k":3},{"step":70,"s":3,"f":9,"k":3},{"step":74,"s":3,"f":8,"k":2},{"step":80,"s":3,"f":8,"k":2}]}]},{"id":"sweet-child-solo:p17","name":"Part 5 guitar 2","stepsPerBeat":4,"beatsPerBar":4,"steps":["D 5:3> 4:2 3:0 2:1","-","-","-","-","-","U 5:3> 4:2 3:0 2:1","-","-","-","-","-","D 5:3 4:2 3:0 2:1","-","-","-",". 5:2> 4:4> 3:4>","-","-","-","-","-","5:2> 4:4> 3:4>","-","-","-","-","-","5:2 4:4 3:4","-","-","-","D 5:0> 4:2 3:2 2:1","-","-","-","-","-","U 5:0> 4:2 3:2 2:1","-","-","-","-","-","D 5:0 4:2 3:2 2:1","-","x","x"],"technique":"pick","neck":"played","sections":[{"from":0,"drive":-1}]},{"id":"sweet-child-solo:p18","name":"Part 5 guitar 3","stepsPerBeat":4,"beatsPerBar":4,"steps":["D 5:3> 4:2 3:0 2:1","-","-","-","-","-","U 5:3> 4:2 3:0 2:1","-","-","-","-","-","D 5:3 4:2 3:0 2:1","-","-","-",". 5:2> 4:4> 3:4>","-","-","-","-","-","5:2> 4:4> 3:4>","-","-","-","-","-","5:2 4:4 3:4","-","-","-","D 5:0> 4:2 3:2 2:1","-","-","-","-","-","U 5:0> 4:2 3:2 2:1","-","-","-","-","-","D 5:0 4:2 3:2 2:1","-","x","x"],"technique":"pick","neck":"played","sections":[{"from":0,"drive":-1}]},{"id":"sweet-child-solo:p19","name":"Part 5 guitar 4","stepsPerBeat":2,"beatsPerBar":4,"steps":["4:2","3:0","2:1","1:3","2:1","3:0","4:2","3:0",". 4:1","3:2","2:0","1:2","2:0","3:2","4:1","3:2","5:0","4:2","3:2","1:0","2:1","3:2","6:3","6:2"],"technique":"pick","neck":"played"},{"id":"sweet-child-solo:p20","name":"Part 6 picking","stepsPerBeat":4,"beatsPerBar":4,"steps":["2:7","-","-","-",". 3:9","-","3:9V","-","-","-","-","-","-","-",". 2:7b8","-","2:7p","-","-","-",". 3:9","-","3:9","-","-","-","3:8B9","-","-","-","-","-","3:8v","-","-","-","-","-","3:8/11","-","-","-","-","-","-","-","3:11B12","-","3:11p","-","-","-","3:9","-",". 4:9/10","-","-","-","4:9","-","-","-","4:10","-",". 3:7/9","3:v","-","-","-","-","-","-","-","-","-","-","-","-",". 2:7b8","-","2:7p","-","-","-","-","-",". 3:9v","-","-","-","3:8B9","-","-","-","-","-","3:8v","-","-","-","-","-","3:/11","-","-","-","3:9B11","-","-","-","3:8pm","3:9pm"],"technique":"pick","neck":"played","sections":[{"from":0,"vibrato":false,"levelDb":2.9}],"noteFingers":[[null,null,null,null,1,null],null,null,null,[null,null,null,3,null,null],null,[null,null,null,3,null,null],null,null,null,null,null,null,null,[null,null,null,null,1,null],null,[null,null,null,null,1,null],null,null,null,[null,null,null,3,null,null],null,[null,null,null,3,null,null],null,null,null,[null,null,null,2,null,null],null,null,null,null,null,[null,null,null,2,null,null],null,null,null,null,null,[null,null,null,2,null,null],null,null,null,null,null,null,null,[null,null,null,2,null,null],null,[null,null,null,2,null,null],null,null,null,[null,null,null,3,null,null],null,[null,null,3,null,null,null],null,null,null,[null,null,2,null,null,null],null,null,null,[null,null,3,null,null,null],null,[null,null,null,3,null,null],null,null,null,null,null,null,null,null,null,null,null,null,null,[null,null,null,null,1,null],null,[null,null,null,null,1,null],null,null,null,null,null,[null,null,null,3,null,null],null,null,null,[null,null,null,2,null,null],null,null,null,null,null,[null,null,null,2,null,null],null,null,null,null,null,[null,null,null,2,null,null],null,null,null,[null,null,null,3,null,null],null,null,null,[null,null,null,2,null,null],[null,null,null,3,null,null]],"shapes":[{"from":0,"to":38,"index":7,"places":[{"s":4,"f":7,"k":1},{"s":3,"f":9,"k":3},{"s":3,"f":8,"k":2}],"notes":[{"step":-2,"s":4,"f":7,"k":1},{"step":0,"s":4,"f":7,"k":1},{"step":4,"s":3,"f":9,"k":3},{"step":6,"s":3,"f":9,"k":3},{"step":14,"s":4,"f":7,"k":1},{"step":16,"s":4,"f":7,"k":1},{"step":20,"s":3,"f":9,"k":3},{"step":22,"s":3,"f":9,"k":3},{"step":26,"s":3,"f":8,"k":2},{"step":32,"s":3,"f":8,"k":2}]},{"from":38,"to":52,"index":10,"places":[{"s":3,"f":11,"k":2}],"notes":[{"step":38,"s":3,"f":11,"k":2,"from":8},{"step":46,"s":3,"f":11,"k":2},{"step":48,"s":3,"f":11,"k":2}]},{"from":52,"to":64,"index":7,"places":[{"s":3,"f":9,"k":3},{"s":2,"f":10,"k":3},{"s":2,"f":9,"k":2}],"notes":[{"step":52,"s":3,"f":9,"k":3},{"step":54,"s":2,"f":10,"k":3,"from":9},{"step":58,"s":2,"f":9,"k":2},{"step":62,"s":2,"f":10,"k":3}]},{"from":64,"to":124,"index":7,"places":[{"s":3,"f":8,"k":2},{"s":3,"f":9,"k":3},{"s":4,"f":7,"k":1},{"s":4,"f":8,"k":2},{"s":4,"f":10,"k":4},{"s":5,"f":7,"k":1},{"s":5,"f":8,"k":2},{"s":5,"f":11,"k":4}],"notes":[{"step":64,"s":3,"f":9,"k":3,"from":7},{"step":78,"s":4,"f":7,"k":1},{"step":80,"s":4,"f":7,"k":1},{"step":86,"s":3,"f":9,"k":3},{"step":90,"s":3,"f":8,"k":2},{"step":96,"s":3,"f":8,"k":2},{"step":102,"s":3,"f":11,"k":2,"from":8},{"step":106,"s":3,"f":9,"k":3},{"step":110,"s":3,"f":8,"k":2},{"step":111,"s":3,"f":9,"k":3},{"step":112,"s":4,"f":7,"k":1},{"step":113,"s":4,"f":8,"k":2},{"step":113.5,"s":4,"f":7,"k":1},{"step":114,"s":3,"f":9,"k":3},{"step":115,"s":4,"f":7,"k":1},{"step":116,"s":4,"f":10,"k":4},{"step":117,"s":5,"f":7,"k":1},{"step":118,"s":5,"f":8,"k":2},{"step":119,"s":5,"f":7,"k":1},{"step":120,"s":5,"f":11,"k":4},{"step":121,"s":5,"f":7,"k":1},{"step":122,"s":5,"f":8,"k":2},{"step":123,"s":5,"f":11,"k":4}]}]},{"id":"sweet-child-solo:p21","name":"Part 6 guitar 2","stepsPerBeat":4,"beatsPerBar":4,"steps":["D 5:2> 4:2 3:0 2:0","-","-","-","-","-","U 5:2> 4:2 3:0 2:0","-","-","-","-","-","D 5:2 4:2 3:0 2:0","-","-","-","D 5:3> 4:2 3:0 2:1","-","-","-","-","-","U 5:3> 4:2 3:0 2:1","-","-","-","-","-","D 5:3 4:2 3:0 2:1","-","-","-",". 5:2> 4:4> 3:4>","-","-","-","-","-","5:2> 4:4> 3:4>","-","-","-","-","-","5:2 4:4 3:4","-","-","-","D 5:0> 4:2 3:2 2:1","-","-","-","-","-","U 5:0> 4:2 3:2 2:1","-","-","-","-","-","D 5:0 4:2 3:2 2:1","-","x","x","D 5:2> 4:2 3:0 2:0","-","-","-","-","-","U 5:2> 4:2 3:0 2:0","-","-","-","-","-","D 5:2 4:2 3:0 2:0","-","-","-","D 5:3> 4:2 3:0 2:1","-","-","-","-","-","U 5:3> 4:2 3:0 2:1","-","-","-","-","-","D 5:3 4:2 3:0 2:1","-","-","-",". 5:2> 4:4> 3:4>","-","-","-","-","-","5:2> 4:4> 3:4>","-","-","-","-","-","5:2 4:4 3:4","-","-","-"],"technique":"pick","neck":"played","sections":[{"from":0,"drive":-1},{"from":96,"drive":0}]},{"id":"sweet-child-solo:p22","name":"Part 6 guitar 3","stepsPerBeat":4,"beatsPerBar":4,"steps":["D 5:2> 4:2 3:0 2:0","-","-","-","-","-","U 5:2> 4:2 3:0 2:0","-","-","-","-","-","D 5:2 4:2 3:0 2:0","-","-","-","D 5:3> 4:2 3:0 2:1","-","-","-","-","-","U 5:3> 4:2 3:0 2:1","-","-","-","-","-","D 5:3 4:2 3:0 2:1","-","-","-",". 5:2> 4:4> 3:4>","-","-","-","-","-","5:2> 4:4> 3:4>","-","-","-","-","-","5:2 4:4 3:4","-","-","-","D 5:0> 4:2 3:2 2:1","-","-","-","-","-","U 5:0> 4:2 3:2 2:1","-","-","-","-","-","D 5:0 4:2 3:2 2:1","-","x","x","D 5:2> 4:2 3:0 2:0","-","-","-","-","-","U 5:2> 4:2 3:0 2:0","-","-","-","-","-","D 5:2 4:2 3:0 2:0","-","-","-","D 5:3> 4:2 3:0 2:1","-","-","-","-","-","U 5:3> 4:2 3:0 2:1","-","-","-","-","-","D 5:3 4:2 3:0 2:1","-","-","-",". 5:2> 4:4> 3:4>","-","-","-","-","-","5:2> 4:4> 3:4>","-","-","-","-","-","5:2 4:4 3:4","-","-","-"],"technique":"pick","neck":"played","sections":[{"from":0,"drive":-1},{"from":96,"drive":0}]},{"id":"sweet-child-solo:p23","name":"Part 6 guitar 4","stepsPerBeat":2,"beatsPerBar":4,"steps":["6:0","3:0","2:0","1:0","2:0","3:0","4:2","3:0","4:2","3:0","2:1","1:3","2:1","3:0","4:2","3:0",". 4:1","3:2","2:0","1:2","2:0","3:2","4:1","3:2","5:0","4:2","3:2","1:0","2:1","3:2","6:3","6:2","6:0","3:0","2:0","1:0","2:0","3:0","4:2","3:0","4:2","3:0","2:1","1:3","2:1","3:0","4:2","3:0",". 4:1","3:2","2:0","1:2","2:0","3:2","4:1","3:2"],"technique":"pick","neck":"played"},{"id":"sweet-child-solo:p24","name":"Part 7 picking","stepsPerBeat":8,"beatsPerBar":4,"steps":[". 2:7","-","2:8h","2:7p",". 3:9","-",". 2:7","-","2:10","-",". 1:7","-","1:8","-","1:7","-","1:11","-","1:7","-","1:8","-","1:11","-","1:12","-","1:/14","-","1:11","-","1:12","-"],"technique":"pick","neck":"played","sections":[{"from":0,"levelDb":2.9}],"noteFingers":[[null,null,null,null,1,null],null,[null,null,null,null,2,null],[null,null,null,null,1,null],[null,null,null,3,null,null],null,[null,null,null,null,1,null],null,[null,null,null,null,4,null],null,[null,null,null,null,null,1],null,[null,null,null,null,null,2],null,[null,null,null,null,null,1],null,[null,null,null,null,null,4],null,[null,null,null,null,null,1],null,[null,null,null,null,null,2],null,[null,null,null,null,null,4],null,[null,null,null,null,null,3],null,[null,null,null,null,null,3],null,[null,null,null,null,null,1],null,[null,null,null,null,null,1],null],"shapes":[{"from":0,"to":24,"index":7,"places":[{"s":3,"f":8,"k":2},{"s":3,"f":9,"k":3},{"s":4,"f":7,"k":1},{"s":4,"f":8,"k":2},{"s":4,"f":10,"k":4},{"s":5,"f":7,"k":1},{"s":5,"f":8,"k":2},{"s":5,"f":11,"k":4}],"notes":[{"step":-96,"s":3,"f":9,"k":3,"from":7},{"step":-68,"s":4,"f":7,"k":1},{"step":-64,"s":4,"f":7,"k":1},{"step":-52,"s":3,"f":9,"k":3},{"step":-44,"s":3,"f":8,"k":2},{"step":-32,"s":3,"f":8,"k":2},{"step":-20,"s":3,"f":11,"k":2,"from":8},{"step":-12,"s":3,"f":9,"k":3},{"step":-4,"s":3,"f":8,"k":2},{"step":-2,"s":3,"f":9,"k":3},{"step":0,"s":4,"f":7,"k":1},{"step":2,"s":4,"f":8,"k":2},{"step":3,"s":4,"f":7,"k":1},{"step":4,"s":3,"f":9,"k":3},{"step":6,"s":4,"f":7,"k":1},{"step":8,"s":4,"f":10,"k":4},{"step":10,"s":5,"f":7,"k":1},{"step":12,"s":5,"f":8,"k":2},{"step":14,"s":5,"f":7,"k":1},{"step":16,"s":5,"f":11,"k":4},{"step":18,"s":5,"f":7,"k":1},{"step":20,"s":5,"f":8,"k":2},{"step":22,"s":5,"f":11,"k":4}]}]},{"id":"sweet-child-solo:p25","name":"Part 7 guitar 2","stepsPerBeat":2,"beatsPerBar":4,"steps":["5:0 4:2 3:2","5:0 4:2 3:2","5:0 4:2 3:2","5:0 4:2 3:2","5:0 4:2 3:2","5:0 4:2 3:2","5:0 4:2 3:2","5:0 4:2 3:2"],"technique":"pick","neck":"played"},{"id":"sweet-child-solo:p26","name":"Part 7 guitar 3","stepsPerBeat":2,"beatsPerBar":4,"steps":["5:0 4:2 3:2","5:0 4:2 3:2","5:0 4:2 3:2","5:0 4:2 3:2","5:0 4:2 3:2","5:0 4:2 3:2","5:0 4:2 3:2","5:0 4:2 3:2"],"technique":"pick","neck":"played"},{"id":"sweet-child-solo:p27","name":"Part 7 guitar 4","stepsPerBeat":2,"beatsPerBar":4,"steps":["5:0","4:2","3:2","1:0","2:1","3:2","4:2","3:2"],"technique":"pick","neck":"played"},{"id":"sweet-child-solo:p28","name":"Part 8 picking","stepsPerBeat":8,"beatsPerBar":4,"steps":["1:14","-","1:/15","-","1:12","-","1:14","-","1:15","-","1:14p","-","1:12p","-",". 2:15","-",". 1:14","-",". 2:16","-",". 1:12","-","1:14h","1:12p",". 2:15","-",". 1:12","-",". 2:15b17","2:b15","-","2:12p"],"technique":"pick","neck":"played","sections":[{"from":0,"levelDb":2.9}],"noteFingers":[[null,null,null,null,null,3],null,[null,null,null,null,null,3],null,[null,null,null,null,null,1],null,[null,null,null,null,null,2],null,[null,null,null,null,null,3],null,[null,null,null,null,null,2],null,[null,null,null,null,null,1],null,[null,null,null,null,3,null],null,[null,null,null,null,null,2],null,[null,null,null,null,4,null],null,[null,null,null,null,null,1],null,[null,null,null,null,null,2],[null,null,null,null,null,1],[null,null,null,null,3,null],null,[null,null,null,null,null,1],null,[null,null,null,null,3,null],null,null,[null,null,null,null,1,null]],"shapes":[{"from":2,"to":96,"index":12,"places":[{"s":5,"f":15,"k":3},{"s":5,"f":12,"k":1},{"s":5,"f":14,"k":2},{"s":4,"f":15,"k":3},{"s":4,"f":16,"k":4},{"s":4,"f":12,"k":1},{"s":3,"f":14,"k":3}],"notes":[{"step":2,"s":5,"f":15,"k":3,"from":14},{"step":4,"s":5,"f":12,"k":1},{"step":6,"s":5,"f":14,"k":2},{"step":8,"s":5,"f":15,"k":3},{"step":10,"s":5,"f":14,"k":2},{"step":12,"s":5,"f":12,"k":1},{"step":14,"s":4,"f":15,"k":3},{"step":16,"s":5,"f":14,"k":2},{"step":18,"s":4,"f":16,"k":4},{"step":20,"s":5,"f":12,"k":1},{"step":22,"s":5,"f":14,"k":2},{"step":23,"s":5,"f":12,"k":1},{"step":24,"s":4,"f":15,"k":3},{"step":26,"s":5,"f":12,"k":1},{"step":28,"s":4,"f":15,"k":3},{"step":31,"s":4,"f":12,"k":1},{"step":32,"s":4,"f":15,"k":3},{"step":40,"s":4,"f":15,"k":3},{"step":56,"s":4,"f":15,"k":3},{"step":60,"s":4,"f":12,"k":1},{"step":62,"s":3,"f":14,"k":3},{"step":64,"s":4,"f":15,"k":3},{"step":72,"s":4,"f":15,"k":3},{"step":88,"s":4,"f":15,"k":3},{"step":92,"s":4,"f":12,"k":1},{"step":94,"s":3,"f":14,"k":3}]}]},{"id":"sweet-child-solo:p29","name":"Part 8 guitar 2","stepsPerBeat":2,"beatsPerBar":4,"steps":["5:0 4:2 3:2","5:0 4:2 3:2","5:0 4:2 3:2","5:0 4:2 3:2","5:0 4:2 3:2","5:0 4:2 3:2",". 6:3","6:2"],"technique":"pick","neck":"played"},{"id":"sweet-child-solo:p30","name":"Part 8 guitar 3","stepsPerBeat":2,"beatsPerBar":4,"steps":["5:0 4:2 3:2","5:0 4:2 3:2","5:0 4:2 3:2","5:0 4:2 3:2","5:0 4:2 3:2","5:0 4:2 3:2",". 6:3","6:2"],"technique":"pick","neck":"played"},{"id":"sweet-child-solo:p31","name":"Part 8 guitar 4","stepsPerBeat":2,"beatsPerBar":4,"steps":["5:0","4:2","3:2","1:0","2:1","3:2","6:3","6:2"],"technique":"pick","neck":"played"},{"id":"sweet-child-solo:p32","name":"Part 9 picking","stepsPerBeat":4,"beatsPerBar":4,"steps":["2:15B17","-","-","-","2:15B17v","-","-","-","-","-","-","-","2:15b17","2:b15","2:12p",". 3:14",". 2:15B17","-","-","-","2:15B17","-","-","-","-","-","-","-","2:15b17","2:b15","2:12p",". 3:14",". 2:17B19","-","-","-","2:17B19v","-","-","-","-","-","-","-","3:17B18 2:17","-","-","-",". 2:17B19","-","-","-","2:17B20","-","2:17B19","-","-","-","-","-","2:17b19","2:b17","2:15p","-","2:17v>","-","-","-","-","-","2:15B17","-","-","-",". 1:12","-",". 2:15","-","2:12","-",". 3:14b15","3:b14","-","3:12p","3:14v","-","-","3:12p","3:14v","-","-","-","3:12","-","3:14B15","-","-","-","3:12","-","3:14","-","3:12","-","3:14B16","-",". 2:15",". 3:14b16","-",". 2:15 1:15",". 3:14B16","-"],"technique":"pick","neck":"played","sections":[{"from":0,"vibrato":false,"levelDb":2.9}],"noteFingers":[[null,null,null,null,3,null],null,null,null,[null,null,null,null,3,null],null,null,null,null,null,null,null,[null,null,null,null,3,null],null,[null,null,null,null,1,null],[null,null,null,3,null,null],[null,null,null,null,3,null],null,null,null,[null,null,null,null,3,null],null,null,null,null,null,null,null,[null,null,null,null,3,null],null,[null,null,null,null,1,null],[null,null,null,3,null,null],[null,null,null,null,3,null],null,null,null,[null,null,null,null,3,null],null,null,null,null,null,null,null,[null,null,null,2,3,null],null,null,null,[null,null,null,null,3,null],null,null,null,[null,null,null,null,3,null],null,[null,null,null,null,3,null],null,null,null,null,null,[null,null,null,null,3,null],null,[null,null,null,null,1,null],null,[null,null,null,null,3,null],null,null,null,null,null,[null,null,null,null,3,null],null,null,null,[null,null,null,null,null,1],null,[null,null,null,null,3,null],null,[null,null,null,null,1,null],null,[null,null,null,3,null,null],null,null,[null,null,null,1,null,null],[null,null,null,3,null,null],null,null,[null,null,null,1,null,null],[null,null,null,3,null,null],null,null,null,[null,null,null,1,null,null],null,[null,null,null,3,null,null],null,null,null,[null,null,null,1,null,null],null,[null,null,null,3,null,null],null,[null,null,null,1,null,null],null,[null,null,null,3,null,null],null,[null,null,null,null,4,null],[null,null,null,3,null,null],null,[null,null,null,null,4,4],[null,null,null,3,null,null],null],"shapes":[{"from":0,"to":32,"index":12,"places":[{"s":5,"f":15,"k":3},{"s":5,"f":12,"k":1},{"s":5,"f":14,"k":2},{"s":4,"f":15,"k":3},{"s":4,"f":16,"k":4},{"s":4,"f":12,"k":1},{"s":3,"f":14,"k":3}],"notes":[{"step":-15,"s":5,"f":15,"k":3,"from":14},{"step":-14,"s":5,"f":12,"k":1},{"step":-13,"s":5,"f":14,"k":2},{"step":-12,"s":5,"f":15,"k":3},{"step":-11,"s":5,"f":14,"k":2},{"step":-10,"s":5,"f":12,"k":1},{"step":-9,"s":4,"f":15,"k":3},{"step":-8,"s":5,"f":14,"k":2},{"step":-7,"s":4,"f":16,"k":4},{"step":-6,"s":5,"f":12,"k":1},{"step":-5,"s":5,"f":14,"k":2},{"step":-4.5,"s":5,"f":12,"k":1},{"step":-4,"s":4,"f":15,"k":3},{"step":-3,"s":5,"f":12,"k":1},{"step":-2,"s":4,"f":15,"k":3},{"step":-0.5,"s":4,"f":12,"k":1},{"step":0,"s":4,"f":15,"k":3},{"step":4,"s":4,"f":15,"k":3},{"step":12,"s":4,"f":15,"k":3},{"step":14,"s":4,"f":12,"k":1},{"step":15,"s":3,"f":14,"k":3},{"step":16,"s":4,"f":15,"k":3},{"step":20,"s":4,"f":15,"k":3},{"step":28,"s":4,"f":15,"k":3},{"step":30,"s":4,"f":12,"k":1},{"step":31,"s":3,"f":14,"k":3}]},{"from":32,"to":70,"index":15,"places":[{"s":4,"f":17,"k":3},{"s":3,"f":17,"k":2},{"s":4,"f":15,"k":1}],"notes":[{"step":32,"s":4,"f":17,"k":3},{"step":36,"s":4,"f":17,"k":3},{"step":44,"s":3,"f":17,"k":2},{"step":44,"s":4,"f":17,"k":3},{"step":48,"s":4,"f":17,"k":3},{"step":52,"s":4,"f":17,"k":3},{"step":54,"s":4,"f":17,"k":3},{"step":60,"s":4,"f":17,"k":3},{"step":62,"s":4,"f":15,"k":1},{"step":64,"s":4,"f":17,"k":3}]},{"from":70,"to":106,"index":12,"places":[{"s":4,"f":15,"k":3},{"s":5,"f":12,"k":1},{"s":4,"f":12,"k":1},{"s":3,"f":14,"k":3},{"s":3,"f":12,"k":1}],"notes":[{"step":70,"s":4,"f":15,"k":3},{"step":74,"s":5,"f":12,"k":1},{"step":76,"s":4,"f":15,"k":3},{"step":78,"s":4,"f":12,"k":1},{"step":80,"s":3,"f":14,"k":3},{"step":83,"s":3,"f":12,"k":1},{"step":84,"s":3,"f":14,"k":3},{"step":87,"s":3,"f":12,"k":1},{"step":88,"s":3,"f":14,"k":3},{"step":92,"s":3,"f":12,"k":1},{"step":94,"s":3,"f":14,"k":3},{"step":98,"s":3,"f":12,"k":1},{"step":100,"s":3,"f":14,"k":3},{"step":102,"s":3,"f":12,"k":1},{"step":104,"s":3,"f":14,"k":3}]},{"from":106,"to":120,"index":12,"places":[{"s":4,"f":15,"k":4},{"s":3,"f":14,"k":3},{"s":5,"f":15,"k":4}],"notes":[{"step":106,"s":4,"f":15,"k":4},{"step":107,"s":3,"f":14,"k":3},{"step":109,"s":4,"f":15,"k":4},{"step":109,"s":5,"f":15,"k":4},{"step":110,"s":3,"f":14,"k":3},{"step":112,"s":4,"f":15,"k":4},{"step":112,"s":5,"f":15,"k":4},{"step":113,"s":3,"f":14,"k":3},{"step":115,"s":4,"f":15,"k":4},{"step":115,"s":5,"f":15,"k":4},{"step":116,"s":3,"f":14,"k":3},{"step":118,"s":5,"f":15,"k":4},{"step":119,"s":4,"f":15,"k":4}]}]},{"id":"sweet-child-solo:p33","name":"Part 9 guitar 2","stepsPerBeat":4,"beatsPerBar":4,"steps":[". D 5:2> 4:2 3:0 2:0","-","-","-","-","-","U 5:2> 4:2 3:0 2:0","-","-","-","-","-",". 6:0","-","6:2","-","D 6:3> x5:0 4:0 3:0 2:3","-","-","-","-","-","U 6:3> x5:0 4:0 3:0 2:3","-","-","-","-","-","D 6:3 x5:0 4:0 3:0 2:3","-","U 6:3 x5:0 4:0 3:0 2:3","-",". 5:0> 4:2> 3:2>","-","-","-","-","-","5:0> 4:2> 3:2>","-","-","-","-","-","5:0 4:2 3:2","-","5:0 4:2 3:2","-","5:3 4:5 3:5","-","-","-","5:3 4:5 3:5","-","5:3 4:5 3:5","5:3 4:5 3:5",". 4:0 3:2 2:3","-","-","-","D 6:3 x5:0 4:0 3:0 2:3","-","-","-",". D 5:2> 4:2 3:0 2:0","-","-","-","-","-","U 5:2> 4:2 3:0 2:0","-","-","-","-","-",". 6:0","-","6:2","-","D 6:3> x5:0 4:0 3:0 2:3","-","-","-","-","-","U 6:3> x5:0 4:0 3:0 2:3","-","-","-","-","-","D 6:3 x5:0 4:0 3:0 2:3","-","U 6:3 x5:0 4:0 3:0 2:3","-",". 5:0> 4:2> 3:2>","-","-","-","-","-","5:0> 4:2> 3:2>","-","-","-","-","-","5:0 4:2 3:2","-","5:0 4:2 3:2","-"],"technique":"pick","neck":"played"},{"id":"sweet-child-solo:p34","name":"Part 9 guitar 3","stepsPerBeat":4,"beatsPerBar":4,"steps":[". D 5:2> 4:2 3:0 2:0","-","-","-","-","-","U 5:2> 4:2 3:0 2:0","-","-","-","-","-",". 6:0","-","6:2","-","D 6:3> x5:0 4:0 3:0 2:3","-","-","-","-","-","U 6:3> x5:0 4:0 3:0 2:3","-","-","-","-","-","D 6:3 x5:0 4:0 3:0 2:3","-","U 6:3 x5:0 4:0 3:0 2:3","-",". 5:0> 4:2> 3:2>","-","-","-","-","-","5:0> 4:2> 3:2>","-","-","-","-","-","5:0 4:2 3:2","-","5:0 4:2 3:2","-","5:3 4:5 3:5","-","-","-","5:3 4:5 3:5","-","5:3 4:5 3:5","5:3 4:5 3:5",". 4:0 3:2 2:3","-","-","-","D 6:3 x5:0 4:0 3:0 2:3","-","-","-",". D 5:2> 4:2 3:0 2:0","-","-","-","-","-","U 5:2> 4:2 3:0 2:0","-","-","-","-","-",". 6:0","-","6:2","-","D 6:3> x5:0 4:0 3:0 2:3","-","-","-","-","-","U 6:3> x5:0 4:0 3:0 2:3","-","-","-","-","-","D 6:3 x5:0 4:0 3:0 2:3","-","U 6:3 x5:0 4:0 3:0 2:3","-",". 5:0> 4:2> 3:2>","-","-","-","-","-","5:0> 4:2> 3:2>","-","-","-","-","-","5:0 4:2 3:2","-","5:0 4:2 3:2","-"],"technique":"pick","neck":"played"},{"id":"sweet-child-solo:p35","name":"Part 9 guitar 4","stepsPerBeat":4,"beatsPerBar":4,"steps":[". D 5:2> 4:2 3:0 2:0","-","-","-","-","-","U 5:2> 4:2 3:0 2:0","-","-","-","-","-","6:0","-",". 6:2","-","D 6:3> x5:0 4:0 3:0 2:3","-","-","-","-","-","U 6:3> x5:0 4:0 3:0 2:3","-","-","-","-","-","D 6:3 x5:0 4:0 3:0 2:3","-","U 6:3 x5:0 4:0 3:0 2:3","-","5:0> 4:2> 3:2>","-","-","-","-","-","5:0> 4:2> 3:2>","-","-","-","-","-","5:0 4:2 3:2","-","5:0 4:2 3:2","-","5:3 4:5 3:5","-","-","-","5:3 4:5 3:5","-","5:3 4:5 3:5","5:3 4:5 3:5","4:0 3:2 2:3","-","-","-","D 6:3 x5:0 4:0 3:0 2:3","-","-","-","D 5:2> 4:2 3:0 2:0","-","-","-","-","-","U 5:2> 4:2 3:0 2:0","-","-","-","-","-","6:0","-",". 6:2","-","D 6:3> x5:0 4:0 3:0 2:3","-","-","-","-","-","U 6:3> x5:0 4:0 3:0 2:3","-","-","-","-","-","D 6:3 x5:0 4:0 3:0 2:3","-","U 6:3 x5:0 4:0 3:0 2:3","-","5:0> 4:2> 3:2>","-","-","-","-","-","5:0> 4:2> 3:2>","-","-","-","-","-","5:0 4:2 3:2","-","5:0 4:2 3:2","-"],"technique":"pick","neck":"played"},{"id":"sweet-child-solo:p36","name":"Part 10 picking","stepsPerBeat":4,"beatsPerBar":4,"steps":[". 2:15 1:15",". 3:14B16","-",". 2:15 1:15",". 3:14B16","-",". 1:15",". 2:15",". 3:14b16","3:b14","3:12p",". 4:14",". 3:14","3:12p",". 4:14pm","4:12pm",". 3:12B12.5 2:12B12.5","-","-","-",". 4:14","4:12p","4:/14","4:v","-","-","x4:0","x4:0",". 3:12","3:14h","3:12p",". 4:14",". 3:12B12.5","-","-","-",". 4:14","4:12p","4:14v","-","-","-","x4:0","x4:0",". 3:12","3:14h","3:12p",". 4:14",". 3:12B12.5","-",". 4:14","4:12p",". 3:14","3:14","3:12p","3:14h",". 2:12","2:12",". 3:14","3:12p",". 2:15","2:15","2:12p",". 3:14"],"technique":"pick","neck":"played","sections":[{"from":0,"vibrato":false,"levelDb":2.9}],"noteFingers":[[null,null,null,null,4,4],[null,null,null,3,null,null],null,[null,null,null,null,4,4],[null,null,null,3,null,null],null,[null,null,null,null,null,4],[null,null,null,null,4,null],[null,null,null,3,null,null],null,[null,null,null,1,null,null],[null,null,3,null,null,null],[null,null,null,3,null,null],[null,null,null,1,null,null],[null,null,3,null,null,null],[null,null,1,null,null,null],[null,null,null,1,1,null],null,null,null,[null,null,3,null,null,null],[null,null,1,null,null,null],[null,null,1,null,null,null],null,null,null,null,null,[null,null,null,1,null,null],[null,null,null,3,null,null],[null,null,null,1,null,null],[null,null,3,null,null,null],[null,null,null,1,null,null],null,null,null,[null,null,3,null,null,null],[null,null,1,null,null,null],[null,null,3,null,null,null],null,null,null,null,null,[null,null,null,1,null,null],[null,null,null,3,null,null],[null,null,null,1,null,null],[null,null,3,null,null,null],[null,null,null,1,null,null],null,[null,null,3,null,null,null],[null,null,1,null,null,null],[null,null,null,3,null,null],[null,null,null,3,null,null],[null,null,null,1,null,null],[null,null,null,3,null,null],[null,null,null,null,1,null],[null,null,null,null,1,null],[null,null,null,3,null,null],[null,null,null,1,null,null],[null,null,null,null,3,null],[null,null,null,null,3,null],[null,null,null,null,1,null],[null,null,null,3,null,null]],"shapes":[{"from":0,"to":8,"index":12,"places":[{"s":4,"f":15,"k":4},{"s":3,"f":14,"k":3},{"s":5,"f":15,"k":4}],"notes":[{"step":-6,"s":4,"f":15,"k":4},{"step":-5,"s":3,"f":14,"k":3},{"step":-3,"s":4,"f":15,"k":4},{"step":-3,"s":5,"f":15,"k":4},{"step":-2,"s":3,"f":14,"k":3},{"step":0,"s":4,"f":15,"k":4},{"step":0,"s":5,"f":15,"k":4},{"step":1,"s":3,"f":14,"k":3},{"step":3,"s":4,"f":15,"k":4},{"step":3,"s":5,"f":15,"k":4},{"step":4,"s":3,"f":14,"k":3},{"step":6,"s":5,"f":15,"k":4},{"step":7,"s":4,"f":15,"k":4}]},{"from":8,"to":156,"index":12,"places":[{"s":4,"f":15,"k":3},{"s":4,"f":12,"k":1},{"s":3,"f":14,"k":3},{"s":5,"f":12,"k":1},{"s":5,"f":15,"k":3},{"s":5,"f":14,"k":2},{"s":3,"f":12,"k":1},{"s":2,"f":14,"k":3},{"s":2,"f":12,"k":1}],"notes":[{"step":8,"s":3,"f":14,"k":3},{"step":10,"s":3,"f":12,"k":1},{"step":11,"s":2,"f":14,"k":3},{"step":12,"s":3,"f":14,"k":3},{"step":13,"s":3,"f":12,"k":1},{"step":14,"s":2,"f":14,"k":3},{"step":15,"s":2,"f":12,"k":1},{"step":16,"s":3,"f":12,"k":1},{"step":16,"s":4,"f":12,"k":1},{"step":20,"s":2,"f":14,"k":3},{"step":21,"s":2,"f":12,"k":1},{"step":22,"s":2,"f":14,"k":1,"from":12},{"step":28,"s":3,"f":12,"k":1},{"step":29,"s":3,"f":14,"k":3},{"step":30,"s":3,"f":12,"k":1},{"step":31,"s":2,"f":14,"k":3},{"step":32,"s":3,"f":12,"k":1},{"step":36,"s":2,"f":14,"k":3},{"step":37,"s":2,"f":12,"k":1},{"step":38,"s":2,"f":14,"k":3},{"step":44,"s":3,"f":12,"k":1},{"step":45,"s":3,"f":14,"k":3},{"step":46,"s":3,"f":12,"k":1},{"step":47,"s":2,"f":14,"k":3},{"step":48,"s":3,"f":12,"k":1},{"step":50,"s":2,"f":14,"k":3},{"step":51,"s":2,"f":12,"k":1},{"step":52,"s":3,"f":14,"k":3},{"step":53,"s":3,"f":14,"k":3},{"step":54,"s":3,"f":12,"k":1},{"step":55,"s":3,"f":14,"k":3},{"step":56,"s":4,"f":12,"k":1},{"step":57,"s":4,"f":12,"k":1},{"step":58,"s":3,"f":14,"k":3},{"step":59,"s":3,"f":12,"k":1},{"step":60,"s":4,"f":15,"k":3},{"step":61,"s":4,"f":15,"k":3},{"step":62,"s":4,"f":12,"k":1},{"step":63,"s":3,"f":14,"k":3},{"step":64,"s":5,"f":12,"k":1},{"step":65,"s":5,"f":12,"k":1},{"step":66,"s":4,"f":15,"k":3},{"step":67,"s":4,"f":12,"k":1},{"step":68,"s":5,"f":15,"k":3},{"step":69,"s":5,"f":15,"k":3},{"step":70,"s":5,"f":12,"k":1},{"step":72,"s":5,"f":15,"k":3},{"step":74,"s":5,"f":14,"k":2},{"step":75.5,"s":4,"f":15,"k":3},{"step":76,"s":5,"f":12,"k":1},{"step":77,"s":5,"f":15,"k":3},{"step":78,"s":5,"f":12,"k":1},{"step":79,"s":4,"f":15,"k":3},{"step":82,"s":5,"f":12,"k":1},{"step":82.66666666666667,"s":4,"f":15,"k":3},{"step":83.33333333333333,"s":4,"f":12,"k":1},{"step":84,"s":3,"f":14,"k":3},{"step":86,"s":5,"f":12,"k":1},{"step":86.66666666666667,"s":4,"f":15,"k":3},{"step":87.33333333333333,"s":4,"f":12,"k":1},{"step":88,"s":4,"f":15,"k":3},{"step":90,"s":5,"f":12,"k":1},{"step":90.66666666666667,"s":4,"f":15,"k":3},{"step":91.33333333333333,"s":4,"f":12,"k":1},{"step":92,"s":3,"f":14,"k":3},{"step":94,"s":5,"f":12,"k":1},{"step":94.66666666666667,"s":4,"f":15,"k":3},{"step":95.33333333333333,"s":4,"f":12,"k":1},{"step":96,"s":4,"f":15,"k":3},{"step":98,"s":5,"f":12,"k":1},{"step":98.66666666666667,"s":4,"f":15,"k":3},{"step":99.33333333333333,"s":4,"f":12,"k":1},{"step":100,"s":3,"f":14,"k":3},{"step":101,"s":5,"f":12,"k":1},{"step":102,"s":4,"f":15,"k":3},{"step":103,"s":4,"f":12,"k":1},{"step":104,"s":4,"f":15,"k":3},{"step":105,"s":5,"f":12,"k":1},{"step":106,"s":4,"f":15,"k":3},{"step":106.66666666666667,"s":4,"f":12,"k":1},{"step":107.33333333333333,"s":3,"f":14,"k":3},{"step":108,"s":4,"f":12,"k":1},{"step":108.66666666666667,"s":5,"f":12,"k":1},{"step":109.33333333333333,"s":4,"f":15,"k":3},{"step":110,"s":4,"f":12,"k":1},{"step":111,"s":5,"f":15,"k":3},{"step":121,"s":5,"f":15,"k":3},{"step":124,"s":5,"f":12,"k":1},{"step":124.66666666666667,"s":5,"f":15,"k":3},{"step":125.33333333333333,"s":5,"f":12,"k":1},{"step":126,"s":4,"f":15,"k":3},{"step":127,"s":5,"f":12,"k":1},{"step":128,"s":4,"f":15,"k":3},{"step":129,"s":5,"f":12,"k":1},{"step":130,"s":4,"f":15,"k":3},{"step":131,"s":4,"f":12,"k":1},{"step":132,"s":3,"f":14,"k":3},{"step":133.33333333333334,"s":3,"f":12,"k":1},{"step":134,"s":3,"f":14,"k":3},{"step":136,"s":4,"f":12,"k":1},{"step":137,"s":4,"f":15,"k":3},{"step":138,"s":3,"f":14,"k":3},{"step":140.66666666666666,"s":3,"f":12,"k":1},{"step":141.33333333333334,"s":2,"f":14,"k":3},{"step":142,"s":3,"f":14,"k":3},{"step":142.66666666666666,"s":3,"f":12,"k":1},{"step":143.33333333333334,"s":2,"f":14,"k":3},{"step":144,"s":3,"f":12,"k":1},{"step":152,"s":3,"f":2,"k":1,"from":12}]}]},{"id":"sweet-child-solo:p37","name":"Part 10 guitar 2","stepsPerBeat":4,"beatsPerBar":4,"steps":["5:3 4:5 3:5","-","-","-","5:3 4:5 3:5","-","5:3 4:5 3:5","5:3 4:5 3:5",". 4:0 3:2 2:3","-","-","-","D 6:3 x5:0 4:0 3:0 2:3","-","-","-",". D 5:2> 4:2 3:0 2:0","-","-","-","-","-","U 5:2> 4:2 3:0 2:0","-","-","-","-","-",". 6:0","-","6:2","-","D 6:3> x5:0 4:0 3:0 2:3","-","-","-","-","-","U 6:3> x5:0 4:0 3:0 2:3","-","-","-","-","-","D 6:3 x5:0 4:0 3:0 2:3","-","U 6:3 x5:0 4:0 3:0 2:3","-",". 5:0> 4:2> 3:2>","-","-","-","-","-","5:0> 4:2> 3:2>","-","-","-","-","-","5:0 4:2 3:2","-","5:0 4:2 3:2","-"],"technique":"pick","neck":"played"},{"id":"sweet-child-solo:p38","name":"Part 10 guitar 3","stepsPerBeat":4,"beatsPerBar":4,"steps":["5:3 4:5 3:5","-","-","-","5:3 4:5 3:5","-","5:3 4:5 3:5","5:3 4:5 3:5",". 4:0 3:2 2:3","-","-","-","D 6:3 x5:0 4:0 3:0 2:3","-","-","-",". D 5:2> 4:2 3:0 2:0","-","-","-","-","-","U 5:2> 4:2 3:0 2:0","-","-","-","-","-",". 6:0","-","6:2","-","D 6:3> x5:0 4:0 3:0 2:3","-","-","-","-","-","U 6:3> x5:0 4:0 3:0 2:3","-","-","-","-","-","D 6:3 x5:0 4:0 3:0 2:3","-","U 6:3 x5:0 4:0 3:0 2:3","-",". 5:0> 4:2> 3:2>","-","-","-","-","-","5:0> 4:2> 3:2>","-","-","-","-","-","5:0 4:2 3:2","-","5:0 4:2 3:2","-"],"technique":"pick","neck":"played"},{"id":"sweet-child-solo:p39","name":"Part 10 guitar 4","stepsPerBeat":4,"beatsPerBar":4,"steps":["5:3 4:5 3:5","-","-","-","5:3 4:5 3:5","-","5:3 4:5 3:5","5:3 4:5 3:5","4:0 3:2 2:3","-","-","-","D 6:3 x5:0 4:0 3:0 2:3","-","-","-","D 5:2> 4:2 3:0 2:0","-","-","-","-","-","U 5:2> 4:2 3:0 2:0","-","-","-","-","-","6:0","-",". 6:2","-","D 6:3> x5:0 4:0 3:0 2:3","-","-","-","-","-","U 6:3> x5:0 4:0 3:0 2:3","-","-","-","-","-","D 6:3 x5:0 4:0 3:0 2:3","-","U 6:3 x5:0 4:0 3:0 2:3","-","5:0> 4:2> 3:2>","-","-","-","-","-","5:0> 4:2> 3:2>","-","-","-","-","-","5:0 4:2 3:2","-","5:0 4:2 3:2","-"],"technique":"pick","neck":"played"},{"id":"sweet-child-solo:p40","name":"Part 11 picking","stepsPerBeat":8,"beatsPerBar":4,"steps":[". 1:12","-","1:12","-",". 2:15","-","2:12p","-",". 1:15","-","1:15","-","1:12p","-",".","-","1:15","-","-","-","1:14","-","-",". 2:15",". 1:12","-","1:15h","-","1:12p","-",". 2:15B17","-"],"technique":"pick","neck":"played","sections":[{"from":0,"levelDb":2.9}],"noteFingers":[[null,null,null,null,null,1],null,[null,null,null,null,null,1],null,[null,null,null,null,3,null],null,[null,null,null,null,1,null],null,[null,null,null,null,null,3],null,[null,null,null,null,null,3],null,[null,null,null,null,null,1],null,null,null,[null,null,null,null,null,3],null,null,null,[null,null,null,null,null,2],null,null,[null,null,null,null,3,null],[null,null,null,null,null,1],null,[null,null,null,null,null,3],null,[null,null,null,null,null,1],null,[null,null,null,null,3,null],null],"shapes":[{"from":0,"to":184,"index":12,"places":[{"s":4,"f":15,"k":3},{"s":4,"f":12,"k":1},{"s":3,"f":14,"k":3},{"s":5,"f":12,"k":1},{"s":5,"f":15,"k":3},{"s":5,"f":14,"k":2},{"s":3,"f":12,"k":1},{"s":2,"f":14,"k":3},{"s":2,"f":12,"k":1}],"notes":[{"step":-112,"s":3,"f":14,"k":3},{"step":-108,"s":3,"f":12,"k":1},{"step":-106,"s":2,"f":14,"k":3},{"step":-104,"s":3,"f":14,"k":3},{"step":-102,"s":3,"f":12,"k":1},{"step":-100,"s":2,"f":14,"k":3},{"step":-98,"s":2,"f":12,"k":1},{"step":-96,"s":3,"f":12,"k":1},{"step":-96,"s":4,"f":12,"k":1},{"step":-88,"s":2,"f":14,"k":3},{"step":-86,"s":2,"f":12,"k":1},{"step":-84,"s":2,"f":14,"k":1,"from":12},{"step":-72,"s":3,"f":12,"k":1},{"step":-70,"s":3,"f":14,"k":3},{"step":-68,"s":3,"f":12,"k":1},{"step":-66,"s":2,"f":14,"k":3},{"step":-64,"s":3,"f":12,"k":1},{"step":-56,"s":2,"f":14,"k":3},{"step":-54,"s":2,"f":12,"k":1},{"step":-52,"s":2,"f":14,"k":3},{"step":-40,"s":3,"f":12,"k":1},{"step":-38,"s":3,"f":14,"k":3},{"step":-36,"s":3,"f":12,"k":1},{"step":-34,"s":2,"f":14,"k":3},{"step":-32,"s":3,"f":12,"k":1},{"step":-28,"s":2,"f":14,"k":3},{"step":-26,"s":2,"f":12,"k":1},{"step":-24,"s":3,"f":14,"k":3},{"step":-22,"s":3,"f":14,"k":3},{"step":-20,"s":3,"f":12,"k":1},{"step":-18,"s":3,"f":14,"k":3},{"step":-16,"s":4,"f":12,"k":1},{"step":-14,"s":4,"f":12,"k":1},{"step":-12,"s":3,"f":14,"k":3},{"step":-10,"s":3,"f":12,"k":1},{"step":-8,"s":4,"f":15,"k":3},{"step":-6,"s":4,"f":15,"k":3},{"step":-4,"s":4,"f":12,"k":1},{"step":-2,"s":3,"f":14,"k":3},{"step":0,"s":5,"f":12,"k":1},{"step":2,"s":5,"f":12,"k":1},{"step":4,"s":4,"f":15,"k":3},{"step":6,"s":4,"f":12,"k":1},{"step":8,"s":5,"f":15,"k":3},{"step":10,"s":5,"f":15,"k":3},{"step":12,"s":5,"f":12,"k":1},{"step":16,"s":5,"f":15,"k":3},{"step":20,"s":5,"f":14,"k":2},{"step":23,"s":4,"f":15,"k":3},{"step":24,"s":5,"f":12,"k":1},{"step":26,"s":5,"f":15,"k":3},{"step":28,"s":5,"f":12,"k":1},{"step":30,"s":4,"f":15,"k":3},{"step":36,"s":5,"f":12,"k":1},{"step":37.333333333333336,"s":4,"f":15,"k":3},{"step":38.666666666666664,"s":4,"f":12,"k":1},{"step":40,"s":3,"f":14,"k":3},{"step":44,"s":5,"f":12,"k":1},{"step":45.333333333333336,"s":4,"f":15,"k":3},{"step":46.666666666666664,"s":4,"f":12,"k":1},{"step":48,"s":4,"f":15,"k":3},{"step":52,"s":5,"f":12,"k":1},{"step":53.333333333333336,"s":4,"f":15,"k":3},{"step":54.666666666666664,"s":4,"f":12,"k":1},{"step":56,"s":3,"f":14,"k":3},{"step":60,"s":5,"f":12,"k":1},{"step":61.333333333333336,"s":4,"f":15,"k":3},{"step":62.666666666666664,"s":4,"f":12,"k":1},{"step":64,"s":4,"f":15,"k":3},{"step":68,"s":5,"f":12,"k":1},{"step":69.33333333333333,"s":4,"f":15,"k":3},{"step":70.66666666666667,"s":4,"f":12,"k":1},{"step":72,"s":3,"f":14,"k":3},{"step":74,"s":5,"f":12,"k":1},{"step":76,"s":4,"f":15,"k":3},{"step":78,"s":4,"f":12,"k":1},{"step":80,"s":4,"f":15,"k":3},{"step":82,"s":5,"f":12,"k":1},{"step":84,"s":4,"f":15,"k":3},{"step":85.33333333333333,"s":4,"f":12,"k":1},{"step":86.66666666666667,"s":3,"f":14,"k":3},{"step":88,"s":4,"f":12,"k":1},{"step":89.33333333333333,"s":5,"f":12,"k":1},{"step":90.66666666666667,"s":4,"f":15,"k":3},{"step":92,"s":4,"f":12,"k":1},{"step":94,"s":5,"f":15,"k":3},{"step":114,"s":5,"f":15,"k":3},{"step":120,"s":5,"f":12,"k":1},{"step":121.33333333333333,"s":5,"f":15,"k":3},{"step":122.66666666666667,"s":5,"f":12,"k":1},{"step":124,"s":4,"f":15,"k":3},{"step":126,"s":5,"f":12,"k":1},{"step":128,"s":4,"f":15,"k":3},{"step":130,"s":5,"f":12,"k":1},{"step":132,"s":4,"f":15,"k":3},{"step":134,"s":4,"f":12,"k":1},{"step":136,"s":3,"f":14,"k":3},{"step":138.66666666666666,"s":3,"f":12,"k":1},{"step":140,"s":3,"f":14,"k":3},{"step":144,"s":4,"f":12,"k":1},{"step":146,"s":4,"f":15,"k":3},{"step":148,"s":3,"f":14,"k":3},{"step":153.33333333333334,"s":3,"f":12,"k":1},{"step":154.66666666666666,"s":2,"f":14,"k":3},{"step":156,"s":3,"f":14,"k":3},{"step":157.33333333333334,"s":3,"f":12,"k":1},{"step":158.66666666666666,"s":2,"f":14,"k":3},{"step":160,"s":3,"f":12,"k":1},{"step":176,"s":3,"f":2,"k":1,"from":12}]}]},{"id":"sweet-child-solo:p41","name":"Part 11 guitar 2","stepsPerBeat":4,"beatsPerBar":4,"steps":["5:3 4:5 3:5","-","-","-","5:3 4:5 3:5","-","5:3 4:5 3:5","5:3 4:5 3:5",". 4:0 3:2 2:3","-","-","-","D 6:3 x5:0 4:0 3:0 2:3","-","-","-"],"technique":"pick","neck":"played"},{"id":"sweet-child-solo:p42","name":"Part 11 guitar 3","stepsPerBeat":4,"beatsPerBar":4,"steps":["5:3 4:5 3:5","-","-","-","5:3 4:5 3:5","-","5:3 4:5 3:5","5:3 4:5 3:5",". 4:0 3:2 2:3","-","-","-","D 6:3 x5:0 4:0 3:0 2:3","-","-","-"],"technique":"pick","neck":"played"},{"id":"sweet-child-solo:p43","name":"Part 11 guitar 4","stepsPerBeat":4,"beatsPerBar":4,"steps":["5:3 4:5 3:5","-","-","-","5:3 4:5 3:5","-","5:3 4:5 3:5","5:3 4:5 3:5","4:0 3:2 2:3","-","-","-","D 6:3 x5:0 4:0 3:0 2:3","-","-","-"],"technique":"pick","neck":"played"},{"id":"sweet-child-solo:p44","name":"Part 12 picking","stepsPerBeat":6,"beatsPerBar":4,"steps":["-","-","-",". 1:12",". 2:15","2:12p",". 3:14B16","-","-",". 1:12",". 2:15","2:12p","2:15B17","-","-",". 1:12",". 2:15","2:12p",". 3:14B16","-","-",". 1:12",". 2:15","2:12p"],"technique":"pick","neck":"played","sections":[{"from":0,"levelDb":2.9}],"noteFingers":[null,null,null,[null,null,null,null,null,1],[null,null,null,null,3,null],[null,null,null,null,1,null],[null,null,null,3,null,null],null,null,[null,null,null,null,null,1],[null,null,null,null,3,null],[null,null,null,null,1,null],[null,null,null,null,3,null],null,null,[null,null,null,null,null,1],[null,null,null,null,3,null],[null,null,null,null,1,null],[null,null,null,3,null,null],null,null,[null,null,null,null,null,1],[null,null,null,null,3,null],[null,null,null,null,1,null]],"shapes":[{"from":3,"to":114,"index":12,"places":[{"s":4,"f":15,"k":3},{"s":4,"f":12,"k":1},{"s":3,"f":14,"k":3},{"s":5,"f":12,"k":1},{"s":5,"f":15,"k":3},{"s":5,"f":14,"k":2},{"s":3,"f":12,"k":1},{"s":2,"f":14,"k":3},{"s":2,"f":12,"k":1}],"notes":[{"step":-108,"s":3,"f":14,"k":3},{"step":-105,"s":3,"f":12,"k":1},{"step":-103.5,"s":2,"f":14,"k":3},{"step":-102,"s":3,"f":14,"k":3},{"step":-100.5,"s":3,"f":12,"k":1},{"step":-99,"s":2,"f":14,"k":3},{"step":-97.5,"s":2,"f":12,"k":1},{"step":-96,"s":3,"f":12,"k":1},{"step":-96,"s":4,"f":12,"k":1},{"step":-90,"s":2,"f":14,"k":3},{"step":-88.5,"s":2,"f":12,"k":1},{"step":-87,"s":2,"f":14,"k":1,"from":12},{"step":-78,"s":3,"f":12,"k":1},{"step":-76.5,"s":3,"f":14,"k":3},{"step":-75,"s":3,"f":12,"k":1},{"step":-73.5,"s":2,"f":14,"k":3},{"step":-72,"s":3,"f":12,"k":1},{"step":-66,"s":2,"f":14,"k":3},{"step":-64.5,"s":2,"f":12,"k":1},{"step":-63,"s":2,"f":14,"k":3},{"step":-54,"s":3,"f":12,"k":1},{"step":-52.5,"s":3,"f":14,"k":3},{"step":-51,"s":3,"f":12,"k":1},{"step":-49.5,"s":2,"f":14,"k":3},{"step":-48,"s":3,"f":12,"k":1},{"step":-45,"s":2,"f":14,"k":3},{"step":-43.5,"s":2,"f":12,"k":1},{"step":-42,"s":3,"f":14,"k":3},{"step":-40.5,"s":3,"f":14,"k":3},{"step":-39,"s":3,"f":12,"k":1},{"step":-37.5,"s":3,"f":14,"k":3},{"step":-36,"s":4,"f":12,"k":1},{"step":-34.5,"s":4,"f":12,"k":1},{"step":-33,"s":3,"f":14,"k":3},{"step":-31.5,"s":3,"f":12,"k":1},{"step":-30,"s":4,"f":15,"k":3},{"step":-28.5,"s":4,"f":15,"k":3},{"step":-27,"s":4,"f":12,"k":1},{"step":-25.5,"s":3,"f":14,"k":3},{"step":-24,"s":5,"f":12,"k":1},{"step":-22.5,"s":5,"f":12,"k":1},{"step":-21,"s":4,"f":15,"k":3},{"step":-19.5,"s":4,"f":12,"k":1},{"step":-18,"s":5,"f":15,"k":3},{"step":-16.5,"s":5,"f":15,"k":3},{"step":-15,"s":5,"f":12,"k":1},{"step":-12,"s":5,"f":15,"k":3},{"step":-9,"s":5,"f":14,"k":2},{"step":-6.75,"s":4,"f":15,"k":3},{"step":-6,"s":5,"f":12,"k":1},{"step":-4.5,"s":5,"f":15,"k":3},{"step":-3,"s":5,"f":12,"k":1},{"step":-1.5,"s":4,"f":15,"k":3},{"step":3,"s":5,"f":12,"k":1},{"step":4,"s":4,"f":15,"k":3},{"step":5,"s":4,"f":12,"k":1},{"step":6,"s":3,"f":14,"k":3},{"step":9,"s":5,"f":12,"k":1},{"step":10,"s":4,"f":15,"k":3},{"step":11,"s":4,"f":12,"k":1},{"step":12,"s":4,"f":15,"k":3},{"step":15,"s":5,"f":12,"k":1},{"step":16,"s":4,"f":15,"k":3},{"step":17,"s":4,"f":12,"k":1},{"step":18,"s":3,"f":14,"k":3},{"step":21,"s":5,"f":12,"k":1},{"step":22,"s":4,"f":15,"k":3},{"step":23,"s":4,"f":12,"k":1},{"step":24,"s":4,"f":15,"k":3},{"step":27,"s":5,"f":12,"k":1},{"step":28,"s":4,"f":15,"k":3},{"step":29,"s":4,"f":12,"k":1},{"step":30,"s":3,"f":14,"k":3},{"step":31.5,"s":5,"f":12,"k":1},{"step":33,"s":4,"f":15,"k":3},{"step":34.5,"s":4,"f":12,"k":1},{"step":36,"s":4,"f":15,"k":3},{"step":37.5,"s":5,"f":12,"k":1},{"step":39,"s":4,"f":15,"k":3},{"step":40,"s":4,"f":12,"k":1},{"step":41,"s":3,"f":14,"k":3},{"step":42,"s":4,"f":12,"k":1},{"step":43,"s":5,"f":12,"k":1},{"step":44,"s":4,"f":15,"k":3},{"step":45,"s":4,"f":12,"k":1},{"step":46.5,"s":5,"f":15,"k":3},{"step":61.5,"s":5,"f":15,"k":3},{"step":66,"s":5,"f":12,"k":1},{"step":67,"s":5,"f":15,"k":3},{"step":68,"s":5,"f":12,"k":1},{"step":69,"s":4,"f":15,"k":3},{"step":70.5,"s":5,"f":12,"k":1},{"step":72,"s":4,"f":15,"k":3},{"step":73.5,"s":5,"f":12,"k":1},{"step":75,"s":4,"f":15,"k":3},{"step":76.5,"s":4,"f":12,"k":1},{"step":78,"s":3,"f":14,"k":3},{"step":80,"s":3,"f":12,"k":1},{"step":81,"s":3,"f":14,"k":3},{"step":84,"s":4,"f":12,"k":1},{"step":85.5,"s":4,"f":15,"k":3},{"step":87,"s":3,"f":14,"k":3},{"step":91,"s":3,"f":12,"k":1},{"step":92,"s":2,"f":14,"k":3},{"step":93,"s":3,"f":14,"k":3},{"step":94,"s":3,"f":12,"k":1},{"step":95,"s":2,"f":14,"k":3},{"step":96,"s":3,"f":12,"k":1},{"step":108,"s":3,"f":2,"k":1,"from":12}]}]},{"id":"sweet-child-solo:p45","name":"Part 12 guitar 2","stepsPerBeat":2,"beatsPerBar":4,"steps":[". D 5:2> 4:2 3:0 2:0","-","-","U 5:2> 4:2 3:0 2:0","-","-",". 6:0","6:2"],"technique":"pick","neck":"played"},{"id":"sweet-child-solo:p46","name":"Part 12 guitar 3","stepsPerBeat":2,"beatsPerBar":4,"steps":[". D 5:2> 4:2 3:0 2:0","-","-","U 5:2> 4:2 3:0 2:0","-","-",". 6:0","6:2"],"technique":"pick","neck":"played"},{"id":"sweet-child-solo:p47","name":"Part 12 guitar 4","stepsPerBeat":2,"beatsPerBar":4,"steps":["D 5:2> 4:2 3:0 2:0","-","-","U 5:2> 4:2 3:0 2:0","-","-","6:0",". 6:2"],"technique":"pick","neck":"played"},{"id":"sweet-child-solo:p48","name":"Part 13 picking","stepsPerBeat":12,"beatsPerBar":4,"steps":["2:15B17","-","-","-","-","-",". 1:12","-",". 2:15","-","2:12p","-",". 3:14b16","-","-",". 1:12","-","-",". 2:15","-","-","2:12p","-","-","2:15b17","-","-",". 1:12","-","-",". 2:15","-","2:12p","-",". 3:14q16","-",". 2:12","-",". 1:12","-",". 2:15","-","2:12p","-","-",". 1:15b17","-","-","-","-","-","-","-","-","-","-","-","-","-","-","-","-","-","-","-","-","-","-","-","-","-","-","-","-","-","1:15V","-","-","-","-","-","-","-","-","1:12","-","1:15h","-","1:12p","-",". 2:15","-","-",". 1:12","-","-"],"technique":"pick","neck":"played","sections":[{"from":0,"vibrato":false,"levelDb":2.9}],"noteFingers":[[null,null,null,null,3,null],null,null,null,null,null,[null,null,null,null,null,1],null,[null,null,null,null,3,null],null,[null,null,null,null,1,null],null,[null,null,null,3,null,null],null,null,[null,null,null,null,null,1],null,null,[null,null,null,null,3,null],null,null,[null,null,null,null,1,null],null,null,[null,null,null,null,3,null],null,null,[null,null,null,null,null,1],null,null,[null,null,null,null,3,null],null,[null,null,null,null,1,null],null,[null,null,null,3,null,null],null,[null,null,null,null,1,null],null,[null,null,null,null,null,1],null,[null,null,null,null,3,null],null,[null,null,null,null,1,null],null,null,[null,null,null,null,null,3],null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,[null,null,null,null,null,3],null,null,null,null,null,null,null,null,[null,null,null,null,null,1],null,[null,null,null,null,null,3],null,[null,null,null,null,null,1],null,[null,null,null,null,3,null],null,null,[null,null,null,null,null,1],null,null],"shapes":[{"from":0,"to":180,"index":12,"places":[{"s":4,"f":15,"k":3},{"s":4,"f":12,"k":1},{"s":3,"f":14,"k":3},{"s":5,"f":12,"k":1},{"s":5,"f":15,"k":3},{"s":5,"f":14,"k":2},{"s":3,"f":12,"k":1},{"s":2,"f":14,"k":3},{"s":2,"f":12,"k":1}],"notes":[{"step":-264,"s":3,"f":14,"k":3},{"step":-258,"s":3,"f":12,"k":1},{"step":-255,"s":2,"f":14,"k":3},{"step":-252,"s":3,"f":14,"k":3},{"step":-249,"s":3,"f":12,"k":1},{"step":-246,"s":2,"f":14,"k":3},{"step":-243,"s":2,"f":12,"k":1},{"step":-240,"s":3,"f":12,"k":1},{"step":-240,"s":4,"f":12,"k":1},{"step":-228,"s":2,"f":14,"k":3},{"step":-225,"s":2,"f":12,"k":1},{"step":-222,"s":2,"f":14,"k":1,"from":12},{"step":-204,"s":3,"f":12,"k":1},{"step":-201,"s":3,"f":14,"k":3},{"step":-198,"s":3,"f":12,"k":1},{"step":-195,"s":2,"f":14,"k":3},{"step":-192,"s":3,"f":12,"k":1},{"step":-180,"s":2,"f":14,"k":3},{"step":-177,"s":2,"f":12,"k":1},{"step":-174,"s":2,"f":14,"k":3},{"step":-156,"s":3,"f":12,"k":1},{"step":-153,"s":3,"f":14,"k":3},{"step":-150,"s":3,"f":12,"k":1},{"step":-147,"s":2,"f":14,"k":3},{"step":-144,"s":3,"f":12,"k":1},{"step":-138,"s":2,"f":14,"k":3},{"step":-135,"s":2,"f":12,"k":1},{"step":-132,"s":3,"f":14,"k":3},{"step":-129,"s":3,"f":14,"k":3},{"step":-126,"s":3,"f":12,"k":1},{"step":-123,"s":3,"f":14,"k":3},{"step":-120,"s":4,"f":12,"k":1},{"step":-117,"s":4,"f":12,"k":1},{"step":-114,"s":3,"f":14,"k":3},{"step":-111,"s":3,"f":12,"k":1},{"step":-108,"s":4,"f":15,"k":3},{"step":-105,"s":4,"f":15,"k":3},{"step":-102,"s":4,"f":12,"k":1},{"step":-99,"s":3,"f":14,"k":3},{"step":-96,"s":5,"f":12,"k":1},{"step":-93,"s":5,"f":12,"k":1},{"step":-90,"s":4,"f":15,"k":3},{"step":-87,"s":4,"f":12,"k":1},{"step":-84,"s":5,"f":15,"k":3},{"step":-81,"s":5,"f":15,"k":3},{"step":-78,"s":5,"f":12,"k":1},{"step":-72,"s":5,"f":15,"k":3},{"step":-66,"s":5,"f":14,"k":2},{"step":-61.5,"s":4,"f":15,"k":3},{"step":-60,"s":5,"f":12,"k":1},{"step":-57,"s":5,"f":15,"k":3},{"step":-54,"s":5,"f":12,"k":1},{"step":-51,"s":4,"f":15,"k":3},{"step":-42,"s":5,"f":12,"k":1},{"step":-40,"s":4,"f":15,"k":3},{"step":-38,"s":4,"f":12,"k":1},{"step":-36,"s":3,"f":14,"k":3},{"step":-30,"s":5,"f":12,"k":1},{"step":-28,"s":4,"f":15,"k":3},{"step":-26,"s":4,"f":12,"k":1},{"step":-24,"s":4,"f":15,"k":3},{"step":-18,"s":5,"f":12,"k":1},{"step":-16,"s":4,"f":15,"k":3},{"step":-14,"s":4,"f":12,"k":1},{"step":-12,"s":3,"f":14,"k":3},{"step":-6,"s":5,"f":12,"k":1},{"step":-4,"s":4,"f":15,"k":3},{"step":-2,"s":4,"f":12,"k":1},{"step":0,"s":4,"f":15,"k":3},{"step":6,"s":5,"f":12,"k":1},{"step":8,"s":4,"f":15,"k":3},{"step":10,"s":4,"f":12,"k":1},{"step":12,"s":3,"f":14,"k":3},{"step":15,"s":5,"f":12,"k":1},{"step":18,"s":4,"f":15,"k":3},{"step":21,"s":4,"f":12,"k":1},{"step":24,"s":4,"f":15,"k":3},{"step":27,"s":5,"f":12,"k":1},{"step":30,"s":4,"f":15,"k":3},{"step":32,"s":4,"f":12,"k":1},{"step":34,"s":3,"f":14,"k":3},{"step":36,"s":4,"f":12,"k":1},{"step":38,"s":5,"f":12,"k":1},{"step":40,"s":4,"f":15,"k":3},{"step":42,"s":4,"f":12,"k":1},{"step":45,"s":5,"f":15,"k":3},{"step":75,"s":5,"f":15,"k":3},{"step":84,"s":5,"f":12,"k":1},{"step":86,"s":5,"f":15,"k":3},{"step":88,"s":5,"f":12,"k":1},{"step":90,"s":4,"f":15,"k":3},{"step":93,"s":5,"f":12,"k":1},{"step":96,"s":4,"f":15,"k":3},{"step":99,"s":5,"f":12,"k":1},{"step":102,"s":4,"f":15,"k":3},{"step":105,"s":4,"f":12,"k":1},{"step":108,"s":3,"f":14,"k":3},{"step":112,"s":3,"f":12,"k":1},{"step":114,"s":3,"f":14,"k":3},{"step":120,"s":4,"f":12,"k":1},{"step":123,"s":4,"f":15,"k":3},{"step":126,"s":3,"f":14,"k":3},{"step":134,"s":3,"f":12,"k":1},{"step":136,"s":2,"f":14,"k":3},{"step":138,"s":3,"f":14,"k":3},{"step":140,"s":3,"f":12,"k":1},{"step":142,"s":2,"f":14,"k":3},{"step":144,"s":3,"f":12,"k":1},{"step":168,"s":3,"f":2,"k":1,"from":12}]}]},{"id":"sweet-child-solo:p49","name":"Part 13 guitar 2","stepsPerBeat":2,"beatsPerBar":4,"steps":["D 6:3> x5:0 4:0 3:0 2:3","-","-","U 6:3> x5:0 4:0 3:0 2:3","-","-","D 6:3 x5:0 4:0 3:0 2:3","U 6:3 x5:0 4:0 3:0 2:3",". 5:0> 4:2> 3:2>","-","-","5:0> 4:2> 3:2>","-","-","5:0 4:2 3:2","5:0 4:2 3:2"],"technique":"pick","neck":"played"},{"id":"sweet-child-solo:p50","name":"Part 13 guitar 3","stepsPerBeat":2,"beatsPerBar":4,"steps":["D 6:3> x5:0 4:0 3:0 2:3","-","-","U 6:3> x5:0 4:0 3:0 2:3","-","-","D 6:3 x5:0 4:0 3:0 2:3","U 6:3 x5:0 4:0 3:0 2:3",". 5:0> 4:2> 3:2>","-","-","5:0> 4:2> 3:2>","-","-","5:0 4:2 3:2","5:0 4:2 3:2"],"technique":"pick","neck":"played"},{"id":"sweet-child-solo:p51","name":"Part 13 guitar 4","stepsPerBeat":2,"beatsPerBar":4,"steps":["D 6:3> x5:0 4:0 3:0 2:3","-","-","U 6:3> x5:0 4:0 3:0 2:3","-","-","D 6:3 x5:0 4:0 3:0 2:3","U 6:3 x5:0 4:0 3:0 2:3","5:0> 4:2> 3:2>","-","-","5:0> 4:2> 3:2>","-","-","5:0 4:2 3:2","5:0 4:2 3:2"],"technique":"pick","neck":"played"},{"id":"sweet-child-solo:p52","name":"Part 14 picking","stepsPerBeat":12,"beatsPerBar":4,"steps":[". 2:15b17","-","-",". 1:12","-","-",". 2:15","-","-","2:12p","-","-",". 3:14b16","-","3:b14","-","3:12p","-","3:14B15.5","-","-","-","-","-",". 2:12","-","-","2:15","-","-",". 3:14b16","-","-","-","3:b14","-","-","-","3:12p","-",". 4:14","-",". 3:14","-","3:12p","-",". 4:14","-"],"technique":"pick","neck":"played","sections":[{"from":0,"levelDb":2.9}],"noteFingers":[[null,null,null,null,3,null],null,null,[null,null,null,null,null,1],null,null,[null,null,null,null,3,null],null,null,[null,null,null,null,1,null],null,null,[null,null,null,3,null,null],null,null,null,[null,null,null,1,null,null],null,[null,null,null,3,null,null],null,null,null,null,null,[null,null,null,null,1,null],null,null,[null,null,null,null,3,null],null,null,[null,null,null,3,null,null],null,null,null,null,null,null,null,[null,null,null,1,null,null],null,[null,null,3,null,null,null],null,[null,null,null,3,null,null],null,[null,null,null,1,null,null],null,[null,null,3,null,null,null],null],"shapes":[{"from":0,"to":84,"index":12,"places":[{"s":4,"f":15,"k":3},{"s":4,"f":12,"k":1},{"s":3,"f":14,"k":3},{"s":5,"f":12,"k":1},{"s":5,"f":15,"k":3},{"s":5,"f":14,"k":2},{"s":3,"f":12,"k":1},{"s":2,"f":14,"k":3},{"s":2,"f":12,"k":1}],"notes":[{"step":-360,"s":3,"f":14,"k":3},{"step":-354,"s":3,"f":12,"k":1},{"step":-351,"s":2,"f":14,"k":3},{"step":-348,"s":3,"f":14,"k":3},{"step":-345,"s":3,"f":12,"k":1},{"step":-342,"s":2,"f":14,"k":3},{"step":-339,"s":2,"f":12,"k":1},{"step":-336,"s":3,"f":12,"k":1},{"step":-336,"s":4,"f":12,"k":1},{"step":-324,"s":2,"f":14,"k":3},{"step":-321,"s":2,"f":12,"k":1},{"step":-318,"s":2,"f":14,"k":1,"from":12},{"step":-300,"s":3,"f":12,"k":1},{"step":-297,"s":3,"f":14,"k":3},{"step":-294,"s":3,"f":12,"k":1},{"step":-291,"s":2,"f":14,"k":3},{"step":-288,"s":3,"f":12,"k":1},{"step":-276,"s":2,"f":14,"k":3},{"step":-273,"s":2,"f":12,"k":1},{"step":-270,"s":2,"f":14,"k":3},{"step":-252,"s":3,"f":12,"k":1},{"step":-249,"s":3,"f":14,"k":3},{"step":-246,"s":3,"f":12,"k":1},{"step":-243,"s":2,"f":14,"k":3},{"step":-240,"s":3,"f":12,"k":1},{"step":-234,"s":2,"f":14,"k":3},{"step":-231,"s":2,"f":12,"k":1},{"step":-228,"s":3,"f":14,"k":3},{"step":-225,"s":3,"f":14,"k":3},{"step":-222,"s":3,"f":12,"k":1},{"step":-219,"s":3,"f":14,"k":3},{"step":-216,"s":4,"f":12,"k":1},{"step":-213,"s":4,"f":12,"k":1},{"step":-210,"s":3,"f":14,"k":3},{"step":-207,"s":3,"f":12,"k":1},{"step":-204,"s":4,"f":15,"k":3},{"step":-201,"s":4,"f":15,"k":3},{"step":-198,"s":4,"f":12,"k":1},{"step":-195,"s":3,"f":14,"k":3},{"step":-192,"s":5,"f":12,"k":1},{"step":-189,"s":5,"f":12,"k":1},{"step":-186,"s":4,"f":15,"k":3},{"step":-183,"s":4,"f":12,"k":1},{"step":-180,"s":5,"f":15,"k":3},{"step":-177,"s":5,"f":15,"k":3},{"step":-174,"s":5,"f":12,"k":1},{"step":-168,"s":5,"f":15,"k":3},{"step":-162,"s":5,"f":14,"k":2},{"step":-157.5,"s":4,"f":15,"k":3},{"step":-156,"s":5,"f":12,"k":1},{"step":-153,"s":5,"f":15,"k":3},{"step":-150,"s":5,"f":12,"k":1},{"step":-147,"s":4,"f":15,"k":3},{"step":-138,"s":5,"f":12,"k":1},{"step":-136,"s":4,"f":15,"k":3},{"step":-134,"s":4,"f":12,"k":1},{"step":-132,"s":3,"f":14,"k":3},{"step":-126,"s":5,"f":12,"k":1},{"step":-124,"s":4,"f":15,"k":3},{"step":-122,"s":4,"f":12,"k":1},{"step":-120,"s":4,"f":15,"k":3},{"step":-114,"s":5,"f":12,"k":1},{"step":-112,"s":4,"f":15,"k":3},{"step":-110,"s":4,"f":12,"k":1},{"step":-108,"s":3,"f":14,"k":3},{"step":-102,"s":5,"f":12,"k":1},{"step":-100,"s":4,"f":15,"k":3},{"step":-98,"s":4,"f":12,"k":1},{"step":-96,"s":4,"f":15,"k":3},{"step":-90,"s":5,"f":12,"k":1},{"step":-88,"s":4,"f":15,"k":3},{"step":-86,"s":4,"f":12,"k":1},{"step":-84,"s":3,"f":14,"k":3},{"step":-81,"s":5,"f":12,"k":1},{"step":-78,"s":4,"f":15,"k":3},{"step":-75,"s":4,"f":12,"k":1},{"step":-72,"s":4,"f":15,"k":3},{"step":-69,"s":5,"f":12,"k":1},{"step":-66,"s":4,"f":15,"k":3},{"step":-64,"s":4,"f":12,"k":1},{"step":-62,"s":3,"f":14,"k":3},{"step":-60,"s":4,"f":12,"k":1},{"step":-58,"s":5,"f":12,"k":1},{"step":-56,"s":4,"f":15,"k":3},{"step":-54,"s":4,"f":12,"k":1},{"step":-51,"s":5,"f":15,"k":3},{"step":-21,"s":5,"f":15,"k":3},{"step":-12,"s":5,"f":12,"k":1},{"step":-10,"s":5,"f":15,"k":3},{"step":-8,"s":5,"f":12,"k":1},{"step":-6,"s":4,"f":15,"k":3},{"step":-3,"s":5,"f":12,"k":1},{"step":0,"s":4,"f":15,"k":3},{"step":3,"s":5,"f":12,"k":1},{"step":6,"s":4,"f":15,"k":3},{"step":9,"s":4,"f":12,"k":1},{"step":12,"s":3,"f":14,"k":3},{"step":16,"s":3,"f":12,"k":1},{"step":18,"s":3,"f":14,"k":3},{"step":24,"s":4,"f":12,"k":1},{"step":27,"s":4,"f":15,"k":3},{"step":30,"s":3,"f":14,"k":3},{"step":38,"s":3,"f":12,"k":1},{"step":40,"s":2,"f":14,"k":3},{"step":42,"s":3,"f":14,"k":3},{"step":44,"s":3,"f":12,"k":1},{"step":46,"s":2,"f":14,"k":3},{"step":48,"s":3,"f":12,"k":1},{"step":72,"s":3,"f":2,"k":1,"from":12}]}]},{"id":"sweet-child-solo:p53","name":"Part 14 guitar 2","stepsPerBeat":4,"beatsPerBar":4,"steps":["5:3 4:5 3:5","-","-","-","5:3 4:5 3:5","-","5:3 4:5 3:5","5:3 4:5 3:5",". 4:0 3:2 2:3","-","-","-","D 6:3 x5:0 4:0 3:0 2:3","-","-","-"],"technique":"pick","neck":"played"},{"id":"sweet-child-solo:p54","name":"Part 14 guitar 3","stepsPerBeat":4,"beatsPerBar":4,"steps":["5:3 4:5 3:5","-","-","-","5:3 4:5 3:5","-","5:3 4:5 3:5","5:3 4:5 3:5",". 4:0 3:2 2:3","-","-","-","D 6:3 x5:0 4:0 3:0 2:3","-","-","-"],"technique":"pick","neck":"played"},{"id":"sweet-child-solo:p55","name":"Part 14 guitar 4","stepsPerBeat":4,"beatsPerBar":4,"steps":["5:3 4:5 3:5","-","-","-","5:3 4:5 3:5","-","5:3 4:5 3:5","5:3 4:5 3:5","4:0 3:2 2:3","-","-","-","D 6:3 x5:0 4:0 3:0 2:3","-","-","-"],"technique":"pick","neck":"played"},{"id":"sweet-child-solo:p56","name":"Part 15 picking","stepsPerBeat":2,"beatsPerBar":4,"steps":[". 3:12","-","-","-","3:12/2","-",".","-"],"technique":"pick","neck":"played","sections":[{"from":0,"levelDb":2.9}],"noteFingers":[[null,null,null,1,null,null],null,null,null,[null,null,null,1,null,null],null,null,null],"shapes":[{"from":0,"to":6,"index":12,"places":[{"s":4,"f":15,"k":3},{"s":4,"f":12,"k":1},{"s":3,"f":14,"k":3},{"s":5,"f":12,"k":1},{"s":5,"f":15,"k":3},{"s":5,"f":14,"k":2},{"s":3,"f":12,"k":1},{"s":2,"f":14,"k":3},{"s":2,"f":12,"k":1}],"notes":[{"step":-68,"s":3,"f":14,"k":3},{"step":-67,"s":3,"f":12,"k":1},{"step":-66.5,"s":2,"f":14,"k":3},{"step":-66,"s":3,"f":14,"k":3},{"step":-65.5,"s":3,"f":12,"k":1},{"step":-65,"s":2,"f":14,"k":3},{"step":-64.5,"s":2,"f":12,"k":1},{"step":-64,"s":3,"f":12,"k":1},{"step":-64,"s":4,"f":12,"k":1},{"step":-62,"s":2,"f":14,"k":3},{"step":-61.5,"s":2,"f":12,"k":1},{"step":-61,"s":2,"f":14,"k":1,"from":12},{"step":-58,"s":3,"f":12,"k":1},{"step":-57.5,"s":3,"f":14,"k":3},{"step":-57,"s":3,"f":12,"k":1},{"step":-56.5,"s":2,"f":14,"k":3},{"step":-56,"s":3,"f":12,"k":1},{"step":-54,"s":2,"f":14,"k":3},{"step":-53.5,"s":2,"f":12,"k":1},{"step":-53,"s":2,"f":14,"k":3},{"step":-50,"s":3,"f":12,"k":1},{"step":-49.5,"s":3,"f":14,"k":3},{"step":-49,"s":3,"f":12,"k":1},{"step":-48.5,"s":2,"f":14,"k":3},{"step":-48,"s":3,"f":12,"k":1},{"step":-47,"s":2,"f":14,"k":3},{"step":-46.5,"s":2,"f":12,"k":1},{"step":-46,"s":3,"f":14,"k":3},{"step":-45.5,"s":3,"f":14,"k":3},{"step":-45,"s":3,"f":12,"k":1},{"step":-44.5,"s":3,"f":14,"k":3},{"step":-44,"s":4,"f":12,"k":1},{"step":-43.5,"s":4,"f":12,"k":1},{"step":-43,"s":3,"f":14,"k":3},{"step":-42.5,"s":3,"f":12,"k":1},{"step":-42,"s":4,"f":15,"k":3},{"step":-41.5,"s":4,"f":15,"k":3},{"step":-41,"s":4,"f":12,"k":1},{"step":-40.5,"s":3,"f":14,"k":3},{"step":-40,"s":5,"f":12,"k":1},{"step":-39.5,"s":5,"f":12,"k":1},{"step":-39,"s":4,"f":15,"k":3},{"step":-38.5,"s":4,"f":12,"k":1},{"step":-38,"s":5,"f":15,"k":3},{"step":-37.5,"s":5,"f":15,"k":3},{"step":-37,"s":5,"f":12,"k":1},{"step":-36,"s":5,"f":15,"k":3},{"step":-35,"s":5,"f":14,"k":2},{"step":-34.25,"s":4,"f":15,"k":3},{"step":-34,"s":5,"f":12,"k":1},{"step":-33.5,"s":5,"f":15,"k":3},{"step":-33,"s":5,"f":12,"k":1},{"step":-32.5,"s":4,"f":15,"k":3},{"step":-31,"s":5,"f":12,"k":1},{"step":-30.666666666666668,"s":4,"f":15,"k":3},{"step":-30.333333333333332,"s":4,"f":12,"k":1},{"step":-30,"s":3,"f":14,"k":3},{"step":-29,"s":5,"f":12,"k":1},{"step":-28.666666666666668,"s":4,"f":15,"k":3},{"step":-28.333333333333332,"s":4,"f":12,"k":1},{"step":-28,"s":4,"f":15,"k":3},{"step":-27,"s":5,"f":12,"k":1},{"step":-26.666666666666668,"s":4,"f":15,"k":3},{"step":-26.333333333333332,"s":4,"f":12,"k":1},{"step":-26,"s":3,"f":14,"k":3},{"step":-25,"s":5,"f":12,"k":1},{"step":-24.666666666666668,"s":4,"f":15,"k":3},{"step":-24.333333333333332,"s":4,"f":12,"k":1},{"step":-24,"s":4,"f":15,"k":3},{"step":-23,"s":5,"f":12,"k":1},{"step":-22.666666666666668,"s":4,"f":15,"k":3},{"step":-22.333333333333332,"s":4,"f":12,"k":1},{"step":-22,"s":3,"f":14,"k":3},{"step":-21.5,"s":5,"f":12,"k":1},{"step":-21,"s":4,"f":15,"k":3},{"step":-20.5,"s":4,"f":12,"k":1},{"step":-20,"s":4,"f":15,"k":3},{"step":-19.5,"s":5,"f":12,"k":1},{"step":-19,"s":4,"f":15,"k":3},{"step":-18.666666666666668,"s":4,"f":12,"k":1},{"step":-18.333333333333332,"s":3,"f":14,"k":3},{"step":-18,"s":4,"f":12,"k":1},{"step":-17.666666666666668,"s":5,"f":12,"k":1},{"step":-17.333333333333332,"s":4,"f":15,"k":3},{"step":-17,"s":4,"f":12,"k":1},{"step":-16.5,"s":5,"f":15,"k":3},{"step":-11.5,"s":5,"f":15,"k":3},{"step":-10,"s":5,"f":12,"k":1},{"step":-9.666666666666666,"s":5,"f":15,"k":3},{"step":-9.333333333333334,"s":5,"f":12,"k":1},{"step":-9,"s":4,"f":15,"k":3},{"step":-8.5,"s":5,"f":12,"k":1},{"step":-8,"s":4,"f":15,"k":3},{"step":-7.5,"s":5,"f":12,"k":1},{"step":-7,"s":4,"f":15,"k":3},{"step":-6.5,"s":4,"f":12,"k":1},{"step":-6,"s":3,"f":14,"k":3},{"step":-5.333333333333333,"s":3,"f":12,"k":1},{"step":-5,"s":3,"f":14,"k":3},{"step":-4,"s":4,"f":12,"k":1},{"step":-3.5,"s":4,"f":15,"k":3},{"step":-3,"s":3,"f":14,"k":3},{"step":-1.6666666666666667,"s":3,"f":12,"k":1},{"step":-1.3333333333333333,"s":2,"f":14,"k":3},{"step":-1,"s":3,"f":14,"k":3},{"step":-0.6666666666666666,"s":3,"f":12,"k":1},{"step":-0.3333333333333333,"s":2,"f":14,"k":3},{"step":0,"s":3,"f":12,"k":1},{"step":4,"s":3,"f":2,"k":1,"from":12}]}]},{"id":"sweet-child-solo:p57","name":"Part 15 guitar 2","stepsPerBeat":2,"beatsPerBar":4,"steps":[". 6:0","-",".","-","-","-","-","-"],"technique":"pick","neck":"played"},{"id":"sweet-child-solo:p58","name":"Part 15 guitar 3","stepsPerBeat":2,"beatsPerBar":4,"steps":[".","-","-","-","-","-","-","-"],"technique":"pick","neck":"played"},{"id":"sweet-child-solo:p59","name":"Part 15 guitar 4","stepsPerBeat":2,"beatsPerBar":4,"steps":[".","-","-","-","-","-","-","-"],"technique":"pick","neck":"played"}],"strums":[],"basses":[{"id":"sweet-child-solo:bass","name":"Song bass","stepsPerBeat":4,"beatsPerBar":4,"bars":34,"steps":["Eb1","~","~","~","Eb2","~","Eb2","~","~","~","~","~","Eb1","~","Eb1","~","B1","~","~","~","B1","~","B2","~","~","~","~","~","~","~","Ab1","~","Bb1","~","~","~","Bb1","~","Bb2","~","~","~","~","~","~","~","Eb1","~","Ab1","~","~","~","Ab1","~","Ab2","~","~","~","Eb1","~","F#1","~","F1","~","Eb1","~","~","~","Eb2","~","Eb2","~","~","~","~","~","Eb1","~","Eb1","~","B1","~","~","~","B1","~","B2","~","~","~","~","~","~","~","Ab1","~","Bb1","~","~","~","Bb1","~","Bb2","~","~","~","~","~","~","~","Eb1","~","Ab1","~","~","~","Ab1","~","Ab2","~","~","~","Eb1","~","F#1","~","F1","~","Eb1","~","~","~","Eb2","~","Eb2","~","~","~","~","~","Eb1","~","Eb1","~","B1","~","~","~","B1","~","B2","~","~","~","~","~","~","~","Ab1","~","Bb1","~","~","~","Bb1","~","Bb2","~","~","~","~","~","~","~","Eb1","~","Ab1","~","~","~","Ab1","~","Ab2","~","~","~","Eb1","~","F#1","~","F1","~","Eb1","~","~","~","Eb2","~","Eb2","~","~","~","~","~","Eb1","~","Eb1","~","B1","~","~","~","B1","~","B2","~","~","~","~","~","~","~","Ab1","~","Bb1","~","~","~","Bb1","~","Bb2","~","~","~","~","~","~","~","Eb1","~","Ab1","~","~","~","Ab1","~","Ab1","~","Ab1","~","Ab1","~","Ab1","~","F#2","G2","Ab2","~","Ab2","~","Ab2","~","Ab2","~","Ab2","~","F#2","~","Eb2","~","C#2","~","Eb1","~","~","~","Eb1","~","Eb2","~","~","~","Eb1","~","Eb1","~","F1","~","F#1","~","~","~","F#1","~","F#2","~","~","~","F#1","~","F#1","~","Eb1","~","Ab1","~","~","~","Eb1","~","Ab1","~","~","~","Ab1","~","Ab1","~","Eb1","~","B1","~","B1","~","B1","~","B1","~","C#2","~","~","~","F#1","~","~","~","Eb1","~","~","~","Eb1","~","Eb2","~","~","~","Eb1","~","Eb1","~","F1","~","F#1","~","~","~","F#1","~","F#2","~","~","~","F#1","~","F#1","~","Eb1","~","Ab1","~","~","~","Eb1","~","Ab1","~","~","~","Ab1","~","Ab1","~","Eb1","~","B1","~","B1","~","B1","~","B1","~","C#2","~","~","~","F#1","~","~","~","Eb1","~","~","~","Eb1","~","Eb2","~","~","~","Eb1","~","Eb1","~","F1","~","F#1","~","~","~","F#1","~","F#2","~","~","~","F#1","~","F#1","~","Eb1","~","Ab1","~","~","~","Eb1","~","Ab1","~","~","~","Ab1","~","Ab1","~","Eb1","~","B1","~","B1","~","B1","~","B1","~","C#2","~","~","~","F#1","~","~","~","Eb1","~","~","~","Eb1","~","Eb2","~","~","~","Eb1","~","Eb1","~","F1","~","F#1","~","~","~","F#1","~","F#2","~","~","~","F#1","~","F#1","~","Eb1","~","Ab1","~","~","~","Eb1","~","Ab1","~","~","~","Ab1","~","Ab1","~","Eb1","~","B1","~","B1","~","B1","~","B1","~","C#2","~","~","~","F#1","~","~","~","Eb1","~","~","~","-","-","-","-","-","-","-","-","-","-","-","-"],"riff":true,"tieAcrossBars":true}],"drums":[{"id":"sweet-child-solo:drums","name":"Song drums","kit":"rock","meter":{"beats":4,"unit":4},"stepsPerBeat":4,"bars":34,"tracks":{"kick":"x.....x...x...x.x.....x...x...x.x.....x...x...x.x.....x...x...x.x.....x...x...x.x.....x...x...x.x.....x...x...x.x.....x...x...x.x.....x...x...x.x.....x...x...x.x.....x...x...x.x.....x...x...x.x.....x...x...x.x.....x...x...x.x.....x...x...x...........................x...x.x.....x...x...x.x.....x...x...x.x.....x...x...x.x.....x...x...x.x.....x...x...x.x.....x...x...x.x.....x...x...x.x.....x...x...x.x.....x...x...x.x.....x...x...x.x.....x...x...x.x.....x...x...x.x.....x...x...x.x.....x...x...x.x.....x...x...x.x.....x.x.......................","crash":"x.....x.........x.....x.........x.....x.........x.....x.........x.....x.........x.....x.........x.....x.........x.....x.........x.....x.........x.....x.........x.....x.........x.....x.........x.....x.........x.....x.........x.....x.........x...............................x.....x.........x.....x.........x.....x.........x.....x.........x.....x.........x.....x.........x.....x.........x.....x.........x.....x.........x.....x.........x.....x.........x.....x.........x.....x.........x.....x.........x.....x.........x.......x...x...................","snare":"....x.......x.......x.......x.......x.......x.......x.......x.......x.......x.......x.......x.......x.......x.......x.......x.......x.......x.......x.......x.......x.......x.......x.......x.......x.......x.......x.......x.......x.......x...x...............x.x.x.x.x...x.......x.......x.......x.......x.......x.......x.......x.......x.......x.......x.......x.......x.......x.......x.......x.......x.......x.......x.......x.......x.......x.......x.......x.......x.......x.......x.......x.......x.......x.......x.......x.......x...................","tomLow":"....................................................................................................................................................................................................................................................x.x.x.x.x.x.x.x.x.x.x.x.....................................................................................................................................................................................................................................................................................","tomHigh":"....................................................................................................................................................................................................................................................x.x.x.x.x.x.................................................................................................................................................................................................................................................................................................","hatClosed":"................................................................................................................................................................................................................................................................................................................................................................................................................................................................................................................................................x.x............."},"defaultBpm":120}],"strings":[]}`,
);
function u(e) {
  return e === `X` ? 1 : e === `x` ? 0.8 : e === `g` ? 0.35 : 0;
}
function d(e, t, n, r) {
  let i = [];
  for (let e = 0; e < n; e++) i.push([]);
  for (let a in e) {
    let o = a,
      s = e[o];
    if (s)
      for (let e = 0; e < n; e++) {
        let a = u(s[t * n + e] ?? `.`);
        a > 0 &&
          i[e].push(r?.[o] ? { voice: o, velocity: a, db: r[o] } : { voice: o, velocity: a });
      }
  }
  for (let e of i) e.sort((e, t) => f(e.voice) - f(t.voice));
  return i;
}
function f(e) {
  return e === `hatOpen` ? 0 : e === `hatClosed` || e === `hatPedal` ? 1 : 2;
}
function p(e) {
  let t = vt(e),
    n = [];
  for (let r = 0; r < e.bars; r++) n.push(d(e.tracks, r, t, e.mixDb));
  return {
    src: e,
    stepsPerBeat: e.stepsPerBeat,
    beats: _t(e.meter),
    stepsPerBar: t,
    bars: n,
    fill: e.fill ? d(e.fill, 0, t, e.mixDb) : null,
    fillEvery: e.fill ? (e.fillEvery ?? 0) : 0,
    swing: Math.max(0, Math.min(0.75, e.swing ?? 0)),
  };
}
function m(e, t, n) {
  return n && t > 0 && e >= 0 && (e + 1) % t === 0;
}
var h = (function (e) {
  return (
    (e[(e.Rest = 0)] = `Rest`),
    (e[(e.Down = 1)] = `Down`),
    (e[(e.LightDown = 2)] = `LightDown`),
    (e[(e.Up = 3)] = `Up`),
    (e[(e.LightUp = 4)] = `LightUp`),
    (e[(e.Chuck = 5)] = `Chuck`),
    e
  );
})({});
function g(e) {
  switch (e) {
    case `D`:
      return 1;
    case `d`:
      return 2;
    case `U`:
      return 3;
    case `u`:
      return 4;
    case `x`:
      return 5;
    default:
      return 0;
  }
}
function _(e, t, n) {
  return e === 1 || e === 2 ? `down` : e === 3 || e === 4 ? `up` : e === 5 ? se(t, n) : null;
}
function v(e, t, n, r = 2 * n) {
  let i = e.length;
  if (i === 0 || e[t] !== 0) return null;
  let a = -1;
  for (let n = 1; n <= i; n++) {
    let r = (t - n + i) % i;
    if (e[r] !== 0) {
      a = r;
      break;
    }
  }
  if (a < 0) return null;
  let o = (t + 1) % i;
  for (; e[o] === 0;) o = (o + 1) % i;
  let s = _(e[a], a, n),
    c = _(e[o], o, n),
    l = (o - a + i) % i || i;
  if (l - 1 >= r) return null;
  let u = (t - a + i) % i,
    d = s === `down` ? `up` : `down`;
  for (let e of ee(n)) {
    if (a % e !== 0 || l % e !== 0) continue;
    let t = l / e - 1,
      n = (t % 2 == 1) == (c === s);
    if (!n && t === 0) continue;
    if (u % e !== 0) return null;
    let r = n ? u / e : u / e - 1;
    return r < 1 ? null : r % 2 == 1 ? d : s;
  }
  return null;
}
function ee(e) {
  return ne[e] ?? te;
}
var te = [1],
  ne = Array.from({ length: 13 }, (e, t) => {
    let n = [];
    for (let e = Math.floor(t / 2); e >= 1; e--) t % e === 0 && n.push(e);
    return n.length ? n : te;
  });
function re(e) {
  return e.map((e) => {
    let t = e[0];
    return t === void 0 ? 0 : t === -3 ? 1 : t === -4 ? 3 : t === -5 ? 5 : 1;
  });
}
function ie(e, t, n) {
  if (!n?.length) return ae(t) ? re(e) : null;
  let r = re(e),
    i = [
      ...new Set([0, ...n.map((e) => e.from).filter((t) => t > 0 && t < e.length), e.length]),
    ].sort((e, t) => e - t),
    a = !1;
  for (let e = 0; e + 1 < i.length; e++) {
    let n = i[e],
      o = i[e + 1];
    if (ae(t.map((e) => e.slice(n, o)))) a = !0;
    else for (let e = n; e < o; e++) r[e] = 0;
  }
  return a ? r : null;
}
function ae(e) {
  let t = 0,
    n = 0;
  for (let r of e)
    for (let e of r) {
      if (!e.length) continue;
      t++;
      let r = e[0];
      (r === -3 || r === -4 || r === -5) && n++;
    }
  return t > 0 && n * 4 >= t * 3;
}
function oe(e, t, n, r) {
  let i = n * r;
  if (e.length < i) return !1;
  let a = Math.floor((t % e.length) / i) * i,
    o = 0,
    s = 0,
    c = 0;
  for (let t = a; t < a + i; t++) e[t] === 0 ? (c = Math.max(c, ++s)) : (o++, (s = 0));
  return o > 0 && o <= 3 && c >= 2 * n;
}
function se(e, t) {
  return t === 6
    ? e % 6 == 3
      ? `up`
      : `down`
    : t === 12
      ? e % 6 >= 3
        ? `up`
        : `down`
      : t === 8
        ? e % 4 >= 2
          ? `up`
          : `down`
        : t % 2 == 0 && e % 2 == 1
          ? `up`
          : `down`;
}
var y = 30;
function b(e) {
  return e < 16
    ? { string: e, fret: -1, slideFrom: -1 }
    : { string: e % 16, fret: (Math.floor(e / 16) % 32) - 1, slideFrom: Math.floor(e / 512) - 1 };
}
function ce(e) {
  return e >= 512 && b(e).slideFrom === 99;
}
function le(e, t, n) {
  let r = e.length,
    i = (n, r) => t[n].some((e) => e.string === r) || e[n].some((e) => e >= 0 && b(e).string === r);
  for (let e = 0; e < r; e++)
    for (let a of t[e]) {
      if (a.to === void 0 || a.pre) continue;
      let t = r;
      for (let n = 1; n < r; n++)
        if (i((e + n) % r, a.string)) {
          t = n;
          break;
        }
      a.gap = t;
      let o = t;
      for (let i = 1; i < t; i++)
        if (n.has((e + i) % r)) {
          o = i;
          break;
        }
      a.noteGap = Math.min(o, r - e);
    }
}
function ue(e) {
  return de(e, null);
}
function de(e, t, n = null, r = null) {
  let i = [];
  for (let a of e.trim().split(/\s+/)) {
    if (a === `` || a === `-` || (a === `.` && i.length === 0)) continue;
    let o = a,
      s = 0,
      c = 0,
      l = o[o.length - 1];
    o.length > 1 && (l === `>` || l === `~`) && ((s = l === `>` ? 1 : -1), (o = o.slice(0, -1)));
    let u = /^([1-6]):(\d{1,2})?(?:(p)?([bBq])(\d{1,2}(?:\.5)?))?([hp])?(vg|[vV])?(!)?$/.exec(o);
    if (u && (u[5] !== void 0 || u[6] !== void 0 || u[7] !== void 0 || u[8] !== void 0)) {
      let [, t, n, i, c, l, d, f, p] = u;
      if (p && (n === void 0 || Number(n) === 0))
        throw Error(`grace bend and release on no fretted note in pick token "${a}" in "${e}"`);
      if (d && n === void 0)
        throw Error(`hammer-on or pull-off without its fret in pick token "${a}" in "${e}"`);
      if (i && n === void 0)
        throw Error(`pre-bend without its fret in pick token "${a}" in "${e}"`);
      if (s && n === void 0) throw Error(`mark on a legato bend in pick token "${a}" in "${e}"`);
      let m = { string: 6 - Number(t) };
      if (l !== void 0) {
        if (Number(l) > y) throw Error(`fret over ${y} in pick token "${a}" in "${e}"`);
        m.to = Number(l);
      }
      if (
        (i && (m.pre = !0),
        c === `B` && (m.slow = !0),
        c === `q` && (m.quick = !0),
        d && (m.slur = d),
        f && (m.vib = f === `vg` ? 3 : f === `V` ? 2 : 1),
        p && (m.flick = !0),
        n === void 0)
      ) {
        ((m.legato = !0), r?.push(m));
        continue;
      }
      (r?.push(m), (o = `${t}:${n}`));
    }
    if (
      (/^[1-6]:(\d{1,2})?(\/\d{1,2})?pm$/.test(o)
        ? ((c = 1), (o = o.slice(0, -2)))
        : /^x[1-6]:(\d{1,2})?(\/\d{1,2})?$/.test(o) && ((c = 2), (o = o.slice(1))),
      !s && (o === `D` || o === `U`) && i.length === 0)
    )
      i.push(o === `D` ? -3 : -4);
    else if (!s && o === `x` && i.length === 0) i.push(-5);
    else if (o === `B`) i.push(-1);
    else if (o === `B2`) i.push(-2);
    else if (/^[1-6]$/.test(o)) i.push(6 - Number(o));
    else if (/^[1-6]:\d{1,2}$/.test(o)) {
      let [t, n] = o.split(`:`).map(Number);
      if (n > y) throw Error(`fret over ${y} in pick token "${a}" in "${e}"`);
      i.push(6 - t + 16 * (n + 1));
    } else if (/^[1-6]:(\d{1,2})?\/\d{1,2}$/.test(o)) {
      let [t, n] = o.split(`:`),
        [r, s] = n.split(`/`);
      if (Number(s) > y || (r !== `` && Number(r) > y))
        throw Error(`fret over ${y} in pick token "${a}" in "${e}"`);
      i.push(6 - Number(t) + 16 * (Number(s) + 1) + 512 * ((r === `` ? 99 : Number(r)) + 1));
    } else throw Error(`bad pick token "${a}" in "${e}"`);
    (t?.push(s), n?.push(c));
  }
  return i;
}
function fe(e) {
  return !!e && /^\.(\s|$)/.test(e.trim());
}
function pe(e) {
  return e === 7 ? 0 : e === 3 || e === 4 ? 1 : e === 0 ? 2 : 9;
}
function me(e, t) {
  let r = Math.max(0, Math.min(5, e)),
    i = t[r];
  if (i == null) return r;
  let a = (n[r] + i) % 12,
    o = -1,
    s = 9;
  for (let e = r + 1; e <= 2; e++) {
    let r = t[e];
    if (r == null) continue;
    let i = pe((n[e] + r - a + 120) % 12);
    i <= s && i < 9 && ((o = e), (s = i));
  }
  if (o >= 0) return o;
  if (r === 2) {
    let e = t[1] ?? 0;
    if (pe((n[1] + e - a + 120) % 12) < 9) return 1;
  }
  for (let e = r + 1; e <= 5; e++) if (t[e] !== null && t[e] !== void 0) return e;
  return r;
}
function he(e, t) {
  return t[e] ?? 0;
}
function ge(e) {
  for (let t = 0; t < 6; t++) if (e[t] !== null && e[t] !== void 0) return t;
  return 0;
}
var _e = 0.06,
  ve = 0.04,
  ye = 0.03,
  be = -0.01,
  xe = -0.03,
  Se = 0.04,
  Ce = -0.03,
  we = -0.04,
  Te = 0.1,
  Ee = -0.15,
  De = 6;
function Oe(e, t, n) {
  let r = t * n,
    i = ((e % r) + r) % r;
  return i === 0
    ? _e
    : t === 4 && n === 3
      ? i === 6
        ? ve
        : i % 2 == 0
          ? be
          : xe
      : i % t === 0
        ? n % 2 == 0 && i * 2 === r
          ? ve
          : ye
        : t >= 8
          ? (i % t) * 2 === t
            ? be
            : xe
          : t === 4 && i % 2 == 1
            ? xe
            : be;
}
function ke(e, t, n) {
  let r = e.length,
    i = 0;
  for (let a = 1; a < r && i < n && e[(t + a) % r].length === 0; a++) i++;
  return i >= n;
}
function Ae(e) {
  let t = +(e[0] === -5);
  return t >= e.length || e[t] === -3 || e[t] === -4 ? -1 : t;
}
function je(e, t, r) {
  let i = e.length,
    a = t * r,
    o = e.map((e) => Array(e.length).fill(0)),
    s = [],
    c = -1,
    l = -1,
    u = 0;
  for (let t = 0; t < 2; t++)
    for (let r = 0; r < i; r++) {
      let d = e[r];
      if (d.length === 0) continue;
      let f = t * i + r;
      f - u >= a && (c = -1);
      let p = Ae(d);
      if (((p < 0 || d[0] === -5) && (c = -1), p < 0)) continue;
      let m = -1,
        h = -1,
        g = !1;
      s.length = 0;
      for (let e = p; e < d.length; e++) {
        let t = d[e];
        if (t < 0) {
          ((g = !0), s.push(-1));
          continue;
        }
        let { string: r, fret: i } = b(t);
        r === l && (c = -1);
        let a = n[r] + Math.max(0, i);
        (s.push(a), (m < 0 || a >= s[m - p]) && (m = e), (h < 0 || a < s[h - p]) && (h = e));
      }
      if (m < 0) continue;
      let _ = d.length - p < 2,
        v = _ && c >= 0 && s[m - p] <= c - De;
      if (t === 1)
        for (let e = p; e < d.length; e++)
          _
            ? (o[r][e] = v ? Ce : 0)
            : e === m
              ? (o[r][e] = Se)
              : s[e - p] >= 0 && (g || e !== h) && (o[r][e] = Ce);
      v || ((c = s[m - p]), (l = b(d[m]).string), (u = f));
    }
  return o;
}
function Me(e, t, n, r, i, a = !1) {
  let o = e.map((e) => Array(e.length).fill(0)),
    s = i === `song` && a ? je(e, n, r) : null,
    c = 0,
    l = 0;
  for (let t = 0; t < e.length; t++) {
    let a = e[t],
      u = Ae(a);
    if (u < 0) continue;
    let d = Oe(t, n, r) + (i === `song` && ke(e, t, n) ? we : 0);
    for (let e = u; e < a.length; e++) {
      let n = d + (s ? s[t][e] : 0);
      ((o[t][e] = n), (c += n), l++);
    }
  }
  let u = l ? c / l : 0;
  for (let n = 0; n < e.length; n++) {
    let r = e[n],
      i = Ae(r);
    if (i >= 0) for (let e = i; e < r.length; e++) o[n][e] -= u;
    let a = t[n];
    if (a) {
      if (i >= 0)
        for (let e = i; e < r.length; e++) o[n][e] += a[e] === 1 ? Te : a[e] === -1 ? Ee : 0;
      else if (a.includes(1) || a.includes(-1)) {
        let e = +(r[0] === -5);
        e < r.length && (o[n][e] = a.includes(1) ? Te : Ee);
      }
    }
  }
  return o;
}
function Ne(e) {
  return {
    kind: `strum`,
    feel: e.feel ?? { accent: `backbeat` },
    id: e.id,
    stepsPerBeat: e.stepsPerBeat,
    beatsPerBar: e.beatsPerBar,
    steps: [...e.steps].map(g),
  };
}
function Pe(e, t = !1, n = `song`, r) {
  let i = new Map(),
    a = new Map(),
    o = new Map(),
    s = new Map(),
    c = (t) => {
      let r = [],
        c = [],
        l = [],
        u = t.map((e) => {
          let t = [],
            n = [],
            i = [];
          return (r.push(t), c.push(n), l.push(i), de(e, t, n, i));
        });
      (i.set(u, Me(u, r, e.stepsPerBeat, e.beatsPerBar, n, e.melody)),
        c.some((e) => e.some((e) => e !== 0)) && a.set(u, c));
      let d = new Set(t.flatMap((e, t) => (fe(e) ? [t] : [])));
      return (l.some((e) => e.length) && (le(u, l, d), s.set(u, l)), d.size && o.set(u, d), u);
    };
  return {
    avoidBass: t,
    kind: `pick`,
    id: e.id,
    stepsPerBeat: e.stepsPerBeat,
    beatsPerBar: e.beatsPerBar,
    steps: c(e.steps),
    byChord: e.byChord ? new Map(Object.entries(e.byChord).map(([e, t]) => [e, c(t)])) : null,
    technique: e.technique ?? `fingers`,
    levels: i,
    mutes: a,
    techs: s,
    sections: e.sections?.length ? [...e.sections].sort((e, t) => e.from - t.from) : null,
    ...(o.size ? { lifts: o } : {}),
    ...(e.restingHand ? { restingHand: !0 } : {}),
    ...(e.restBeats === void 0 ? {} : { restBeats: e.restBeats }),
    ...(e.hits ? { hits: !0 } : {}),
    ...(e.neck ? { neck: e.neck } : {}),
    ...(e.noteFingers ? { noteFingers: e.noteFingers } : {}),
    ...(e.shapes?.length ? { shapes: e.shapes } : {}),
    ...(r?.length ? { pickup: c(r) } : {}),
  };
}
var Fe = 24,
  x = {
    ringReach: 0.22,
    pinkyStretch: 0.6,
    pinkyStretchLow: 1.2,
    indexBack: 0.6,
    middleReach: 0.6,
    pinkyShort: 0.4,
    shift: 3,
    shiftFret: 0.2,
    freeFactor: 0.3,
    preparedFactor: 0.6,
    rushedFactor: 0.6,
    jumpSameString: 0.38,
    jumpOtherString: 0.15,
    roll: 0.1,
    sameNoteOtherFinger: 0.2,
    offMap: 0.75,
    bentOwn: 0.75,
    unanchored: 0.3,
    fullBendMiddle: 1.5,
    fullBendWeak: 3,
    halfBendIndex: 0.1,
    halfBendPinky: 0.6,
    vibIndex: 0.1,
    vibPinky: 0.5,
    slideBase: 0.2,
    slideShare: 0.5,
    barrePinky: 0.3,
    barreRing: 0.5,
    sameFigure: 1,
    phraseFinger: 2,
  },
  Ie = [
    [0, 1],
    [1, 2],
    [2, 3],
    [3, 4],
    [3, 3],
    [4, 4],
    [-1, 1],
    [2, 2],
    [2, 4],
  ],
  Le = [[], [0, 0, 2, 3, 4], [0, 0, 0, 2, 3], [0, 0, 0, 0, 2]],
  S = 20,
  Re = S / 2;
function ze(e, t, n, r) {
  let i = Math.max(t.bend, +(t.vib === 2));
  return i >= 1.5
    ? [0, x.fullBendWeak, x.fullBendMiddle, 0, x.fullBendWeak][e]
    : i >= 0.75
      ? [0, x.halfBendIndex, 0, 0, x.halfBendPinky][e]
      : t.vib === 1 && n >= r
        ? [0, x.vibIndex, 0, 0, x.vibPinky][e]
        : 0;
}
function Be(e, t, n) {
  return Ie.some(([n, r]) => n === e && r === t)
    ? e === t - 1
      ? 0
      : e === 3 && t === 3
        ? n.bend >= 0.75 || n.vib === 2
          ? 0
          : x.ringReach
        : e === 4
          ? n.f < 7
            ? x.pinkyStretchLow
            : x.pinkyStretch
          : e === -1
            ? x.indexBack
            : t === 2
              ? x.middleReach
              : x.pinkyShort
    : 1 / 0;
}
function Ve(e) {
  let t = [],
    n = [],
    r = new Map(),
    i = new Map(),
    a = e[e.length - 1],
    o = a ? a.offset + a.table.length * a.scale : 0;
  e.forEach((e, a) =>
    e.table.forEach((s, c) => {
      let l = e.offset + c * e.scale,
        u = [],
        d = [],
        f;
      try {
        f = de(s ?? ``, null, u, d);
      } catch {
        return;
      }
      fe(s) && n.push(l);
      let p = [];
      f.forEach((e, t) => {
        if (e < 0) return;
        let { string: n, fret: a, slideFrom: o } = b(e);
        if (a <= 0 || u[t] === 2) return;
        let s = d.find((e) => e.string === n && !e.legato),
          c = {
            s: n,
            f: a,
            bend: s?.to === void 0 ? 0 : Math.max(0, s.to - a),
            vib: s?.vib === 2 ? 2 : +!!s?.vib,
          };
        if ((s?.slur && (c.slur = s.slur), o >= 0)) {
          let e = o === 99 ? r.get(n) : o;
          if (e !== void 0 && e > 0 && e !== a && ((c.from = e), o === 99)) {
            c.legatoSlide = !0;
            let e = i.get(n);
            e && (c.src = e);
          }
        }
        (p.push(c), r.set(n, a));
      });
      for (let e of d) {
        if (!e.legato || !e.vib) continue;
        let n = i.get(e.string),
          r = n && t[n.e].notes[n.x];
        r && (r.vib = Math.max(r.vib, e.vib === 2 ? 2 : 1));
      }
      if (!p.length) {
        f.some((e) => e >= 0) && n.push(l);
        return;
      }
      (p.forEach((e, n) => i.set(e.s, { e: t.length, x: n })),
        t.push({
          step: l,
          notes: p,
          chord: p.length >= 3,
          end: o,
          piece: a,
          local: c,
          idx: t.length,
        }));
    }),
  );
  let s = 0;
  return (
    t.forEach((e, r) => {
      let i = t[r + 1]?.step ?? o;
      for (; s < n.length && n[s] <= e.step;) s++;
      e.end = s < n.length && n[s] < i ? n[s] : i;
    }),
    t
  );
}
function He(e, t, n) {
  let r = e.end - e.step,
    i = [],
    a = (e) => (n.has(e) || n.has(e - 1) ? 0 : x.unanchored);
  if (e.notes.length === 1) {
    let n = e.notes[0];
    for (let [e, o] of Ie) {
      let s = n.f - e;
      s < 1 || s > Fe || i.push({ a: s, ks: [o], cost: Be(e, o, n) + ze(o, n, r, t) + a(s) });
    }
    return i;
  }
  let [o, s] = [...e.notes].sort((e, t) => e.f - t.f || e.s - t.s),
    c = e.notes.map((e) => (e === o ? 0 : 1));
  for (let e = 1; e <= Fe; e++)
    for (let n = 1; n <= 4; n++)
      for (let l = 1; l <= 4; l++) {
        let u = Be(o.f - e, n, o),
          d = Be(s.f - e, l, s);
        if (!Number.isFinite(u + d)) continue;
        let f = 0;
        if (o.f < s.f && n >= l) continue;
        if (o.f === s.f) {
          if (n === l) {
            if (o.bend >= 0.75 || s.bend >= 0.75 || (n !== 1 && n !== 4 && n !== 3)) continue;
            f = n === 1 ? 0 : n === 4 ? x.barrePinky : x.barreRing;
          } else if (n > l) continue;
        }
        let p = [n, l];
        i.push({
          a: e,
          ks: c.map((e) => p[e]),
          cost: u + d + f + ze(n, o, r, t) + ze(l, s, r, t) + a(e),
        });
      }
  return i;
}
function Ue(e, t, n, r, i = !1) {
  if (e === t) return 0;
  let a = Math.abs(t - e),
    o = n >= r ? x.freeFactor : i ? x.preparedFactor : x.rushedFactor;
  return (x.shift + x.shiftFret * a) * o;
}
function We(e, t, n, r, i) {
  let a = Math.max(0, n.step - e.end);
  if (a === 0) {
    for (let [i, a] of e.notes.entries())
      if (
        !(a.bend < 1.5) &&
        n.notes.some((e, n) => r.ks[n] === t.ks[i] && (e.s !== a.s || e.f !== a.f))
      )
        return S;
  }
  let o = e.end - e.step >= i && e.notes.every((e) => e.bend < 0.75),
    s = null,
    c = !1;
  for (let [i, a] of n.notes.entries()) {
    let n = e.notes.findIndex((e) => e.s === a.s);
    if (n < 0) continue;
    let o = r.ks[i],
      l = t.ks[n],
      u = e.notes[n].f;
    if (a.slur) {
      if (r.a !== t.a || (a.f === u ? o !== l : o === l || a.f > u != o > l)) return S;
      c = !0;
    } else if (a.legatoSlide && a.from !== void 0) {
      if (o !== l) return S;
      s = a.f - a.from;
    }
  }
  let l = (e) => x.slideShare * Ue(t.a, r.a - e, a, i, o),
    u = n.notes.length === 1 ? n.notes[0] : null;
  if (u && c) return 0;
  if (u && s !== null) return x.slideBase + 0.05 * Math.abs(s) + l(s);
  if (u && u.from !== void 0) {
    let n = r.ks[0],
      i = x.slideBase + l(u.f - u.from);
    return (
      e.notes.forEach((e, r) => {
        let a = t.ks[r];
        e.s === u.s && e.f === u.from
          ? (i += a === n ? 0 : x.sameNoteOtherFinger)
          : a === n && e.f !== u.from && (i += e.s === u.s ? x.jumpSameString : x.jumpOtherString);
      }),
      i
    );
  }
  let d = s === null ? Ue(t.a, r.a, a, i, o) : x.slideBase + 0.05 * Math.abs(s) + l(s);
  return (
    n.notes.forEach((i, a) => {
      if (i.legatoSlide && e.notes.some((e) => e.s === i.s)) return;
      let o = r.ks[a];
      e.notes.forEach((r, a) => {
        let s = t.ks[a];
        r.s === i.s && r.f === i.f
          ? (d += s === o ? 0 : x.sameNoteOtherFinger)
          : s === o && r.f !== i.f && !(i.bend >= 1.5 && o === 3)
            ? (d += r.s === i.s ? x.jumpSameString : x.jumpOtherString)
            : s === o &&
              r.f === i.f &&
              Math.abs(r.s - i.s) === 1 &&
              n.notes.length === 1 &&
              e.notes.length === 1 &&
              (d += x.roll);
      });
    }),
    d
  );
}
function C(e, t, n, r) {
  let i = new Map(e.map((e, t) => [e.idx, t])),
    a = [];
  e.forEach((e, t) =>
    e.notes.forEach((e, n) => {
      let r = e.legatoSlide && e.src ? i.get(e.src.e) : void 0;
      r !== void 0 && r < t - 1 && a.push({ i: t, x: n, j: r, y: e.src.x });
    }),
  );
  let o = e.map((e, t) => a.filter((e) => e.j <= t && e.i > t)),
    s = [];
  e.forEach((i, a) => {
    let c = [],
      l = new Map(),
      u = (e, t, n, r) => {
        let i = t.reduce((e, t) => e * 5 + t, e),
          a = l.get(i);
        a === void 0
          ? (l.set(i, c.length), c.push({ o: e, mem: t, cost: n, back: r }))
          : n < c[a].cost && (c[a] = { o: e, mem: t, cost: n, back: r });
      };
    (t[a].forEach((c, l) => {
      let d = c.cost + (r?.(a, c) ?? 0);
      if (a === 0) {
        u(
          l,
          o[0].map((e) => c.ks[e.y]),
          d,
          -1,
        );
        return;
      }
      let f = o[a - 1];
      s[a - 1].forEach((r, s) => {
        let p = r.cost + d + We(e[a - 1], t[a - 1][r.o], i, c, n);
        (f.forEach((t, n) => {
          let o = r.mem[n];
          if (t.i === a) {
            c.ks[t.x] !== o && (p += S);
            return;
          }
          let s = e[t.j].notes[t.y];
          c.ks.some((e, t) => e === o && (i.notes[t].s !== s.s || i.notes[t].f !== s.f))
            ? (p += S)
            : Ie.some(([e, t]) => e === s.f - c.a && t === o) ||
              ((p += Re),
              i.notes.forEach((e, t) => {
                let n = c.ks[t];
                if (n === o) return;
                let r = n > o ? e.f - s.f : s.f - e.f;
                p += r < 0 ? S : Math.max(0, r - Le[Math.min(o, n)][Math.max(o, n)]);
              }));
        }),
          u(
            l,
            o[a].map((e) => (e.j === a ? c.ks[e.y] : r.mem[f.indexOf(e)])),
            p,
            s,
          ));
      });
    }),
      s.push(c));
  });
  let c = [],
    l = s.length - 1,
    u = s[l].reduce((e, t, n, r) => (t.cost < r[e].cost ? n : e), 0);
  for (let e = l; e >= 0; e--) {
    let n = s[e][u];
    ((c[e] = t[e][n.o]), (u = n.back));
  }
  return c;
}
function Ge(e, t, n, r) {
  let i = 0;
  return (
    t.forEach((a, o) => {
      ((i += a.cost + (r?.(o, a) ?? 0)), o && (i += We(e[o - 1], t[o - 1], e[o], a, n)));
    }),
    i
  );
}
var Ke = (e, t) =>
  e.s === t.s && e.f === t.f && e.slur === t.slur && e.bend === t.bend && e.from === t.from;
function qe(e, t) {
  let n = [];
  for (let t = 0; t < e.length; t++) {
    let r = e[t].notes;
    if (r.length !== 1 || r[0].slur || r[0].legatoSlide) continue;
    let i = 1;
    for (; t + i < e.length;) {
      let n = e[t + i].notes;
      if (n.length !== 1 || n[0].s !== r[0].s || !(n[0].slur || n[0].legatoSlide)) break;
      i++;
    }
    i >= 3 && n.push({ at: t, len: i });
  }
  let r = (t, n) => {
      let r = 0;
      for (; r < Math.min(t.len, n.len) && Ke(e[t.at + r].notes[0], e[n.at + r].notes[0]);) r++;
      return r;
    },
    i = [];
  return (
    n.forEach((a, o) =>
      n.forEach((n, s) => {
        if (s <= o || e[n.at].step - e[a.at].step > 2 * t) return;
        let c = r(a, n);
        c >= 3 && i.push({ len: c, starts: [a.at, n.at] });
      }),
    ),
    i
  );
}
function Je(e, t, n, r, i) {
  let a = e.map((e) => e.table.map(() => null)),
    o = [],
    s = Ve(e);
  if (!s.length) return { fingers: a, placed: o };
  let c = [],
    l = [];
  for (let e of s)
    e.chord || !He(e, t, new Set()).length ? (l.length && c.push(l), (l = [])) : l.push(e);
  l.length && c.push(l);
  let u = t * n;
  for (let [e, n] of c.entries()) {
    if (!n.some((e) => e.notes.some((e) => e.f > 4))) continue;
    let s = n.map(
        (e) =>
          new Set(
            n
              .filter((n) => Math.abs(n.step - e.step) <= t)
              .flatMap((e) => e.notes.flatMap((e) => (e.from === void 0 ? [e.f] : [e.f, e.from]))),
          ),
      ),
      c = n.map((e, n) => He(e, t, s[n]));
    if (c.some((e) => !e.length)) continue;
    let l = C(n, c, t),
      d = (e, t) =>
        n.map((r, i) =>
          r.notes.map((a, o) => {
            let s = e[i].a,
              c = [],
              l = [],
              d = !1,
              f = !1;
            if (
              (n.forEach((t, n) => {
                Math.abs(t.step - r.step) > 2 * u ||
                  t.notes.forEach((t, r) => {
                    let i = e[n].ks[r],
                      o = Math.abs(e[n].a - s);
                    (t.bend >= 0.75 &&
                      t.f === a.f &&
                      Math.abs(t.s - a.s) <= 1 &&
                      o <= 1 &&
                      l.push(i),
                      t.s === a.s && t.f === a.f && o <= 2 && c.push(i),
                      t.s === a.s && t.f === a.f + 1 && o <= 1 && (d = !0),
                      t.bend >= 0.75 &&
                        i === 3 &&
                        t.f === a.f + 1 &&
                        Math.abs(t.s - a.s) <= 1 &&
                        o <= 1 &&
                        (f = !0));
                  });
              }),
              !l.length && d && f)
            )
              return 2;
            if (t && !l.length) return null;
            let p = l.length ? l : c,
              m = new Map();
            for (let e of p) m.set(e, (m.get(e) ?? 0) + 1);
            let h = [...m].sort((e, t) => t[1] - e[1]);
            return h.length && (h.length === 1 || h[0][1] > h[1][1]) ? h[0][0] : e[i].ks[o];
          }),
        ),
      f = (e, t, n) => (r, i) =>
        i.ks.reduce(
          (a, o, s) => a + (i.a === e[r].a && t[r][s] !== null && o !== t[r][s] ? n : 0),
          0,
        ),
      p = C(n, c, t, f(l, d(l, !0), x.bentOwn)),
      m = d(p, !1),
      h = f(p, m, x.offMap),
      g = h,
      _ = C(n, c, t, g);
    {
      let e = _,
        r = n.map((t, r) =>
          t.notes.map((i) => {
            if (i.legatoSlide) return null;
            let a = (a) => {
                let o = new Set();
                for (
                  let s = r + a;
                  s >= 0 && s < n.length && Math.abs(n[s].step - t.step) <= 2 * u;
                  s += a
                )
                  n[s].notes.forEach((t, n) => {
                    t.s === i.s && t.f === i.f && o.add(e[s].ks[n]);
                  });
                return o;
              },
              o = a(-1),
              s = a(1);
            return o.size === 1 && s.size === 1 && [...o][0] === [...s][0] ? [...o][0] : null;
          }),
        );
      x.phraseFinger > 0 &&
        r.some((t, n) => t.some((t, r) => t !== null && t !== e[n].ks[r])) &&
        ((g = (e, t) =>
          h(e, t) +
          t.ks.reduce(
            (t, n, i) => t + (r[e][i] !== null && n !== r[e][i] ? x.phraseFinger : 0),
            0,
          )),
        (_ = C(n, c, t, g)));
    }
    for (let e of qe(n, u)) {
      let r = e.starts.map((t) =>
        Array.from({ length: e.len }, (e, n) => _[t + n].ks.join()).join(`|`),
      );
      if (new Set(r).size < 2) continue;
      let i = null;
      for (let r of [...new Set(e.starts)]) {
        let a = Array.from({ length: e.len }, (e, t) => _[r + t].ks),
          o = new Map();
        for (let t of e.starts) for (let n = 0; n < e.len; n++) o.set(t + n, a[n]);
        let s = g,
          l = (e, t) =>
            s(e, t) +
            (o.has(e)
              ? t.ks.reduce((t, n, r) => t + (n === o.get(e)[r] ? 0 : x.sameFigure), 0)
              : 0),
          u = C(n, c, t, l),
          d = Ge(n, u, t, l);
        (!i || d < i.cost) && (i = { cost: d, path: u, extra: l });
      }
      i && ((_ = i.path), (g = i.extra));
    }
    let v = null;
    if (r && i) {
      let e = (e, t) => {
        let r = i(n[e].piece, n[e].local);
        return r && n[e].notes.some((e, n) => r[e.s] != null && r[e.s] !== t.ks[n]) ? 200 : 0;
      };
      v = C(n, c, t, (t, n) => g(t, n) + e(t, n));
    }
    let ee = (e, r) => ({
      own: e[r].cost + g(r, e[r]),
      move: r ? We(n[r - 1], e[r - 1], n[r], e[r], t) : 0,
    });
    (r?.(
      n.map((e, t) => ({
        step: e.step,
        notes: e.notes
          .map(
            (e) =>
              `${e.s}:${e.f}${e.bend ? `b` + e.bend : ``}${e.vib ? `v` + e.vib : ``}${e.slur ?? ``}${e.from === void 0 ? `` : `<` + e.from + (e.legatoSlide ? `L` : ``)}`,
          )
          .join(` `),
        first: l[t],
        settled: p[t],
        second: _[t],
        want: m[t],
        options: c[t],
        ...(v
          ? {
              forced: v[t],
              costs: { ...ee(_, t), forcedOwn: ee(v, t).own, forcedMove: ee(v, t).move },
            }
          : {}),
      })),
    ),
      n.forEach((t, n) => {
        let r = [null, null, null, null, null, null];
        (t.notes.forEach((e, t) => {
          r[e.s] = _[n].ks[t];
        }),
          (a[t.piece][t.local] = r),
          o.push({ e: t, o: _[n], run: e }));
      }));
  }
  return { fingers: a, placed: o };
}
function Ye(e, t) {
  let n = 2 * t,
    r = [],
    i = -1,
    a = -1,
    o = -1 / 0;
  for (let t of e)
    ((t.run !== a || t.e.step - o >= n) && i++,
      (a = t.run),
      (o = Math.max(o, t.e.end)),
      t.e.notes.forEach((e, n) => {
        let a = e.from !== void 0 && e.from !== e.f ? e.from : void 0;
        r.push({
          step: t.e.step,
          s: e.s,
          f: e.f,
          k: t.o.ks[n],
          end: t.e.end,
          piece: t.e.piece,
          local: t.e.local,
          run: i,
          ...(a === void 0 ? {} : { from: a }),
        });
      }));
  let s = (e, t) => e.grip.some((e) => e.s === t.s && e.f === t.f && e.k === t.k),
    c = (e) => e.notes.filter((t) => s(e, t)).length,
    l = (e, t) => {
      (e.grip.some((e) => e.s === t.s && e.f === t.f) || e.grip.push({ s: t.s, f: t.f, k: t.k }),
        e.notes.push(t));
    },
    u = (e, t) => {
      let n = [...e];
      for (let e of t) {
        if (!Xe(n, e)) return null;
        n.some((t) => t.s === e.s && t.f === e.f) || n.push(e);
      }
      return n;
    },
    d = [],
    f = null;
  r.forEach((e, n) => {
    if (f && f.run === e.run) {
      if (Xe(f.grip, e)) return l(f, e);
      let i = f,
        a = !1;
      for (let o = n + 1; o < r.length && !a; o++) {
        let n = r[o];
        if (n.step - e.end > t) break;
        a = n.run === e.run && !Xe(i.grip, n);
      }
      if (!a) {
        i.notes.push(e);
        return;
      }
    }
    ((f = { run: e.run, grip: [], notes: [] }), d.push(f), l(f, e));
  });
  let p = (e) => Math.max(...e.notes.map((e) => e.end)) - Math.min(...e.notes.map((e) => e.step)),
    m = d.map((e) => c(e) >= 3 && p(e) >= t),
    h = [];
  d.forEach((e, t) => {
    if (m[t]) return h.push(e);
    let n = (n) => {
        for (let r = t + n; r >= 0 && r < d.length && d[r].run === e.run; r += n)
          if (m[r]) return d[r];
      },
      r = n(-1),
      i = n(1);
    if (!r && !i) return h.push(e);
    if (r && i && !u(r.grip, i.grip)) return;
    let a = r ?? i;
    if (e.notes.some((e) => a.grip.some((t) => t.s === e.s && t.f === e.f && t.k !== e.k)))
      return h.push({ run: e.run, grip: [], notes: [], gap: !0 });
    a.notes.push(...e.notes);
  });
  for (let e = 1; e < h.length;) {
    let t = h[e - 1],
      n = h[e],
      r = t.run === n.run && !t.gap && !n.gap ? u(t.grip, n.grip) : null;
    r ? ((t.grip = r), t.notes.push(...n.notes), h.splice(e, 1)) : e++;
  }
  for (let e = 1; e + 1 < h.length; e++) {
    let t = h[e - 1],
      n = h[e],
      r = h[e + 1];
    if (t.run !== n.run || n.run !== r.run || t.gap || n.gap || r.gap) continue;
    let i = u(t.grip, r.grip);
    if (!i) continue;
    n.notes.sort((e, t) => e.step - t.step);
    let a = n.notes.map((e) => s(n, e) && !Xe(i, e)),
      o = a.indexOf(!0),
      c = a.lastIndexOf(!0);
    if (o < 0) continue;
    let d = (e, t) => {
      for (let r of t) s(n, r) && Xe(e.grip, r) ? l(e, r) : e.notes.push(r);
    };
    (d(t, n.notes.slice(0, o)), d(r, n.notes.slice(c + 1)));
    let f = n.notes.slice(o, c + 1);
    ((n.grip = n.grip.filter((e) => f.some((t) => t.s === e.s && t.f === e.f && t.k === e.k))),
      (n.notes = f));
  }
  for (let e = 0; e + 1 < h.length; e++) {
    let t = h[e],
      n = h[e + 1];
    if (t.run !== n.run || t.gap || n.gap) continue;
    t.notes.sort((e, t) => e.step - t.step);
    let r = t.notes.length;
    for (; r > 0 && s(n, t.notes[r - 1]);) r--;
    let i = t.notes.slice(r),
      a = t.notes.slice(0, r);
    i.length &&
      a.some((e) => s(t, e)) &&
      i.some((e) => !a.some((t) => t.s === e.s && t.f === e.f && t.k === e.k)) &&
      ((t.notes = a),
      (t.grip = t.grip.filter((e) => a.some((t) => t.s === e.s && t.f === e.f && t.k === e.k))),
      n.notes.push(...i));
  }
  return h
    .filter((e) => !e.gap)
    .map((e) => {
      e.notes.sort((e, t) => e.step - t.step);
      let t = e.grip.some((e) => e.k === 1)
        ? Math.min(...e.grip.filter((e) => e.k === 1).map((e) => e.f))
        : Math.min(...e.grip.map((e) => e.f - (e.k - 1)));
      return {
        from: e.notes[0].step,
        to: Math.max(...e.notes.map((e) => e.end)),
        index: t,
        places: e.grip.map(({ s: e, f: t, k: n }) => ({ s: e, f: t, k: n })),
        notes: e.notes.map(({ step: e, s: t, f: n, k: r, piece: i, local: a, from: o }) => ({
          step: e,
          s: t,
          f: n,
          k: r,
          piece: i,
          local: a,
          ...(o === void 0 ? {} : { from: o }),
        })),
      };
    });
}
function Xe(e, t) {
  let n = t.f,
    r = t.f,
    i = new Map([[t.k, new Set([t.f])]]);
  for (let a of e) {
    if (
      ((n = Math.min(n, a.f)),
      (r = Math.max(r, a.f)),
      (i.get(a.k) ?? i.set(a.k, new Set()).get(a.k)).add(a.f),
      a.s === t.s && a.f === t.f)
    ) {
      if (a.k !== t.k) return !1;
      continue;
    }
    if (
      (a.k === t.k && (Math.abs(a.f - t.f) > 1 || a.s === t.s)) ||
      (a.k < t.k && a.f > t.f) ||
      (a.k > t.k && a.f < t.f)
    )
      return !1;
  }
  if (r - n > 4 || [...i.values()].filter((e) => e.size > 1).length > 1) return !1;
  let a = [...e, t];
  for (let e = n - 4; e <= r + 1; e++)
    if (a.every((t) => Ie.some(([n, r]) => n === t.f - e && r === t.k))) return !0;
  return !1;
}
function Ze(e, t) {
  let n = t.map(() => []);
  for (let r of e)
    t.forEach((e, t) => {
      let i = r.notes.find((e) => e.piece === t);
      if (!i) return;
      let a = (t) => (t - e.offset) / e.scale;
      n[t].push({
        from: i.local,
        to: a(r.to),
        index: r.index,
        places: r.places,
        notes: r.notes.map(({ step: e, s: t, f: n, k: r, from: i }) => ({
          step: a(e),
          s: t,
          f: n,
          k: r,
          ...(i === void 0 ? {} : { from: i }),
        })),
      });
    });
  return n;
}
function Qe(e) {
  return e.neck === `played` && !e.noteFingers && !e.sections?.some((e) => e.position !== void 0);
}
var $e = (e, t) => (t ? $e(t, e % t) : e);
function et(e) {
  let t = e.reduce((e, t) => (e * t.stepsPerBeat) / $e(e, t.stepsPerBeat), 1),
    n = 0;
  return {
    per: t,
    pieces: e.map((e) => {
      let r = { table: e.steps, scale: t / e.stepsPerBeat, offset: n };
      return ((n += e.steps.length * r.scale), r);
    }),
  };
}
function tt(e) {
  let { per: t, pieces: n } = et(e),
    { fingers: r, placed: i } = Je(n, t, Math.max(...e.map((e) => e.beatsPerBar))),
    a = Ze(Ye(i, t), n);
  return e.map((e, t) => {
    let n = r[t];
    return n.every((e) => e === null)
      ? e
      : { ...e, noteFingers: n, ...(a[t].length ? { shapes: a[t] } : {}) };
  });
}
function nt(e) {
  return Qe(e) ? tt([e])[0] : e;
}
function rt(e, t) {
  let n = new Map(e.map((e) => [e.id, e])),
    r = new Map(),
    i = (e) => {
      e.length && tt(e).forEach((e) => r.set(e.id, e));
    };
  for (let e of t) {
    let t = e?.barPatterns;
    if (!t?.length) continue;
    let a = e.barPatternStart,
      o = [],
      s = -1;
    for (let e = 0; e < t.length; e++) {
      let c = t[e];
      if (!c || c.kind !== `pick`) {
        (i(o), (o = []));
        continue;
      }
      if (a ? a[e] !== e : e > 0 && t[e - 1]?.id === c.id) continue;
      let l = n.get(c.id);
      if (!l || !Qe(l) || r.has(l.id) || o.includes(l)) {
        (i(o), (o = []));
        continue;
      }
      (e !== s && (i(o), (o = [])),
        o.push(l),
        (s = e + Math.round(l.steps.length / (l.stepsPerBeat * l.beatsPerBar))));
    }
    i(o);
  }
  return e.map((e) => r.get(e.id) ?? nt(e));
}
var it = [
    [20, -40],
    [45, -18],
    [65, -8],
    [85, -1],
    [105, 3],
    [130, 1.5],
    [200, 0],
    [300, -1],
    [450, -2.5],
    [700, -1],
    [1e3, 0],
    [1400, 1],
    [1900, 2],
    [2500, 2],
    [3200, 1.5],
    [3800, -1.5],
    [4400, -1],
    [5e3, -5],
    [5800, -12],
    [6800, -20],
    [8e3, -30],
    [1e4, -42],
    [13e3, -54],
    [24e3, -70],
  ],
  at = 1.7,
  ot = [
    [20, 0],
    [7e3, 0],
    [8e3, -0.8],
    [9e3, 5.4],
    [1e4, 11.7],
    [11e3, 15.1],
    [12e3, 14],
    [13e3, 13.5],
    [14e3, 14.2],
    [16e3, 15.5],
    [18e3, 16.3],
    [2e4, 18.5],
    [22e3, 19.1],
  ].map(([e, t]) => [e, t + at]),
  w = { fromHz: 900, toHz: 5500, depthDb: 1.5 },
  st = [
    [42e-5, -0.16],
    [0.00105, 0.1],
    [0.0019, -0.06],
  ];
function ct(e, t = it) {
  let n = t,
    r;
  if (e <= n[0][0]) r = n[0][1];
  else if (e >= n[n.length - 1][0]) r = n[n.length - 1][1];
  else {
    let t = 1;
    for (; n[t][0] < e;) t++;
    let [i, a] = n[t - 1],
      [o, s] = n[t];
    r = a + ((s - a) * Math.log(e / i)) / Math.log(o / i);
  }
  if (e > w.fromHz && e < w.toHz) {
    let t = Math.log(e / w.fromHz) / Math.log(w.toHz / w.fromHz),
      n = Math.sin(Math.PI * t),
      i =
        0.55 * Math.sin(2 * Math.PI * (7.3 * t + 0.2)) +
        0.3 * Math.sin(2 * Math.PI * (13.1 * t + 0.7)) +
        0.15 * Math.sin(2 * Math.PI * (21.7 * t + 0.4));
    r += w.depthDb * n * i;
  }
  return r;
}
function lt(e, t, n = !1) {
  let r = e.length;
  for (let n = 1, i = 0; n < r; n++) {
    let a = r >> 1;
    for (; i & a; a >>= 1) i ^= a;
    ((i ^= a), n < i && (([e[n], e[i]] = [e[i], e[n]]), ([t[n], t[i]] = [t[i], t[n]])));
  }
  for (let i = 2; i <= r; i <<= 1) {
    let a = ((n ? 2 : -2) * Math.PI) / i,
      o = Math.cos(a),
      s = Math.sin(a);
    for (let n = 0; n < r; n += i) {
      let r = 1,
        a = 0;
      for (let c = 0; c < i / 2; c++) {
        let l = n + c,
          u = l + i / 2,
          d = e[u] * r - t[u] * a,
          f = e[u] * a + t[u] * r;
        ((e[u] = e[l] - d), (t[u] = t[l] - f), (e[l] = e[l] + d), (t[l] = t[l] + f));
        let p = r * o - a * s;
        ((a = r * s + a * o), (r = p));
      }
    }
  }
}
function ut(e, t = 2048, n = it) {
  let r = ft(e, t, (e) => ct(e, n)),
    i = r.slice();
  for (let [n, a] of st) {
    let o = Math.round(n * e);
    for (let e = o; e < t; e++) r[e] = r[e] + a * i[e - o];
  }
  let a = Math.min(t >> 2, Math.round(0.004 * e));
  for (let e = 0; e < a; e++) r[t - 1 - e] = r[t - 1 - e] * (e / a);
  let o = 0,
    s = 0,
    c = (2 * Math.PI * 1e3) / e;
  for (let e = 0; e < t; e++) ((o += r[e] * Math.cos(c * e)), (s -= r[e] * Math.sin(c * e)));
  let l = 1 / Math.hypot(o, s),
    u = new Float32Array(t);
  for (let e = 0; e < t; e++) u[e] = r[e] * l;
  return u;
}
function dt(e, t, n) {
  let r = ft(e, t, (e) => {
      if (e <= n[0][0]) return n[0][1];
      if (e >= n[n.length - 1][0]) return n[n.length - 1][1];
      let t = 1;
      for (; n[t][0] < e;) t++;
      let [r, i] = n[t - 1],
        [a, o] = n[t];
      return i + ((o - i) * Math.log(e / r)) / Math.log(a / r);
    }),
    i = Math.min(t >> 2, Math.round(0.004 * e));
  for (let e = 0; e < i; e++) r[t - 1 - e] = r[t - 1 - e] * (e / i);
  return Float32Array.from(r);
}
function ft(e, t, n) {
  let r = 16384,
    i = new Float64Array(r),
    a = new Float64Array(r);
  for (let t = 0; t <= r / 2; t++) {
    let a = Math.max(1, (t * e) / r);
    ((i[t] = (n(Math.min(a, e / 2)) / 20) * Math.LN10), t > 0 && t < r / 2 && (i[r - t] = i[t]));
  }
  lt(i, a, !0);
  for (let e = 0; e < r; e++) ((i[e] = i[e] / r), (a[e] = 0));
  for (let e = 1; e < r / 2; e++) ((i[e] = 2 * i[e]), (i[r - e] = 0));
  lt(i, a);
  for (let e = 0; e < r; e++) {
    let t = Math.exp(i[e]),
      n = a[e];
    ((i[e] = t * Math.cos(n)), (a[e] = t * Math.sin(n)));
  }
  lt(i, a, !0);
  let o = new Float64Array(t);
  for (let e = 0; e < t; e++) o[e] = i[e] / r;
  return o;
}
var pt = e({
    BAND_PICKUPS: () => si,
    BASS_FOR_STYLE: () => Ts,
    BASS_PATTERNS: () => Ao,
    DEFAULT_DRUM_STYLE: () => Ct,
    DRUM_STYLES: () => wt,
    FROM_SONG_STRUM_PATTERNS: () => Xt,
    LEGACY_STRUM_PATTERNS: () => Bt,
    OTHER_STRUM_PATTERNS: () => Vt,
    PICK_PATTERNS: () => Gt,
    PICK_PICKUPS: () => ai,
    PROGRESSIONS: () => Ns,
    SHOW_DEV_SONGS: () => !1,
    SIMPLE_STRUM_PATTERNS: () => M,
    SIX_EIGHT_IN_THREE: () => bt,
    SONG_BASS_PATTERNS: () => Ss,
    SONG_DRUM_STYLES: () => At,
    SONG_LEAD_PARTS: () => bs,
    SONG_PICK_PATTERNS: () => pa,
    SONG_STRINGS_PARTS: () => hs,
    SONG_STRUM_PATTERNS: () => Yt,
    STRUM_PATTERNS: () => Zt,
    STYLE_STRUM_PATTERNS: () => Ht,
    TEXT_SONGS: () => O,
    bassPatternById: () => Rs,
    drumStepsPerBar: () => vt,
    drumStyleById: () => Ps,
    drumsFit: () => To,
    drumsFitSong: () => ko,
    guitarPatternByRef: () => Q,
    guitarPatternRef: () => Bs,
    isSongDrumPart: () => Fs,
    leadPartById: () => xs,
    markUserSongsReady: () => oc,
    matchingGuitarDrums: () => Oo,
    newestFirst: () => Ms,
    onRecordedCatalogChange: () => ht,
    onUserCatalogChange: () => nc,
    otherVersionGuitars: () => Hs,
    parseStrings: () => gs,
    pickCount: () => Co,
    pickPatternById: () => Ls,
    progressionById: () => zs,
    pulsesPerBar: () => _t,
    recordedCatalog: () => T,
    releasedSongs: () => js,
    removeUserSong: () => tc,
    setUserSong: () => ec,
    shownMeter: () => St,
    songBassFor: () => Cs,
    songDrumsFor: () => ws,
    songHasOctavePedal: () => Us,
    stringsPartById: () => _s,
    strumChoices: () => Ut,
    strumPatternById: () => Is,
    styleMeter: () => xt,
    useRecordedCatalog: () => gt,
    userGuitarPatterns: () => rc,
    userSongsReady: () => ac,
    userStrum: () => sc,
    versionsAlign: () => Vs,
  }),
  T,
  mt = new Set();
function ht(e) {
  return (
    mt.add(e),
    e(),
    () => {
      mt.delete(e);
    }
  );
}
function gt(e) {
  if (T !== e) {
    T = e;
    for (let e of mt) e();
  }
}
function E(e) {
  let t = {};
  for (let n in e) {
    let r = e[n];
    r !== void 0 && (t[n] = r.replace(/[\s|]/g, ``));
  }
  return t;
}
function _t(e) {
  return e.unit === 8 && e.beats % 3 == 0 ? e.beats / 3 : e.beats;
}
function vt(e) {
  return _t(e.meter) * e.stepsPerBeat;
}
function yt(e) {
  return `${e.beats}/${e.unit}`;
}
var bt = `6/8 in 3`;
function xt(e) {
  return e.feel === `6/8` ? bt : yt(e.meter);
}
function St(e) {
  return e.feel ?? yt(e.meter);
}
var Ct = `rock-8ths`,
  wt = [
    {
      id: `rock-8ths`,
      name: t(`Rock 8ths`),
      kit: `rock`,
      meter: { beats: 4, unit: 4 },
      stepsPerBeat: 2,
      bars: 2,
      tracks: E({
        hatClosed: `XxXxXxXx | XxXxXxXx`,
        snare: `..X...X. | ..X...X.`,
        kick: `X...XX.. | X.x.X...`,
      }),
      fill: E({
        hatClosed: `XxXx....`,
        snare: `..X.XX..`,
        tomHigh: `......x.`,
        tomLow: `.......X`,
        kick: `X...X...`,
      }),
      fillEvery: 4,
      defaultBpm: 100,
      suggests: [`d-du`, `folk`, `all-downs`, `travis`],
    },
    {
      id: `pop`,
      name: t(`Pop`),
      kit: `rock`,
      meter: { beats: 4, unit: 4 },
      stepsPerBeat: 4,
      bars: 1,
      tracks: E({
        hatClosed: `X.x. X.x. X.x. X...`,
        hatOpen: `.... .... .... ..x.`,
        snare: `.... X... .... X...`,
        kick: `X... ..x. X.x. ....`,
      }),
      fill: E({
        hatClosed: `X.x. X.x. X.x. ....`,
        snare: `.... X... ..g. xxxX`,
        kick: `X... ..x. X... ....`,
      }),
      fillEvery: 8,
      defaultBpm: 104,
      suggests: [`pop`, `folk`, `arp-up`],
    },
    {
      id: `ballad`,
      name: t(`Ballad`),
      kit: `rock`,
      meter: { beats: 4, unit: 4 },
      stepsPerBeat: 4,
      bars: 1,
      tracks: E({
        hatClosed: `x.g. x.g. x.g. x.g.`,
        rim: `.... X... .... X...`,
        kick: `X... .... X.x. ....`,
      }),
      fill: E({
        hatClosed: `x.g. x.g. .... ....`,
        rim: `.... X... .... ....`,
        snare: `.... .... x.x. ....`,
        tomHigh: `.... .... .... xx..`,
        tomLow: `.... .... .... ..xX`,
        kick: `X... .... X... ....`,
      }),
      fillEvery: 8,
      defaultBpm: 72,
      suggests: [`ballad`, `ballad-16ths`, `ballad-light`, `arp-updown`, `pima`],
    },
    {
      id: `funk-16ths`,
      name: t(`Funk 16ths`),
      kit: `rock`,
      meter: { beats: 4, unit: 4 },
      stepsPerBeat: 4,
      bars: 1,
      tracks: E({
        hatClosed: `Xgxg Xgxg Xgxg Xg.g`,
        hatOpen: `.... .... .... ..x.`,
        snare: `...g X..g .g.. X..g`,
        kick: `X.x. ...x ..X. .x..`,
      }),
      fill: E({
        hatClosed: `Xgxg Xgxg .... ....`,
        snare: `...g X..g XxXx ....`,
        tomHigh: `.... .... .... Xx..`,
        tomLow: `.... .... .... ..XX`,
        kick: `X.x. .... X... ....`,
      }),
      fillEvery: 4,
      swing: 0.12,
      defaultBpm: 96,
      suggests: [`funk`, `chuck`, `gallop`],
    },
    {
      id: `shuffle`,
      name: t(`Shuffle`),
      kit: `rock`,
      meter: { beats: 4, unit: 4 },
      stepsPerBeat: 3,
      bars: 1,
      tracks: E({
        hatClosed: `X.x X.x X.x X.x`,
        snare: `... X.g ... X.g`,
        kick: `X.. ..x X.. ...`,
      }),
      fill: E({
        hatClosed: `X.x X.x ... ...`,
        snare: `... X.. xxx ...`,
        tomHigh: `... ... ... xx.`,
        tomLow: `... ... ... ..X`,
        kick: `X.. ... X.. ...`,
      }),
      fillEvery: 4,
      defaultBpm: 110,
      suggests: [`shuffle`, `travis`],
    },
    {
      id: `reggae`,
      name: t(`Reggae one-drop`),
      kit: `rock`,
      meter: { beats: 4, unit: 4 },
      stepsPerBeat: 2,
      bars: 1,
      tracks: E({ hatClosed: `xg xg xg xg`, rim: `.. .. X. ..`, kick: `.. .. X. ..` }),
      fill: E({
        hatClosed: `xg xg .. ..`,
        rim: `.. .. X. ..`,
        snare: `.. .. .x x.`,
        tomLow: `.. .. .. .X`,
        kick: `.. .. X. ..`,
      }),
      fillEvery: 8,
      swing: 0.45,
      defaultBpm: 76,
      suggests: [`reggae`, `chuck`],
    },
    {
      id: `bossa`,
      name: t(`Bossa nova`),
      kit: `rock`,
      meter: { beats: 4, unit: 4 },
      stepsPerBeat: 2,
      bars: 2,
      tracks: E({
        hatClosed: `gxgx gxgx | gxgx gxgx`,
        rim: `x..x ..x. | ..x. .x..`,
        kick: `X..x X..x | X..x X..x`,
      }),
      fill: E({
        hatClosed: `gxgx gxgx`,
        rim: `..x. .x..`,
        tomHigh: `.... ..x.`,
        tomLow: `.... ...x`,
        kick: `X..x X..x`,
      }),
      fillEvery: 8,
      defaultBpm: 132,
      suggests: [`arp-updown`, `pima`, `ballad-light`],
    },
    {
      id: `country`,
      name: t(`Country train`),
      kit: `rock`,
      meter: { beats: 4, unit: 4 },
      stepsPerBeat: 4,
      bars: 1,
      tracks: E({
        snare: `gxgx Xxgx gxgx Xxgx`,
        hatPedal: `.... x... .... x...`,
        kick: `X... .... X... ....`,
      }),
      fill: E({
        snare: `gxgx Xxgx .... ....`,
        tomHigh: `.... .... xxxx ....`,
        tomLow: `.... .... .... xxxX`,
        kick: `X... .... X... ....`,
      }),
      fillEvery: 8,
      defaultBpm: 116,
      suggests: [`d-du`, `travis`, `gallop`],
    },
    {
      id: `punk`,
      name: t(`Punk`),
      kit: `rock`,
      meter: { beats: 4, unit: 4 },
      stepsPerBeat: 2,
      bars: 1,
      tracks: E({ hatClosed: `XxXx XxXx`, snare: `.X.X .X.X`, kick: `X.X. X.X.` }),
      fill: E({ snare: `XxXx ....`, tomHigh: `.... Xx..`, tomLow: `.... ..XX`, kick: `X... X...` }),
      fillEvery: 4,
      defaultBpm: 180,
      suggests: [`all-downs`, `eighths`],
    },
    {
      id: `ballad-68`,
      name: t(`6/8 ballad`),
      kit: `rock`,
      meter: { beats: 6, unit: 8 },
      stepsPerBeat: 3,
      bars: 2,
      tracks: E({
        hatClosed: `Xxx Xxx | Xxx Xxx`,
        snare: `... X.. | ... X..`,
        kick: `X.. ... | X.x ...`,
      }),
      fill: E({ hatClosed: `Xxx ...`, snare: `..x xx.`, tomLow: `... ..X`, kick: `X.. ...` }),
      fillEvery: 4,
      defaultBpm: 56,
      suggests: [`six-eight`, `ballad-68`],
    },
    {
      id: `waltz`,
      name: t(`3/4 waltz`),
      kit: `rock`,
      meter: { beats: 3, unit: 4 },
      stepsPerBeat: 2,
      bars: 1,
      tracks: E({ hatClosed: `xg xg xg`, snare: `.. x. x.`, kick: `X. .. ..` }),
      fill: E({
        hatClosed: `xg .. ..`,
        snare: `.. xx ..`,
        tomHigh: `.. .. x.`,
        tomLow: `.. .. .X`,
        kick: `X. .. ..`,
      }),
      fillEvery: 8,
      defaultBpm: 100,
      suggests: [`waltz`, `waltz-du`],
    },
    {
      id: `jazz-waltz`,
      name: t(`Jazz waltz`),
      kit: `rock`,
      meter: { beats: 3, unit: 4 },
      stepsPerBeat: 3,
      bars: 1,
      tracks: E({
        ride: `x.. x.x x.x`,
        hatPedal: `... x.. x..`,
        rim: `... x.. x..`,
        kick: `X.. ... ...`,
      }),
      fill: E({ ride: `x.. ... ...`, snare: `... x.x x.x`, kick: `X.. ... ...` }),
      fillEvery: 8,
      defaultBpm: 138,
    },
    {
      id: `ballad-128`,
      name: t(`12/8 ballad`),
      kit: `rock`,
      meter: { beats: 12, unit: 8 },
      stepsPerBeat: 3,
      bars: 2,
      tracks: E({
        hatClosed: `Xgx Xgx Xgx Xgx | Xgx Xgx Xgx Xgx`,
        rim: `... X.. ... X.. | ... X.. ... X..`,
        kick: `X.. ... X.. ... | X.. ..x X.. ...`,
      }),
      fill: E({
        hatClosed: `Xgx Xgx ... ...`,
        rim: `... X.. ... ...`,
        snare: `... ... gxx ...`,
        tomHigh: `... ... ... xx.`,
        tomLow: `... ... ... ..X`,
        kick: `X.. ... X.. ...`,
      }),
      fillEvery: 4,
      defaultBpm: 66,
      suggests: [`shuffle`],
    },
    {
      id: `rock-ballad-68`,
      name: t(`6/8 rock ballad`),
      kit: `rock`,
      meter: { beats: 3, unit: 4 },
      feel: `6/8`,
      stepsPerBeat: 4,
      bars: 2,
      tracks: E({
        hatClosed: `X.x. x.X. x.x. | X.x. x.X. x.x.`,
        snare: `.... ..X. .... | .... ..X. ....`,
        kick: `X... .... .... | X... x... ....`,
      }),
      fill: E({
        hatClosed: `X.x. x... ....`,
        snare: `.... ..x. xx..`,
        tomHigh: `.... .... ..x.`,
        tomLow: `.... .... ...X`,
        kick: `X... .... ....`,
      }),
      fillEvery: 4,
      defaultBpm: 84,
    },
    {
      id: `two-four`,
      name: t(`2/4 march`),
      kit: `rock`,
      meter: { beats: 2, unit: 4 },
      stepsPerBeat: 4,
      bars: 2,
      tracks: E({
        hatClosed: `X.x. X.x. | X.x. X.x.`,
        snare: `.... X... | .... X...`,
        kick: `X... .... | X.x. ....`,
      }),
      fill: E({
        hatClosed: `X.x. ....`,
        snare: `.... xxx.`,
        tomLow: `.... ...X`,
        kick: `X... ....`,
      }),
      fillEvery: 8,
      defaultBpm: 100,
    },
    {
      id: `cajon`,
      name: t(`Cajon unplugged`),
      kit: `cajon`,
      meter: { beats: 4, unit: 4 },
      stepsPerBeat: 4,
      bars: 1,
      tracks: E({
        shaker: `Xgxg Xgxg Xgxg Xgxg`,
        cajonSlap: `..g. X.g. ..g. X.g.`,
        cajonBass: `X... ..x. X.x. ....`,
      }),
      fill: E({
        shaker: `Xgxg Xgxg .... ....`,
        cajonSlap: `..g. X.g. xxXx XxXX`,
        cajonBass: `X... ..x. .... ....`,
      }),
      fillEvery: 8,
      defaultBpm: 92,
      suggests: [`folk`, `d-du`, `travis`],
    },
  ];
function Tt(e) {
  return e.map((e) => Array.from({ length: 24 }, (t, n) => e[n] ?? `.`).join(``)).join(` | `);
}
var D = (e) => ({ 0: e, 6: e, 12: e, 18: e });
function Et(e) {
  let t = {
      verse: {},
      build: { 0: `X` },
      chorus: D(`X`),
      triplet: { 0: `X`, 6: `X`, 12: `X`, 16: `X`, 20: `X` },
    },
    n = {
      verse: D(`x`),
      build: D(`x`),
      chorus: D(`x`),
      triplet: { 0: `x`, 6: `x`, 12: `x`, 16: `x`, 20: `x` },
    },
    r = {
      verse: D(`x`),
      build: D(`x`),
      chorus: { 0: `x`, 12: `x` },
      triplet: { 0: `x`, 12: `x`, 16: `x` },
    },
    i = { verse: {}, build: {}, chorus: { 6: `X`, 18: `X` }, triplet: { 6: `X`, 20: `X` } },
    a = { verse: D(`x`), build: {}, chorus: {}, triplet: {} },
    o = (t) => Tt(e.map((e) => t[e])),
    s = { crash: o(t), hatPedal: o(n), kick: o(r), snare: o(i) };
  return (e.includes(`verse`) && (s.tomLow = o(a)), E(s));
}
var Dt = [12, 12, 12, 12, 12, 18, ...Array(17).fill(12), 6];
function Ot(e) {
  return Dt.flatMap((t, n) => e(t, n));
}
function kt(e, t, n, r) {
  let i = Ot((i, a) => {
    if (i === 6) return [...n];
    let o = [...(a === 0 && r ? r : e)];
    return i === 18 ? [...o, ...t] : o;
  });
  return Array.from({ length: i.length / 12 }, (e, t) =>
    i.slice(12 * t, 12 * t + 12).join(``),
  ).join(` | `);
}
var O = [l],
  At = [
    {
      id: `nothing-else-matters-intro-drums`,
      name: t(`Song drums`),
      kit: `rock`,
      meter: { beats: 3, unit: 4 },
      feel: `6/8`,
      stepsPerBeat: 4,
      bars: 24,
      tracks: E({
        crash: kt(`............`, `......`, `......`, `X...........`),
        hatClosed: kt(`X.x.x.X.x.x.`, `x.x.x.`, `x.x.x.`, `..x.x.X.x.x.`),
        snare: kt(`......X.....`, `......`, `......`),
        kick: kt(`X...........`, `x.....`, `......`),
      }),
      defaultBpm: 71,
    },
    {
      id: `iris-verse-drums`,
      name: t(`Song drums`),
      kit: `rock`,
      meter: { beats: 3, unit: 4 },
      feel: `6/8`,
      stepsPerBeat: 4,
      bars: 8,
      tracks: E({
        crash: `X... .... .... | .... .... .... | .... .... .... | .... .... .... | .... .... .... | .... .... .... | .... .... .... | .... .... ....`,
        hatClosed: `..x. x.x. x.x. | x.x. x.x. x.x. | x.x. x.x. x.x. | x.x. x.x. x.x. | x.x. x.x. x.x. | x.x. x.x. x.x. | x.x. x.x. x.x. | x.x. x.x. x.x.`,
        snare: `.... ..X. .... | .... ..X. .... | .... ..X. .... | .... ..X. .... | .... ..X. .... | .... ..X. .... | .... ..X. .... | .... ..X. ....`,
        kick: `X... .... .... | X... .... .... | X... .... .... | X... .... .... | X... .... .... | X... .... .... | X... .... .... | X... .... ..x.`,
      }),
      defaultBpm: 78,
    },
    {
      id: `iris-strum-drums`,
      name: t(`Song drums`),
      kit: `rock`,
      meter: { beats: 4, unit: 4 },
      stepsPerBeat: 4,
      bars: 10,
      tracks: E({
        crash: `X... .... .... .... | .... .... X... .... | .... .... .... .... | X... .... .... .... | .... .... X... .... | .... .... .... .... | X... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... ....`,
        hatClosed: `.... .... .... x... | .... .... .... .... | .... .... .... .... | .... .... .... x.x. | x... .... ..x. x... | .... .... .... .... | ..x. x.x. x.x. x.x. | x.x. x.x. x.x. x.x. | x.x. x.x. x.x. x.x. | x.x. x.x. x.x. x.x.`,
        hatOpen: `..x. x.x. x.x. ..x. | x.x. x.x. ..x. x.x. | x.x. x.x. x... .... | ..x. x.x. x.x. .... | ..x. x.x. .... ..x. | x.x. x.x. x... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... ....`,
        snare: `.... ..X. .... .... | ..X. .... .... ..X. | .... .... ..X. .... | .... ..X. .... .... | ..X. .... .... ..X. | .... ...x ..X. .... | ...x .... .... X... | ...x .... .... X... | ...x .... .... X... | ...x .... .... X...`,
        kick: `X... .x.. .... X..x | .x.. ..x. X... .x.. | .... X... .x.x .... | X... .x.. .... X... | .x.. .xx. X... .x.. | .... X... .x.x .... | X... ..x. ..x. .... | X... ..x. .xx. .... | X... ..x. ..x. .... | X... ..x. .xx. ....`,
        tomHigh: `.... .... .... .... | .... .... .... .... | .... .... .... x... | .... .... .... .... | .... .... .... .... | .... .... .... x... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... ....`,
        tomLow: `.... .... .... .... | .... .... .... .... | .... .... .... .xxx | .... .... .... .... | .... .... .... .... | .... .... .... .xxx | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... ....`,
      }),
      defaultBpm: 78,
    },
    {
      id: `only-exception-drums`,
      name: t(`Song drums`),
      kit: `rock`,
      meter: { beats: 3, unit: 4 },
      stepsPerBeat: 3,
      bars: 32,
      tracks: E({
        crash: `X.. ... ... | ... ... ... | ... ... ... | ... ... ... | X.. ... ... | ... ... ... | ... ... ... | ... ... ... | X.. ... ... | ... ... ... | ... ... ... | ... ... ... | X.. ... ... | ... ... ... | ... ... ... | ... ... ... | X.. ... ... | x.. ... ... | ... ... ... | x.. ... ... | X.. ... ... | x.. ... ... | ... ... ... | x.. ... ... | X.. ... ... | x.. ... ... | ... ... ... | x.. ... ... | X.. ... ... | x.. ... ... | ... ... ... | ... ... ...`,
        ride: `... ... ... | ... ... ... | ... ... ... | ... ... ... | ... ... ... | ... ... ... | ... ... ... | ... ... ... | ... ... ... | ... ... ... | ... ... ... | ... ... ... | ... ... ... | ... ... ... | ... ... ... | ... ... ... | ... x.. x.. | ... x.. x.. | x.. x.. x.. | ... x.. x.. | ... x.. x.. | ... x.. x.. | x.. x.. x.. | ... ... ... | ... x.. x.. | ... x.. x.. | x.. x.. x.. | ... x.. ... | ... x.. x.. | ... x.. x.. | x.. x.. x.. | ... ... ...`,
        snare: `... ... ... | ... ... ... | ... ... ... | ... ... ... | ... ... ... | ... ... ... | ... ... ... | ... ... ... | ... ... ... | ... ... ... | ... ... ... | ... ... ... | ... ... ... | ... ... ... | ... x.. ... | X.. ... ... | ... ... ... | X.. ... ..x | ... ... ... | X.. ... ... | ... ... ... | X.. ... ..x | ... ... ... | X.. ... ... | ... ... ... | X.. ... ..x | ... ... ... | X.. ..x xxx | ... ... ... | X.. ... ..x | ... ... ... | X.. ... ...`,
        kick: `X.. ... ... | x.. ... ... | X.. x.. ... | x.. ... ... | X.. ... x.. | x.. ... ..x | X.. x.. ..x | ... ... ... | X.. ... x.. | x.. ... ... | X.. ... ..x | x.. ... ... | X.. ... ... | x.. ... ... | X.. ..x ..x | ... ... ... | X.. x.. x.. | ... ... ... | X.x ... ..x | ... ... ... | X.. x.. x.. | ... ... ... | X.x ... ..x | ... ... ... | X.. x.. x.. | ... ... ... | X.x ... ..x | ... ... ... | X.. x.. x.. | ... ... ... | X.x ... ..x | ... ... ...`,
        tomHigh: `... ..x ... | ... ... ... | ... ... ... | ... ..x ... | ... ... ... | ... ... ... | ... ... ... | x.. ... ... | ... ... ... | ... ... ... | ... ... ... | ... ..x ... | ... ..x ... | ... ... ... | ... ... ... | ... .x. ... | ... ... ... | ... ... ... | ... ... ... | ... ... ... | ... ... ... | ... ... ... | ... ... ... | ... x.. ... | ... ... ... | ... ... ... | ... ... ... | ... ... ... | ... ... ... | ... ... ... | ... ... ... | ... xx. ...`,
        tomLow: `... ... x.. | X.. ... ... | ... ... ... | X.. ... x.. | ... ... ... | X.. ... ... | ... ... ... | ... .x. .x. | ... ... ... | X.. ... ... | ... ... ... | X.. ... x.. | ... ... x.. | X.. ... ... | x.. ... ... | ... ... .x. | ... ... ... | ... ... ... | ... ... ... | ... ... ... | ... ... ... | ... ... ... | ... ... ... | ... ... .x. | ... ... ... | ... ... ... | ... ... ... | ... ... ... | ... ... ... | ... ... ... | ... ... ... | ... ..x x..`,
      }),
      defaultBpm: 138,
    },
    {
      id: `seven-nation-army-drums`,
      name: t(`Song drums`),
      kit: `rock`,
      meter: { beats: 4, unit: 4 },
      stepsPerBeat: 6,
      bars: 8,
      mixDb: { hatPedal: -10, tomLow: -6 },
      tracks: Et([`verse`, `verse`, `verse`, `verse`, `chorus`, `chorus`, `triplet`, `chorus`]),
      defaultBpm: 124,
    },
    {
      id: `seven-nation-army-build-drums`,
      name: t(`Song drums`),
      kit: `rock`,
      meter: { beats: 4, unit: 4 },
      stepsPerBeat: 6,
      bars: 10,
      mixDb: { hatPedal: -10, tomLow: -6 },
      tracks: Et([
        `build`,
        `build`,
        `chorus`,
        `chorus`,
        `triplet`,
        `chorus`,
        `chorus`,
        `chorus`,
        `triplet`,
        `chorus`,
      ]),
      defaultBpm: 124,
    },
    {
      id: `teen-spirit-drums`,
      name: t(`Song drums`),
      kit: `rock`,
      meter: { beats: 4, unit: 4 },
      stepsPerBeat: 4,
      bars: 16,
      tracks: E({
        crash: `.... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | X... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | X... .... .... .... | .... .... .... .... | X... .... .... .... | .... .... .... ....`,
        hatClosed: `.... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | x.x. x.x. x.x. x.x. | x.x. x.x. x.x. x... | x.x. x.x. x.x. x.x. | x.x. x.x. x.x. x... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... ....`,
        hatOpen: `.... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... x... x... x... | x... x... x... x... | x... x... x... x... | x... x... x... x... | .... .... .... .... | .... .... .... ..x. | .... .... .... .... | .... .... .... ..x. | ..x. x.x. x.x. x.x. | x.x. x.x. x.x. x.x. | ..x. x.x. x.x. x.x. | .... .... .... ....`,
        hatPedal: `.... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | x... .... .... .... | .... .... .... .... | x... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | x... .... .... ....`,
        snare: `.... .... .... .... | .... .... .... .... | .... .... .... .... | X... X... X... X... | .... X..x .x.. X... | .... X..x .x.. X... | .... X..x .x.. X... | .... X..x .x.. X... | .... X... .... X... | .... X... .... X... | .... X... .... X... | .... X... .... X... | .... X... .... X... | .... X... .... X... | .... X... .... X... | xxxx Xxxx xxx. X...`,
        kick: `.... .... .... .... | .... .... .... .... | .... .... .... .... | .x.x .x.x .x.x .x.x | X..x .... x.xx ..x. | X..x .... x.xx ..x. | X..x .... x.xx ..x. | X..x .... x.xx ..x. | X.x. .... x.x. .... | X.x. .... x.x. .... | X.x. .... x.x. .... | X.x. .... x.x. .... | X.x. ..x. x.x. ..x. | X.x. ..x. x.x. ..x. | X.x. ..x. x.x. ..x. | X.x. x.x. x..x ..x.`,
      }),
      defaultBpm: 117,
    },
    {
      id: `teen-spirit-chorus-drums`,
      name: t(`Song drums`),
      kit: `rock`,
      meter: { beats: 4, unit: 4 },
      stepsPerBeat: 4,
      bars: 16,
      tracks: E({
        crash: `X... .... .... .... | X... .... .... .... | X... .... .... .... | X... .... .... .... | X... .... .... .... | X... .... .... .... | X... .... .... .... | X... .... .... .... | X... x... x... x... | X... x... x... x... | X... x... x... x... | X... x... x... x... | X... .... .... .... | X... .... .... .... | X... .... .... .... | X... .... .... ....`,
        hatClosed: `.... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... ..x. ...x | .... .... .... .... | .... .... .... ....`,
        hatOpen: `.... x... x... x... | .... x... x... x... | .... x... x... x... | .... x... x... x... | .... x... x... x... | .... x... x... x... | .... x... x... x... | .... x... x... x... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... x... x... .... | .... x... .... .... | .... x... x... .... | .... x... x... ....`,
        hatPedal: `.... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... x... | .... .... .... .... | .... .... .... x... | .... .... ..x. ....`,
        snare: `.... X..x .x.. X... | .... X..x .x.. X... | .... X..x .x.. X... | .... X..x .x.. X... | .... X..x .x.. X... | .... X..x .x.. X... | .... X..x .x.. X... | .... X..x .x.. X... | .... X..x .x.. X... | .... X..x .x.. X... | .... X..x .x.. X... | .... X... x... X... | .... X... x... .... | .... X... x... .... | .... X... x... .... | .... X... ..xx Xxxx`,
        kick: `X..x .... x.xx ..x. | X..x .... x.xx ..x. | X..x .... x.xx ..x. | X..x .... x.xx ..x. | X..x .... x.xx ..x. | X..x .... x.xx ..x. | X..x .... x.xx ..x. | X..x .... x.xx ..x. | X..x .... x.xx ..x. | X..x .... x.xx ..x. | X..x .... x.xx ..x. | X..x ..xx ..xx ..x. | X.x. ...x ..x. .... | X.x. ...x .x.x ..x. | X.x. ...x ..x. .... | X.x. ..x. x... ....`,
        tomHigh: `.... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... ..xx .... .... | .... .... .... .x.. | .... ..xx .... .... | .... .... .... ....`,
      }),
      defaultBpm: 117,
    },
    c(t(`Song drums`)),
    {
      id: `sweet-child-drums`,
      name: t(`Song drums`),
      kit: `rock`,
      meter: { beats: 4, unit: 4 },
      stepsPerBeat: 4,
      bars: 40,
      tracks: E({
        crash: `.... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... ..xx | x... .... .... .... | .... .... .... ..xx | x... .... .... .... | .... .... .... ..xx | x... .... .... .... | .... .... .... .... | x... .... .... .... | .... .... .... .... | X... .... .... .... | .... .... .... .... | X... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | ..x. .... x... x... | X... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... x... x... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | ..x. .... x... x...`,
        ride: `.... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | x... .... .... .... | .... .... .... .... | x... .... .... .... | .... .... .... .... | x... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... x.x. x.x. | x.x. x.x. x.x. x.x. | .... x.x. x.x. x.x. | x.x. x.x. x.x. x.x. | x.x. x.x. x.x. x.x. | x.x. x.x. x.x. x.x. | x.x. x.x. x.x. x.x. | x... x.x. ..x. ..x. | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... ....`,
        hatOpen: `.... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... ..xx | .... .... .... .... | .... .... .... ..xx | .... .... .... .... | .... .... .... ..xx | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... ....`,
        hatClosed: `.... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... x.x. .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... x.x. x.x. x.x. | x.x. x.x. x.x. x.x. | x.x. x.x. x.x. x.x. | x.x. x.x. x.x. x.x. | x.x. x.x. x.x. x.x. | x.x. x.x. x.x. x.x. | x.x. x.x. x.x. x.x. | x... x.x. .... .... | x.x. x.x. x.x. x.x. | x.x. x.x. x.x. x.x. | x.x. x.x. x.x. x.x. | x.x. x.x. x.x. x.x. | x.x. x.x. x.x. x.x. | x.x. x.x. x.x. x.x. | x.x. x.x. x.x. x.x. | x... x.x. .... ....`,
        hatPedal: `.... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | x... x... x... x... | x... x... x... x... | x... x... x... x... | x... x... x... x... | x... x... x... x... | x... x... x... x... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... ....`,
        tomLow: `.... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | ..x. x.x. x.x. x.x. | x.x. x.x. .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... ....`,
        snare: `.... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | x.x. x.x. x.x. x.x. | x.x. x.x. x... X... | .... X... .... X... | .... X... .... X... | .... X... .... X... | .... X... .... X... | .... X... .... X... | .... X... .... X... | .... X... .... X... | ..x. .... x... X... | .... X... .... X... | .... X... .... X... | .... X... .... X... | .... X... .... X... | .... X... .... X... | .... X... .... X... | .... X... .... X... | ..x. .... x... X... | .... X... .... X... | .... X... .... X... | .... X... .... X... | .... X... .... X... | .... X... .... X... | .... X... .... X... | .... X... .... X... | ..x. .... x... X...`,
        kick: `.... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | x... .... .... .... | .... .... .... .... | x... .... .... .... | .... .... .... .... | x... .... .... .... | .... .... .... .... | x.x. x.x. x.x. x.x. | x.x. x.x. ..x. ..x. | X... ..x. x... ..x. | X... ..x. x... ..x. | X... ..x. x... ..x. | X... ..x. x... ..x. | X... ..x. x... ..x. | X... ..x. x... ..x. | X... ..x. x... ..x. | X... ..x. ..x. ..x. | X... ..x. x... ..x. | X... ..x. x... ..x. | X... ..x. x... ..x. | X... ..x. x.x. ..x. | X... ..x. x... ..x. | X... ..x. x... ..x. | X... ..x. x... ..x. | X... x.x. ..x. ..x. | x... ..x. x... ..x. | x... ..x. x... ..x. | x... ..x. x... ..x. | x... ..x. x... ..x. | x... ..x. x... ..x. | x... ..x. x... ..x. | x... ..x. x... .... | x... ..x. ..x. ..x.`,
      }),
      defaultBpm: 125,
    },
    {
      id: `sweet-child-chorus-drums`,
      name: t(`Song drums`),
      kit: `rock`,
      meter: { beats: 4, unit: 4 },
      stepsPerBeat: 4,
      bars: 16,
      tracks: E({
        crash: `X... ..x. .... .... | X... ..x. .... .... | X... .... .... .... | .... .... .... .... | X... ..x. .... .... | X... ..x. .... .... | X... .... .... .... | .... .... ..x. x... | X... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | ..x. .... x... x...`,
        ride: `.... .... ..x. x.x. | .... .... ..x. x.x. | .... x.x. x.x. x.x. | x.x. x.x. x.x. x.x. | ..x. .... ..x. x.x. | .... .... ..x. x.x. | .... x.x. x.x. x.x. | x.x. x.x. x... .... | .... x.x. x.x. x.x. | x.x. x.x. x.x. x.x. | x.x. x.x. x.x. x.x. | x.x. x.x. x.x. x.x. | x.x. x.x. x.x. x.x. | x.x. x.x. x.x. x.x. | x.x. x.x. x.x. x.x. | x... x.x. ..x. ..x.`,
        snare: `.... X... .... X... | .... X... .... X... | .... X... .... X... | .... X... .... X... | .... X... .... X... | .... X... .... X... | .... X... .... X... | .... X... ..x. X... | .... X... .... X... | .... X... .... X... | .... X... .... X... | .... X... .... X... | .... X... .... X... | .... X... .... X... | .... X... .... X... | ..x. .... x... X...`,
        kick: `X... ..x. ..x. .... | X... ..x. ..x. ..x. | X... ..x. x... ..x. | X... ..x. x... .... | X... ..x. ..x. .... | X... ..x. ..x. .... | X... ..x. x... ..x. | X... ..x. x... .... | x... .... x... ..x. | x... .... x... ..x. | x... .... x... ..x. | x... ..x. x... .... | x... ..x. x... .... | x... ..x. x... .... | x... ..x. x... ..x. | x... ..x. ..x. ..x.`,
      }),
      defaultBpm: 125,
    },
    {
      id: `come-as-you-are-drums`,
      name: t(`Song drums`),
      kit: `rock`,
      meter: { beats: 4, unit: 4 },
      stepsPerBeat: 4,
      bars: 12,
      tracks: E({
        crash: `X... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | X... x... x... x... | X... .... .... .... | X... x... x... x... | X... .... .... .... | X... x... x... x... | X... .... .... .... | X... x... x... x... | X... .... .... ....`,
        ride: `..x. x.x. x.x. x.x. | x.x. x.x. x.x. x.x. | x.x. x.x. x.x. x.x. | x.x. x.x. x.x. x.x. | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... ....`,
        snare: `.... X..x .... X... | .... X... .... X... | .... X..x .... X... | .... X... .... X... | .... X... .... X... | .... Xxxx xxxx Xxxx | .... X... .... X... | .xxx Xxxx xxxx Xxxx | .... X... .... X... | .xxx Xxxx xxxx Xxxx | .... X... .... X... | ...x Xxxx .... X...`,
        kick: `X... .... x.x. ..x. | X.x. ..x. ..x. ..x. | X... .... x.x. ..x. | X.x. ..x. ..x. ..x. | X... .... x.x. .... | X.x. x.x. x.x. x.x. | X... .... x.x. .... | X.x. x.x. x.x. x.x. | X... .... x.x. .... | X.x. x.x. x.x. x.x. | X... .... x.x. .... | X... .... ...x ..x.`,
        tomHigh: `.... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... xxx. ....`,
      }),
      defaultBpm: 120,
    },
    {
      id: `come-as-you-are-chorus-drums`,
      name: t(`Song drums`),
      kit: `rock`,
      meter: { beats: 4, unit: 4 },
      stepsPerBeat: 4,
      bars: 16,
      tracks: E({
        crash: `X... x... x... x... | X... .... .... .... | X... x... x... x... | X... .... .... .... | X... x... x... x... | X... .... .... .... | X... x... x... x... | .... .... .... .... | X... .... .... .... | X... .... .... .... | X... .... .... .... | X... .... .... .... | X... .... .... .... | X... .... .... .... | X... .... .... .... | X... .... .... x...`,
        hatOpen: `.... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... x.x. x.x. x.x. | .... x.x. x.x. x... | .... x.x. x.x. x.x. | .... x.x. x.x. x... | .... x.x. x.x. x.x. | .... x.x. x.x. x... | .... x.x. x.x. x.x. | .... x.x. x.x. ....`,
        snare: `.... X... .... X... | .xxx Xxxx xxxx Xxxx | .... X... .... X... | .xxx Xxxx xxxx Xxxx | .... X... .... X... | ..xx Xxxx xxxx Xxxx | .... X... .... X... | x... .x.. .x.. .x.. | .... X... .... X... | .... X... .... X.xx | .... X... .... X... | .... X... .... X.xx | .... X... .... X... | .... X... .... X.xx | .... X... .... X... | .... X... .... X...`,
        kick: `X... .... x.x. .... | X.x. x.x. x.x. x.x. | X... .... x.x. .... | X.x. x.x. x.x. x.x. | X... .... x.x. .... | X.x. x.x. x.x. x.x. | X... .... x.x. .... | X.x. .x.x .x.x .x.x | X.x. ..x. x.x. .... | X.x. .... x.x. .... | X.x. .... x.x. .... | X.x. .... x.x. .... | X.x. .... x.x. .... | X.x. .... x.x. .... | X.x. .... x.x. .... | X.x. .... x.x. ..x.`,
      }),
      defaultBpm: 120,
    },
    {
      id: `enter-sandman-drums`,
      name: t(`Song drums`),
      kit: `rock`,
      meter: { beats: 4, unit: 4 },
      stepsPerBeat: 4,
      bars: 12,
      tracks: E({
        crash: `.... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... ..x. | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... ..x.`,
        hatClosed: `.... x... .... x... | .... x... .... x... | .... x... .... x... | .... x... .... x... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... ....`,
        hatOpen: `.... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | ..x. x.x. x.x. x.x. | x.x. x.x. x.x. x.x. | x.x. x.x. x.x. x.x. | x.x. x.x. x.x. x... | ..x. x.x. x.x. x.x. | x.x. x.x. x.x. x.x. | x.x. x.x. x.x. x.x. | x.x. x.x. x.x. x...`,
        snare: `.... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... X... .... X... | .... X... .... X... | .... X... .... X... | .... X... .... X... | .... X... .... X... | .... X... .... X... | .... X... .... X... | .... X... .... X...`,
        kick: `.... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... x... .... | X... .... x... .... | X... .... x... .... | X... .... x... ..x. | .... .... x... .... | X... .... x... .... | X... .... x... .... | X... .... x... ..x.`,
      }),
      defaultBpm: 123,
    },
    {
      id: `riptide-drums`,
      name: t(`Song drums`),
      kit: `rock`,
      meter: { beats: 4, unit: 4 },
      stepsPerBeat: 4,
      bars: 2,
      tracks: E({
        shaker: `gggg gggg gggg gggg | gggg gggg gggg gggg`,
        ride: `x.x. x.x. x.x. x.x. | x.x. x.x. x.x. x.x.`,
        hatClosed: `..x. ..x. ..x. ..x. | ..x. ..x. ..x. ..x.`,
        kick: `X... X... X... X... | X... X... X... X...`,
      }),
      mixDb: { kick: 4 },
      defaultBpm: 102,
    },
    {
      id: `free-fallin-drums`,
      name: t(`Song drums`),
      kit: `rock`,
      meter: { beats: 4, unit: 4 },
      stepsPerBeat: 4,
      bars: 8,
      tracks: E({
        crash: `X... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... ....`,
        hatClosed: `..x. x.x. x.x. x.x. | x.x. x.x. x.x. x.x. | x.x. x.x. x.x. x.x. | x.x. x.x. x.x. x.x. | x.x. x.x. x.x. x.x. | x.x. x.x. x.x. x.x. | x.x. x.x. x.x. x.x. | x.x. x.x. x... ....`,
        hatPedal: `.... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... ....`,
        snare: `.... X... .... X... | .... X... .... X... | .... X... .... X... | .... X... .... X... | .... X... .... X... | .... X... .... X... | .... X... .... X... | .... X... ..xx ....`,
        kick: `X... ..x. .... .... | X... ..x. .... .... | X... ..x. .... .... | X... ..x. .... .... | X... ..x. .... .... | X... ..x. .... .... | X... ..x. .... .... | X... ..x. .... ....`,
        tomHigh: `.... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... x.x.`,
        tomLow: `.... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... ...x`,
      }),
      defaultBpm: 84,
    },
    {
      id: `seen-the-rain-drums`,
      name: t(`Song drums`),
      kit: `rock`,
      meter: { beats: 4, unit: 4 },
      stepsPerBeat: 4,
      bars: 26,
      tracks: E({
        crash: `.... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | X... .... .... .... | .... .... .... .... | X... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | X... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... ....`,
        hatClosed: `x.x. x.x. x.x. x.x. | x.x. x.x. x.x. x.x. | x.x. x.x. x.x. x.x. | x.x. x.x. x.x. x.x. | ..x. x.x. x.x. x.x. | x.x. x.x. x.x. x.x. | ..x. x.x. x.x. x.x. | x.x. x.x. x.x. x.x. | x.x. x.x. x.x. x.x. | x.x. x.x. x.x. x.x. | x.x. x.x. x.x. x.x. | x.x. x.x. x.x. x.x. | x.x. x.x. x.x. x.x. | x.x. x.x. .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | x.x. x.x. x.x. x.x. | x.x. x.x. x.x. x.x.`,
        hatOpen: `.... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... .... .... | .... .... x.x. x.x. | ..x. x.x. x.x. x.x. | x.x. x.x. x.x. x.x. | x.x. x.x. x.x. x.x. | x.x. x.x. x.x. x.x. | x.x. x.x. x.x. x.x. | x.x. x.x. x.x. x.x. | x.x. x.x. x.x. x.x. | x.x. x.x. x.x. x.x. | x.x. x.x. x.x. x.x. | x.x. x.x. x.x. x.x. | .... .... .... .... | .... .... .... ....`,
        snare: `.... X... .... X... | .... X... .... X... | .... X... .... X... | .... X... .... X... | .... X... .... X... | .... X... .... X... | .... X... .... X... | .... X... .... X... | .... X... .... X... | .... X... .... X... | .... X... .... X... | .... X... .... X... | .... X... .... X... | x.x. X.x. x.x. X.x. | .... X... .... X... | .... X... .... X... | .... X... .... X... | .... X... ..x. X... | .... X... .... X... | .... X... .... X... | .... X... .... X... | .... X... ..x. X... | .... X... .... X... | .... X... .... X... | .... X... .... X... | .... X... .... X...`,
        kick: `X... ..x. x... .... | X... ..x. x... .... | X... ..x. x... .... | X.x. ..x. ..x. .... | X... ..x. x... .... | X.x. ..x. ..x. ..x. | X... ..x. x... .... | X... ..x. x... .... | X... ..x. x... .... | X... ..x. x... .... | X... ..x. x... .... | X... ..x. x... .... | X... ..x. x... .... | X.x. x.x. x.x. x.x. | X... ..x. x... .... | X... ..x. x... .... | X... ..x. x... ..x. | X... ..x. x... ..x. | X... ..x. x... ..x. | X... ..x. x... ..x. | X... ..x. x... ..x. | X... ..x. x... ..x. | X... ..x. x... ..x. | X... ..x. x... .... | X... ..x. x... .... | X.x. ..x. ..x. ..x.`,
      }),
      defaultBpm: 116,
    },
    ...O.flatMap((e) => e.drums),
  ],
  jt = `1 & 2 & 3 & 4 &`,
  Mt = `1 e & a 2 e & a 3 e & a 4 e & a`,
  Nt = `1 & a 2 & a 3 & a 4 & a`,
  k = {
    accent: `backbeat`,
    gapMs: 8,
    maxSpreadMs: 30,
    upReach: 0.5,
    upGapFactor: 0.95,
    phraseBars: 2,
  },
  Pt = { ...k, phraseBars: 8 },
  Ft = {
    accent: `backbeat`,
    accentAmount: 0.08,
    gapMs: 10,
    maxSpreadMs: 30,
    upReach: 0.4,
    timingScale: 1.3,
    upGapFactor: 0.65,
  },
  It = {
    accent: `downbeat`,
    gapMs: 10,
    maxSpreadMs: 30,
    upReach: 0.4,
    timingScale: 1.3,
    upGapFactor: 0.65,
  },
  Lt = {
    accent: `late`,
    gapMs: 7,
    maxSpreadMs: 24,
    laidBackMs: 4,
    upGapFactor: 1.1,
    skipHighE: 0.3,
  },
  Rt = {
    ...Ft,
    accentAmount: 0.04,
    bassNotes: 1.8,
    velocitySd: 0.08,
    offbeatTrim: -0.06,
    ghosts: 0.9,
  },
  zt = {
    ...k,
    accentAmount: 0.08,
    offbeatTrim: 0.08,
    bassNotes: 1,
    choke: 0.65,
    chokeMaxBpm: 92,
    phraseMaxBpm: 92,
  },
  A = (e, t, n, r, i, a = 2, o = 4, s = a === 4 ? Mt : a === 3 ? Nt : jt) => ({
    id: e,
    name: t,
    stepsPerBeat: a,
    beatsPerBar: o,
    steps: n,
    feel: r,
    soundsLike: i,
    count: s,
  }),
  Bt = [
    A(
      `folk`,
      t(`Old Faithful (D-DU-UDU)`),
      `D-DU-UDU`,
      { ...Ft, bassNotes: 1.4, phraseBars: 2, choke: 0.65, chokeChance: 0.5 },
      [`Brown Eyed Girl`, `Good Riddance (Time of Your Life)`, `How to Save a Life`],
    ),
    A(`quarters`, t(`Quarter downs`), `D-D-D-D-`, k, [`Stand By Me`, `Imagine`]),
    A(`all-downs`, t(`All downs (punk 8ths)`), `DDDDDDDD`, { ...k, palmMute: `verse` }, [
      `Blitzkrieg Bop`,
      `Knockin' on Heaven's Door`,
    ]),
    A(`eighths`, t(`Down-up 8ths`), `DUDUDUDU`, Ft, [`White Winter Hymnal`, `Hey, Soul Sister`]),
    A(`d-du`, `D-DUDUDU`, `D-DUDUDU`, Ft, [`Dancing in the Dark`]),
    A(`ballad`, t(`Ballad D-D-DUDU`), `D-D-DUDU`, Rt, [`Patience`, `Wish You Were Here`]),
    A(`chuck`, t(`Chuck backbeat (D-xU)`), `D-xUD-xU`, { ...k, gapMs: 7, maxSpreadMs: 26 }, [
      `Budapest`,
      `I'm Yours`,
    ]),
    A(`boom-chick`, t(`Boom-chick (country)`), `D-DUD-DU`, { ...It, boom: !0 }, [
      `Folsom Prison Blues`,
      `Ring of Fire`,
    ]),
    A(
      `indie`,
      t(`Indie rock`),
      `D-D-D-DUD-D-D-DU`,
      Pt,
      [`Save Tonight`, `Dani California`, `Country House`],
      4,
    ),
    A(
      `pop`,
      t(`Modern (quarter, 8th, 16th)`),
      `D---D-D-D-DU-UDU`,
      zt,
      [`Let Her Go`, `Live Forever`],
      4,
    ),
    A(
      `ballad-light`,
      t(`Soft 16ths`),
      `d--u-u-ud--u-u-u`,
      Rt,
      [`Horse with No Name`, `Riptide`],
      4,
    ),
    A(
      `ballad-16ths`,
      t(`Ballad 16ths (down-up)`),
      `DuduDuduDuduDudu`,
      Rt,
      [`Thinking Out Loud`, `Perfect`, `Say You Won't Let Go`],
      4,
    ),
    A(`gallop`, t(`Gallop (D-DU)`), `D-DUD-DUD-DUD-DU`, Pt, [`Wonderwall`, `Pinball Wizard`], 4),
    A(`dduu`, t(`D DU UD D DU (16ths)`), `D-DU-UD-D---D--U`, Ft, [], 4),
    A(
      `funk`,
      t(`Funk 16ths with chucks`),
      `D-xUD-xUD-xUD-xU`,
      Lt,
      [`Play That Funky Music`, `Get Lucky`],
      4,
    ),
    A(
      `reggae`,
      t(`Reggae skank`),
      `--Ux--Ux--Ux--Ux`,
      { ...Lt, accent: `even`, laidBackMs: 8 },
      [`One Love`, `Three Little Birds`],
      4,
    ),
    A(
      `shuffle`,
      t(`Shuffle`),
      `D-UD-UD-UD-U`,
      { ...k, laidBackMs: 6 },
      [`Blue Suede Shoes`, `Pride and Joy`],
      3,
    ),
    A(
      `waltz`,
      t(`Country waltz 3/4 (boom-chick-chick)`),
      `D-D-DU`,
      { ...It, boom: !0 },
      [`Tennessee Waltz`],
      2,
      3,
      `1 & 2 & 3 &`,
    ),
    A(`waltz-du`, `3/4 D-DUDU`, `D-DUDU`, It, [`Piano Man`, `Norwegian Wood`], 2, 3, `1 & 2 & 3 &`),
    A(
      `six-eight`,
      `6/8 D-D-U`,
      `DDUDDU`,
      It,
      [`House of the Rising Sun`, `Hallelujah`],
      3,
      2,
      `1 2 3 4 5 6`,
    ),
  ],
  j = {
    clean: !0,
    accent: `downbeat`,
    accentAmount: 0.035,
    gapMs: 5,
    maxSpreadMs: 25,
    upGapFactor: 0.8,
    upScale: 0.93,
  },
  M = [
    A(
      `folk`,
      t(`Pop staple · D DU U DU`),
      `D-DU-UDU`,
      { ...j, levels: [0.77, 0, 0.82, 0.67, 0, 0.72, 0.8, 0.66] },
      [],
    ),
    A(
      `d-du`,
      t(`Pop & ballad · D DU DU DU`),
      `D-DUDUDU`,
      { ...j, levels: [0.77, 0, 0.81, 0.67, 0.74, 0.65, 0.8, 0.68] },
      [],
    ),
    A(
      `ballad`,
      t(`Gentle ballad · D D DU DU`),
      `D-D-DUDU`,
      { ...j, levels: [0.78, 0, 0.73, 0, 0.77, 0.66, 0.75, 0.63] },
      [],
    ),
    A(
      `all-downs`,
      t(`Rock · driving eighths`),
      `DDDDDDDD`,
      { ...j, levels: [0.79, 0.64, 0.85, 0.67, 0.77, 0.64, 0.85, 0.67] },
      [],
    ),
    A(
      `indie`,
      t(`Rock · downs with upstroke pickups`),
      `D-D-D-DUD-D-D-DU`,
      {
        ...j,
        levels: [0.78, 0, 0.68, 0, 0.84, 0, 0.7, 0.64, 0.76, 0, 0.67, 0, 0.84, 0, 0.7, 0.65],
      },
      [],
      4,
    ),
    A(
      `six-eight`,
      t(`6/8 ballad · D D U D D U`),
      `DDUDDU`,
      { ...j, levels: [0.81, 0.64, 0.68, 0.77, 0.62, 0.66] },
      [],
      3,
      2,
      `1 2 3 4 5 6`,
    ),
    A(
      `quarters`,
      t(`Steady downs`),
      `D-D-D-D-`,
      { ...j, levels: [0.78, 0, 0.72, 0, 0.76, 0, 0.72, 0] },
      [],
    ),
    A(
      `eighths`,
      t(`Down-up eighths`),
      `DUDUDUDU`,
      { ...j, levels: [0.77, 0.64, 0.81, 0.68, 0.75, 0.63, 0.8, 0.66] },
      [],
    ),
    A(
      `ballad-classic`,
      t(`Classic ballad · D DU D DU`),
      `D-DUD-DU`,
      { ...j, levels: [0.78, 0, 0.73, 0.64, 0.76, 0, 0.72, 0.63] },
      [],
    ),
    A(
      `chuck`,
      t(`Muted backbeat · D xU D xU`),
      `D-xUD-xU`,
      { ...j, levels: [0.78, 0, 0.54, 0.66, 0.76, 0, 0.54, 0.65] },
      [],
    ),
    A(
      `ballad-16ths`,
      t(`Soft sixteenths`),
      `DuduDuduDuduDudu`,
      {
        ...j,
        levels: [
          0.77, 0.61, 0.67, 0.62, 0.75, 0.6, 0.66, 0.62, 0.77, 0.61, 0.67, 0.62, 0.75, 0.6, 0.66,
          0.63,
        ],
      },
      [],
      4,
    ),
    A(
      `shuffle`,
      t(`Shuffle · long-short down-up`),
      `D-UD-UD-UD-U`,
      { ...j, levels: [0.78, 0, 0.65, 0.81, 0, 0.67, 0.76, 0, 0.64, 0.8, 0, 0.66] },
      [],
      3,
    ),
  ],
  Vt = [
    A(
      `waltz-du`,
      t(`3/4 waltz · D DU DU`),
      `D-DUDU`,
      { ...j, levels: [0.8, 0, 0.72, 0.64, 0.7, 0.63] },
      [],
      2,
      3,
      `1 & 2 & 3 &`,
    ),
    A(
      `folk-16`,
      t(`Pop staple, sixteenths · D DU U DU`),
      `D-DU-UDUD-DU-UDU`,
      {
        ...j,
        levels: [0.77, 0, 0.82, 0.67, 0, 0.72, 0.8, 0.66, 0.75, 0, 0.8, 0.66, 0, 0.71, 0.79, 0.65],
      },
      [],
      4,
    ),
  ],
  Ht = [
    A(
      `reggae`,
      t(`Reggae skank · muted offbeat chops`),
      `--Ux--Ux--Ux--Ux`,
      { ...j, levels: [0, 0, 0.68, 0.32, 0, 0, 0.72, 0.32, 0, 0, 0.68, 0.32, 0, 0, 0.72, 0.32] },
      [],
      4,
    ),
    A(
      `funk`,
      t(`Funk · 16ths with chucks`),
      `D-xUD-xUD-xUD-xU`,
      {
        ...j,
        levels: [
          0.78, 0, 0.54, 0.64, 0.74, 0, 0.56, 0.65, 0.77, 0, 0.54, 0.64, 0.74, 0, 0.56, 0.66,
        ],
      },
      [],
      4,
    ),
    A(
      `boom-chick`,
      t(`Country boom-chick · bass, strum`),
      `D-DUD-DU`,
      { ...j, boom: !0, levels: [0.8, 0, 0.7, 0.62, 0.78, 0, 0.7, 0.62] },
      [],
    ),
    A(
      `waltz`,
      t(`3/4 country waltz · bass, chick, chick`),
      `D-D-DU`,
      { ...j, boom: !0, levels: [0.8, 0, 0.7, 0, 0.68, 0.62] },
      [],
      2,
      3,
      `1 & 2 & 3 &`,
    ),
  ];
function Ut(e) {
  let t = Zt.find((t) => t.id === e);
  return t && !t.feel.clean ? [...M, t] : M;
}
var Wt = [`B`, `-`, `B2`, `2`, `-`, `3`, `4`, `3`],
  N = (e, t, n, r = 2, i = 4, a = ``) => ({
    id: e,
    name: t,
    stepsPerBeat: r,
    beatsPerBar: i,
    steps: n,
    description: a,
  }),
  Gt = [
    N(
      `travis`,
      t(`Travis`),
      [`B 1`, `3`, `B2`, `2`, `B`, `1`, `B2`, `3`],
      2,
      4,
      t(`Alternating thumb bass with a bass-and-treble pinch on beat 1.`),
    ),
    N(
      `arp-up`,
      t(`Arpeggio up`),
      [`B`, `3`, `2`, `1`, `B2`, `3`, `2`, `1`],
      2,
      4,
      t(`Two rising rolls per bar, with a bass change halfway through.`),
    ),
    N(
      `arp-updown`,
      t(`Arpeggio up-down`),
      [`B`, `B2`, `3`, `2`, `1`, `2`, `3`, `B2`],
      2,
      4,
      t(`One broad rise and fall across the chord.`),
    ),
    N(
      `pima`,
      t(`Classical p-i-m-a`),
      [`B`, `3`, `2`, `1`, `B2`, `3`, `2`, `1`, `B`, `3`, `2`, `1`, `B2`, `3`, `2`, `1`],
      4,
      4,
      t(`Thumb, index, middle, ring: four notes per beat. Try a slower tempo.`),
    ),
    N(
      `ballad-68`,
      t(`6/8 ballad`),
      [`B`, `3`, `2`, `B2 1`, `2`, `3`],
      3,
      2,
      t(`Two groups of three, with a pinch on the second big pulse.`),
    ),
    N(
      `pick-pinch`,
      t(`Simple pinch`),
      [`B`, `-`, `2 1`, `-`, `B2`, `-`, `2 1`, `-`],
      2,
      4,
      t(`Bass, treble pinch, alternate bass, treble pinch. Space for a vocal.`),
    ),
    N(
      `travis-inside-out`,
      t(`Travis · inside-outside`),
      [`B`, `2`, `B2`, `1`, `B`, `2`, `B2`, `1`],
      2,
      4,
      t(`A steady alternating thumb with the second and first strings in between.`),
    ),
    N(
      `arp-down`,
      t(`Descending arpeggio`),
      [`B`, `1`, `2`, `3`, `B2`, `1`, `2`, `3`],
      2,
      4,
      t(`A bass note starts each falling treble roll.`),
    ),
    N(
      `pick-syncopated`,
      t(`Syncopated folk`),
      [`B 1`, `-`, `B2`, `2`, `B`, `1`, `B2`, `2`],
      2,
      4,
      t(`Hold the opening pinch, then answer with offbeat treble notes over steady bass.`),
    ),
    {
      ...N(
        `pick-strum`,
        `Picked strum (Good Riddance)`,
        [...Wt, ...Wt],
        4,
        4,
        t(
          `One string per stroke of the D DU U DU strum, with a pick. Plays like the Good Riddance verse.`,
        ),
      ),
      technique: `pick`,
    },
    N(
      `pick-rolling-68`,
      t(`6/8 rolling arpeggio`),
      [`B`, `3`, `2`, `1`, `2`, `3`],
      3,
      2,
      t(`One bass note supports a smooth rise and fall over six subdivisions.`),
    ),
    N(
      `pick-waltz`,
      t(`3/4 fingerpicked waltz`),
      [`B`, `3`, `2`, `1`, `2`, `3`],
      2,
      3,
      t(`The same flowing shape in three quarter-note beats, for waltz songs.`),
    ),
  ],
  Kt = typeof location < `u` ? new URLSearchParams(location.search).get(`lib`) : null,
  qt =
    `D-D-D-D-D-D-D-DUDUD-D-DUDUD-`.repeat(2) +
    `D-D-D-D-D-D-D-D-D-DUDUD-D-DUDUD-D-D-D-D-` +
    `D-DUDUD-D-DUDUD-`.repeat(5),
  Jt = `D---D-D---------`.repeat(4) + `D---D-dU-ud-Dud-`.repeat(4),
  Yt = [
    A(
      `wonderwall`,
      `Wonderwall strum`,
      `D-D-D-DUDUD-D-DUDUD-D-DU-U-UDUDU`,
      {
        ...j,
        bassAlternate: !1,
        offDowns: `bass`,
        levels: [
          0.8, 0, 0.72, 0, 0.76, 0, 0.72, 0.66, 0.77, 0.64, 0.72, 0, 0.76, 0, 0.72, 0.66, 0.8, 0.64,
          0.72, 0, 0.76, 0, 0.72, 0.7, 0, 0.64, 0, 0.64, 0.76, 0.64, 0.72, 0.66,
        ],
      },
      [],
      4,
    ),
    A(
      `wonderwall-book`,
      `Wonderwall strum 2`,
      `D---D--UD-D-D-D-`,
      {
        ...j,
        bassAlternate: !1,
        levels: [0.8, 0, 0, 0, 0.74, 0, 0, 0.66, 0.78, 0, 0.68, 0, 0.76, 0, 0.68, 0],
      },
      [],
      4,
    ),
    A(
      `hallelujah-strum`,
      `Hallelujah strum`,
      `DDDDDD`,
      { ...j, bassAlternate: !1, levels: [0.8, 0.63, 0.66, 0.76, 0.63, 0.66] },
      [],
      3,
      2,
      `1 2 3 4 5 6`,
    ),
    A(
      `im-yours-strum`,
      `I'm Yours strum`,
      `x-xD-Ux-xD-U`,
      { ...j, levels: [0.62, 0, 0.58, 0.82, 0, 0.66, 0.62, 0, 0.58, 0.82, 0, 0.66] },
      [],
      3,
      4,
    ),
    A(
      `im-yours-book`,
      `I'm Yours strum 2`,
      `D--D-Ux-xD-Ux-xD-Ux-xD-Ux-xD-Ux-xD-Ux-xD-Ux-xD-Ux-xD-Ux-xD-Ux-xD-Ux-xD-Ux-xD-Ux-xD-Ux-xD-Ux-----`,
      {
        ...j,
        levels: [
          0.84, 0, 0, 0.8, 0, 0.66, 0.62, 0, 0.58, 0.8, 0, 0.66, 0.62, 0, 0.58, 0.8, 0, 0.66, 0.62,
          0, 0.58, 0.8, 0, 0.66, 0.62, 0, 0.58, 0.8, 0, 0.66, 0.62, 0, 0.58, 0.8, 0, 0.66, 0.62, 0,
          0.58, 0.8, 0, 0.66, 0.62, 0, 0.58, 0.8, 0, 0.66, 0.62, 0, 0.58, 0.8, 0, 0.66, 0.62, 0,
          0.58, 0.8, 0, 0.66, 0.62, 0, 0.58, 0.8, 0, 0.66, 0.62, 0, 0.58, 0.8, 0, 0.66, 0.62, 0,
          0.58, 0.8, 0, 0.66, 0.62, 0, 0.58, 0.8, 0, 0.66, 0.62, 0, 0.58, 0.8, 0, 0.66, 0.62, 0, 0,
          0, 0, 0,
        ],
      },
      [],
      3,
      4,
    ),
    A(
      `hotel-california-strum`,
      `Hotel California strum`,
      `D--U-U-UD-DUD-DUD--U-U-UD-------`,
      {
        ...j,
        levels: [
          0.8, 0, 0, 0.64, 0, 0.66, 0, 0.64, 0.76, 0, 0.7, 0.64, 0.74, 0, 0.7, 0.64, 0.8, 0, 0,
          0.64, 0, 0.66, 0, 0.64, 0.76, 0, 0, 0, 0, 0, 0, 0,
        ],
      },
      [],
      4,
    ),
    A(
      `knockin-record`,
      `Knockin' on Heaven's Door strum 2`,
      `DUDUDUDUD-DUDUDuD-DUDUDUDUDUDUDuDUDUDUDUDUDUDUDuDUDUD-DUDUDUDUDu`,
      {
        ...j,
        levels: [
          0.8, 0.64, 0.7, 0.64, 0.76, 0.64, 0.7, 0.64, 0.8, 0, 0.7, 0.64, 0.76, 0.64, 0.7, 0.6, 0.8,
          0, 0.7, 0.64, 0.76, 0.64, 0.7, 0.64, 0.8, 0.64, 0.7, 0.64, 0.76, 0.64, 0.7, 0.6, 0.8,
          0.64, 0.7, 0.64, 0.76, 0.64, 0.7, 0.64, 0.8, 0.64, 0.7, 0.64, 0.76, 0.64, 0.7, 0.6, 0.8,
          0.64, 0.7, 0.64, 0.76, 0, 0.7, 0.64, 0.8, 0.64, 0.7, 0.64, 0.76, 0.64, 0.7, 0.6,
        ],
      },
      [],
      4,
    ),
    A(
      `knockin-strum`,
      `Knockin' on Heaven's Door strum`,
      `D---D-DUD---D-DU`,
      { ...j, levels: [0.8, 0, 0, 0, 0.74, 0, 0.7, 0.64, 0.78, 0, 0, 0, 0.74, 0, 0.7, 0.64] },
      [],
      4,
    ),
    A(
      `cant-help-falling-strum`,
      `Can't Help Falling in Love strum`,
      `DDDDDDDDDDDD`,
      {
        ...j,
        bassAlternate: !1,
        levels: [0.78, 0.62, 0.64, 0.82, 0.62, 0.64, 0.76, 0.62, 0.64, 0.82, 0.62, 0.64],
      },
      [],
      3,
      4,
    ),
    A(
      `let-her-go-strum`,
      `Let Her Go strum`,
      `D---DUDUD---DUDU`,
      { ...j, levels: [0.82, 0, 0, 0, 0.72, 0.64, 0.7, 0.64, 0.8, 0, 0, 0, 0.72, 0.64, 0.7, 0.64] },
      [],
      4,
    ),
    A(
      `creep-strum`,
      `Creep strum`,
      `D---D--UD-D---D-`,
      { ...j, levels: [0.8, 0, 0, 0, 0.74, 0, 0, 0.64, 0.78, 0, 0.72, 0, 0, 0, 0.72, 0] },
      [],
      4,
    ),
    A(
      `riptide-strum`,
      `Riptide strum`,
      `D-D--UDUD-D--UDU`,
      {
        ...j,
        levels: [0.8, 0, 0.72, 0, 0, 0.64, 0.74, 0.64, 0.78, 0, 0.72, 0, 0, 0.64, 0.74, 0.64],
      },
      [],
      4,
    ),
    A(
      `wish-you-were-here-strum`,
      `Wish You Were Here strum`,
      `D---D-DU-UD-DUD-`,
      { ...j, levels: [0.82, 0, 0, 0, 0.76, 0, 0.72, 0.64, 0, 0.64, 0.74, 0, 0.74, 0.64, 0.72, 0] },
      [],
      4,
    ),
    A(
      `country-roads-strum`,
      `Take Me Home, Country Roads strum`,
      `D-DU-UD-`,
      { ...j, levels: [0.8, 0, 0.74, 0.64, 0, 0.66, 0.74, 0] },
      [],
    ),
    A(
      `brown-eyed-girl-strum`,
      `Brown Eyed Girl strum`,
      `D-DU-UD-`,
      { ...j, levels: [0.8, 0, 0.74, 0.64, 0, 0.66, 0.74, 0] },
      [],
    ),
    A(
      `whats-up-strum`,
      `What's Up strum`,
      `D-DUD-DUDUDU-UDU`,
      {
        ...j,
        levels: [0.8, 0, 0.7, 0.64, 0.76, 0, 0.7, 0.64, 0.78, 0.64, 0.7, 0.64, 0, 0.64, 0.7, 0.64],
      },
      [],
      4,
    ),
    A(
      `free-fallin-strum`,
      `Free Fallin' strum`,
      `D-DUD-D--UD-D-DUD-D---D--UD-D-DU`,
      {
        ...j,
        levels: [
          0.8, 0, 0.7, 0.64, 0.72, 0, 0.78, 0, 0, 0.64, 0.7, 0, 0.74, 0, 0.7, 0.64, 0.8, 0, 0.78, 0,
          0, 0, 0.78, 0, 0, 0.64, 0.7, 0, 0.74, 0, 0.7, 0.64,
        ],
      },
      [],
      4,
    ),
    A(
      `seen-the-rain-strum`,
      `Have You Ever Seen the Rain strum`,
      `DUDUDUDU`,
      { ...j, levels: [0.74, 0.62, 0.86, 0.64, 0.72, 0.62, 0.86, 0.64] },
      [],
    ),
    A(
      `rising-sun-strum`,
      `House of the Rising Sun strum`,
      `D-DUDUD-DUDU`,
      { ...j, levels: [0.82, 0, 0.72, 0.64, 0.72, 0.64, 0.8, 0, 0.72, 0.64, 0.72, 0.64] },
      [],
      4,
      3,
      `1 & 2 & 3 & 4 & 5 & 6 &`,
    ),
    A(
      `shallow-strum`,
      `Shallow strum`,
      `D-DUDU-U-UDU-UDUD-DU-UDUD-DU-UDU`,
      {
        ...j,
        bassDowns: `second`,
        levels: [
          0.8, 0, 0.72, 0.64, 0.76, 0.64, 0, 0.66, 0, 0.66, 0.74, 0.64, 0, 0.64, 0.72, 0.64, 0.8, 0,
          0.72, 0.64, 0, 0.66, 0.74, 0.64, 0.78, 0, 0.72, 0.64, 0, 0.66, 0.74, 0.64,
        ],
      },
      [],
    ),
    A(
      `thinking-out-loud-strum`,
      `Thinking Out Loud strum`,
      `D-xU--x-`,
      { ...j, levels: [0.82, 0, 0.6, 0.66, 0, 0, 0.6, 0] },
      [],
    ),
    A(
      `photograph-strum`,
      `Photograph strum`,
      `D-d-d-D-d-d-D-d-`,
      { ...j, levels: [0.8, 0, 0.6, 0, 0.6, 0, 0.78, 0, 0.6, 0, 0.6, 0, 0.78, 0, 0.6, 0] },
      [],
      4,
    ),
    A(
      `tears-in-heaven-strum`,
      `Tears in Heaven strum`,
      `D-DUD-DU`,
      { ...j, levels: [0.78, 0, 0.72, 0.64, 0.76, 0, 0.72, 0.64] },
      [],
    ),
    A(
      `dont-look-back-strum`,
      `Don't Look Back in Anger strum`,
      `D-D-D-DUD-D-D-DU`.repeat(3) + `D-D-D-DUDUD-D-D-`,
      {
        ...j,
        levels: [
          0.8, 0, 0.7, 0, 0.76, 0, 0.7, 0.64, 0.78, 0, 0.7, 0, 0.76, 0, 0.7, 0.64, 0.8, 0, 0.7, 0,
          0.76, 0, 0.7, 0.64, 0.78, 0, 0.7, 0, 0.76, 0, 0.7, 0.64, 0.8, 0, 0.7, 0, 0.76, 0, 0.7,
          0.64, 0.78, 0, 0.7, 0, 0.76, 0, 0.7, 0.64, 0.8, 0, 0.7, 0, 0.76, 0, 0.7, 0.64, 0.78, 0.64,
          0.7, 0, 0.76, 0, 0.7, 0,
        ],
      },
      [],
      4,
    ),
    A(
      `wake-me-up-strum`,
      `Wake Me Up When September Ends strum`,
      `DUDUDU--`,
      { ...j, levels: [0.78, 0.64, 0.74, 0.64, 0.76, 0.64, 0, 0] },
      [],
    ),
    A(
      `sweet-home-alabama-strum`,
      `Sweet Home Alabama strum`,
      `x-x-D---x-x-D---x-x-D--UDUD-D---`,
      {
        ...j,
        levels: [
          0.58, 0, 0.56, 0, 0.8, 0, 0, 0, 0.58, 0, 0.56, 0, 0.78, 0, 0, 0, 0.58, 0, 0.56, 0, 0.8, 0,
          0, 0.64, 0.76, 0.64, 0.74, 0, 0.78, 0, 0, 0,
        ],
      },
      [],
      4,
    ),
    A(
      `zombie-strum`,
      `Zombie strum`,
      `D-D-D-DU-UD--UDU`,
      {
        ...j,
        levels: [0.8, 0, 0.72, 0, 0.76, 0, 0.72, 0.64, 0, 0.64, 0.74, 0, 0, 0.64, 0.72, 0.64],
      },
      [],
      4,
    ),
    A(
      `dust-in-the-wind-strum`,
      `Dust in the Wind strum`,
      `D-DU-UDUD-DU-UDU`,
      {
        ...j,
        levels: [
          0.78, 0, 0.74, 0.64, 0, 0.66, 0.74, 0.64, 0.76, 0, 0.72, 0.64, 0, 0.66, 0.72, 0.64,
        ],
      },
      [],
      4,
    ),
    A(
      `fast-car-strum`,
      `Fast Car strum`,
      `D-DU-UD-`,
      { ...j, levels: [0.8, 0, 0.72, 0.7, 0, 0.64, 0.72, 0] },
      [],
    ),
    A(
      `stand-by-me-strum`,
      `Stand By Me strum`,
      `D--U-UDU`,
      { ...j, levels: [0.8, 0, 0, 0.72, 0, 0.66, 0.76, 0.64] },
      [],
    ),
    A(
      `here-comes-the-sun-strum`,
      `Here Comes the Sun strum`,
      `D-DUDUDU`,
      { ...j, levels: [0.78, 0, 0.72, 0.64, 0.74, 0.64, 0.72, 0.64] },
      [],
    ),
    Kt === `quarters`
      ? A(
          `let-it-be-strum`,
          `Let It Be strum`,
          `D-D-D-D-`,
          { ...j, levels: [0.8, 0, 0.7, 0, 0.76, 0, 0.7, 0] },
          [],
        )
      : Kt === `8ths`
        ? A(
            `let-it-be-strum`,
            `Let It Be strum`,
            `DUDUDUDU`,
            { ...j, levels: [0.78, 0.6, 0.72, 0.6, 0.76, 0.6, 0.72, 0.6] },
            [],
          )
        : Kt === `16ths`
          ? A(
              `let-it-be-strum`,
              `Let It Be strum`,
              `D-DU-UDUD-DU-UDU`,
              {
                ...j,
                levels: [
                  0.77, 0, 0.82, 0.67, 0, 0.72, 0.8, 0.66, 0.75, 0, 0.8, 0.66, 0, 0.71, 0.79, 0.65,
                ],
              },
              [],
              4,
            )
          : A(
              `let-it-be-strum`,
              `Let It Be strum`,
              `D-DUD-DU`,
              { ...j, levels: [0.8, 0, 0.72, 0.64, 0.78, 0, 0.72, 0.64] },
              [],
            ),
    A(
      `stairway-strum`,
      `Stairway to Heaven strum`,
      `D-DUD-D---D---D---D-----D-DUD-du`,
      {
        ...j,
        levels: [
          0.8, 0, 0.72, 0.64, 0.76, 0, 0.72, 0, 0, 0, 0.74, 0, 0, 0, 0.78, 0, 0, 0, 0.74, 0, 0, 0,
          0, 0, 0.76, 0, 0.72, 0.64, 0.74, 0, 0.62, 0.58,
        ],
      },
      [],
      4,
    ),
    A(
      `hey-there-delilah-strum`,
      `Hey There Delilah strum`,
      `DUDUDUDU`,
      { ...j, levels: [0.78, 0.64, 0.74, 0.64, 0.76, 0.64, 0.74, 0.64] },
      [],
    ),
    A(
      `nothing-else-matters-strum`,
      `Nothing Else Matters strum`,
      `D-DUDUD-DUDU`,
      { ...j, levels: [0.8, 0, 0.72, 0.64, 0.72, 0.64, 0.78, 0, 0.72, 0.64, 0.72, 0.64] },
      [],
      4,
      3,
      `1 & 2 & 3 & 4 & 5 & 6 &`,
    ),
    A(
      `yellow-strum`,
      `Yellow strum`,
      `D-D-D-D-D-D-D-DU`,
      { ...j, levels: [0.74, 0, 0.7, 0, 0.82, 0, 0.7, 0, 0.74, 0, 0.7, 0, 0.82, 0, 0.7, 0.64] },
      [],
      4,
    ),
    A(
      `love-yourself-strum`,
      `Love Yourself strum`,
      `D--Ux---D--Ux---D--Ux-----------`,
      {
        ...j,
        levels: [
          0.8, 0, 0, 0.66, 0.6, 0, 0, 0, 0.78, 0, 0, 0.66, 0.6, 0, 0, 0, 0.8, 0, 0, 0.66, 0.6, 0, 0,
          0, 0, 0, 0, 0, 0, 0, 0, 0,
        ],
      },
      [],
      4,
    ),
    A(
      `horse-with-no-name-strum`,
      `A Horse with No Name strum`,
      `D-DUDUDUDUxUxUDU`,
      {
        ...j,
        levels: [
          0.8, 0, 0.74, 0.64, 0.76, 0.64, 0.72, 0.64, 0.78, 0.64, 0.56, 0.66, 0.56, 0.66, 0.76,
          0.64,
        ],
      },
      [],
    ),
    A(
      `canon-in-d-strum`,
      `Canon in D strum`,
      `D-DUD-DU`,
      { ...j, levels: [0.78, 0, 0.7, 0.62, 0.76, 0, 0.7, 0.62] },
      [],
    ),
    A(
      `greensleeves-strum`,
      `Greensleeves strum`,
      `DduDdu`,
      { ...j, bassAlternate: !1, levels: [0.78, 0.6, 0.58, 0.74, 0.6, 0.58] },
      [],
      3,
      2,
      `1 2 3 4 5 6`,
    ),
    A(
      `ode-to-joy-strum`,
      `Ode to Joy strum`,
      `D-d-D-d-`,
      { ...j, levels: [0.78, 0, 0.62, 0, 0.74, 0, 0.62, 0] },
      [],
    ),
    A(
      `minuet-in-g-strum`,
      `Minuet in G strum`,
      `D-d-d-`,
      { ...j, levels: [0.78, 0, 0.62, 0, 0.62, 0] },
      [],
      2,
      3,
      `1 & 2 & 3 &`,
    ),
    A(
      `jingle-bells-strum`,
      `Jingle Bells strum`,
      `D-DUD-DU`,
      { ...j, boom: !0, levels: [0.8, 0, 0.7, 0.62, 0.78, 0, 0.7, 0.62] },
      [],
    ),
    A(
      `silent-night-strum`,
      `Silent Night strum`,
      `D-DUDU`,
      { ...j, levels: [0.8, 0, 0.72, 0.64, 0.7, 0.63] },
      [],
      2,
      3,
      `1 & 2 & 3 &`,
    ),
    A(
      `come-as-you-are-strum`,
      `Come As You Are strum`,
      `D-DUDUDUDUDU-UDU`,
      {
        ...j,
        levels: [
          0.78, 0, 0.72, 0.64, 0.74, 0.64, 0.72, 0.64, 0.78, 0.64, 0.72, 0.64, 0, 0.64, 0.72, 0.64,
        ],
      },
      [],
    ),
    A(
      `blackbird-strum`,
      `Blackbird strum`,
      qt,
      { ...j, levels: [...qt].map((e) => (e === `-` ? 0 : e === `U` ? 0.64 : 0.78)) },
      [],
      4,
      2,
      `1 e & a 2 e & a`,
    ),
    A(`lies-strum`, `Lies strum`, Jt, { ...j, bassAlternate: !1 }, [], 4),
    ...O.flatMap((e) => e.strums),
  ],
  Xt = [
    [`hallelujah-strum`, `six-eight-downs`, t(`6/8 all downs · D D D D D D`)],
    [`greensleeves-strum`, `six-eight-lilt`, t(`6/8 lilt · D d u D d u`)],
    [`rising-sun-strum`, `six-eight-sixteenths`, t(`6/8 in sixteenths · D DUDU D DUDU`)],
    [`cant-help-falling-strum`, `twelve-eight-downs`, t(`12/8 triplet downs`)],
    [`im-yours-strum`, `island-shuffle`, t(`Island shuffle · chuck, D U, swung`)],
    [`minuet-in-g-strum`, `waltz-downs`, t(`3/4 downs · D d d`)],
    [`ode-to-joy-strum`, `strong-weak`, t(`Strong-weak downs · D d D d`)],
    [`country-roads-strum`, `folk-short`, t(`Short folk · D DU U D`)],
    [`stand-by-me-strum`, `offbeat-push`, t(`Offbeat push · D U U DU`)],
    [`wake-me-up-strum`, `six-and-rest`, t(`Six and a rest · D U D U D U`)],
    [`thinking-out-loud-strum`, `soul-backbeat`, t(`Soul backbeat · D xU x`)],
    [`let-her-go-strum`, `folk-sixteenths`, t(`Folk sixteenths · D DUDU D DUDU`)],
    [`knockin-strum`, `ballad-push`, t(`Ballad push · D D DU, twice a bar`)],
    [`riptide-strum`, `island-strum`, t(`Island strum · D D UDU, twice a bar`)],
    [`photograph-strum`, `three-three-two`, t(`3-3-2 accents · D d d D d d D d`)],
    [`yellow-strum`, `downs-pickup`, t(`Driving downs · with an up into the bar`)],
    [`creep-strum`, `slow-rock`, t(`Slow rock · D D-U D D D`)],
    [`wonderwall-book`, `indie-downs`, t(`Indie downs · D D-U D D D D`)],
    [`wish-you-were-here-strum`, `folk-lilt`, t(`Folk lilt · D D DU U D DU D`)],
    [`zombie-strum`, `alt-rock`, t(`Alt rock · D D D DU U D UDU`)],
    [`horse-with-no-name-strum`, `desert-strum`, t(`Two-bar strum · chucks in bar 2`)],
    [`wonderwall`, `indie-two-bar`, t(`Indie two-bar · sixteenths with pushes`)],
    [`hotel-california-strum`, `offbeat-two-bar`, t(`Offbeat ballad · two bars`)],
    [`sweet-home-alabama-strum`, `southern-rock`, t(`Southern rock · chucks and downs, two bars`)],
    [`stairway-strum`, `rock-interlude`, t(`Rock interlude · two bars, pushed`)],
    [`love-yourself-strum`, `pop-slap`, t(`Pop slap · D, U and a slap`)],
    [`come-as-you-are-strum`, `eighths-with-holds`, t(`Eighths with holds · two bars`)],
    [
      `whats-up-strum`,
      `rolling-sixteenths`,
      t(`Rolling sixteenths · D DU D DU D U D U, then U D U`),
    ],
    [`free-fallin-strum`, `held-changes`, t(`Held changes · two bars of sixteenths`)],
  ].map(([e, t, n]) => {
    let r = Yt.find((t) => t.id === e);
    if (!r) throw Error(`no song strum ${e}`);
    return { ...r, id: t, name: n, soundsLike: [] };
  }),
  Zt = [...M, ...Vt, ...Ht, ...Bt.filter((e) => ![...M, ...Vt, ...Ht].some((t) => t.id === e.id))],
  Qt = {
    Em7: { root: `E`, quality: `m7`, frets: [0, 2, 2, 0, 3, 3] },
    G: { root: `G`, quality: `maj`, frets: [3, 2, 0, 0, 3, 3] },
    Dsus4: {
      root: `D`,
      quality: `sus4`,
      frets: [null, null, 0, 2, 3, 3],
      fingers: [null, null, 0, 1, 3, 4],
    },
    A7sus4: {
      root: `A`,
      quality: `sus4`,
      frets: [null, 0, 2, 0, 3, 3],
      fingers: [null, 0, 1, 0, 3, 4],
    },
  },
  $t = [`-`, `-`, `-`, `-`, `-`, `-`, `-`, `-`],
  en = {
    Em7: [`D 6 5 4 3 2 1`, `-`, `D 6 5 4 3`, `-`, `D 6 5 4 3 2 1`, `-`, `6 5`, `U 3 2 1`, ...$t],
    G: [...$t, `D 6 5`, `U 4 3 2 1`, `D 6 5`, `-`, `D 6 5 4 3 2 1`, `-`, `6 5`, `U 3 2 1`],
    Dsus4: [`D 4 3`, `U 3 2 1:2`, `D 4 3`, `-`, `D 4 3 2 1`, `-`, `D 4 3`, `-`, ...$t],
    A7sus4: [
      `-`,
      `-`,
      `-`,
      `-`,
      `-`,
      `-`,
      `-`,
      `U 5 4 3 2 1`,
      `-`,
      `U 5 4 3 2 1`,
      `-`,
      `U 5 4 3:0`,
      `D 5 4 3 2 1`,
      `U 5 4 3`,
      `D 5 4 3:0`,
      `U 5 4 3:0`,
    ],
  },
  P = (e) => {
    let t = e.split(` `);
    return [...t, ...t];
  },
  tn = [`3`, `4`, `4`],
  nn = [`B 3`, `4`, `4`, ...tn, ...tn, ...tn],
  rn = [`2:1 3:1`, `3:1`, `3:1`],
  F = [`3:1`, `3:1`, `3:1`, ...rn, ...rn, ...rn],
  an = [`3:3`, `3:3`, `3:3`, `2:1`, `2:1`, `2:1`, `2:2`, `2:1`, `2:1`, `2:4`, `2:1`, `3:3`],
  on = (e) => [`B ${e[0]}`, ...e.slice(1)],
  sn = (e) => e.map((e) => e.replace(/(\d):(\d+)/g, (e, t, n) => `${t}:${Number(n) - 1}`)),
  cn =
    `D 5:2 4:2 3:0 2:0.-.4:2.3:0.4:2.2:0.4:2.3:0.1:0.-.-.-.4:2 3:0.-.3:2 2:0.-.4:1.-.3:2.2:0.5:2.1:2.3:2.2:0.D 4:1 3:2 2:0.-.-.-.-.-.-.-.4:0.-.3:2.2:3.2:3.1:0.-.2:3.4:0.-.3:2.2:3.5:0.-.3:2.2:0.5:4.-.4:2.3:0.4:2.2:0.3:0.3:0.1:0.-.-.-.-.-.-.-.5:3.-.4:2.3:0.4:2.2:1.4:2.3:0.1:0.-.5:3.5:3.4:0.4:2.3:0.-.4:0.-.3:0.2:0.4:0.1:3.4:0.2:0.5:2.-.3:0.2:0.6:3.-.4:0.2:0.5:0.-.4:2.3:0.4:2.2:1.4:2.2:1.1:0.-.4:2.3:0.6:0.-.4:2.2:0.5:2.-.4:1.3:2.3:2.2:0.4:1.3:2.1:2.-.-.-.-.-.-.-`.split(
      `.`,
    ),
  ln =
    `5:3 3:0 2:1.-.-.4:2.-.-.5:3.-.3:0.4:2.-.2:1.5:3.-.3:0.4:2.-.2:1.-.-.2:1 3:0.2:3.-.-.6:3 3:0 2:0.-.-.4:0.-.-.6:3.-.3:0.4:0.-.2:0.6:3.-.3:0.4:0.-.2:0.-.-.1:3 2:3.1:5 2:5.-.-.5:0 2:1 1:0.-.-.4:2.-.-.5:0.-.3:2.4:2.-.2:1.5:0.-.3:2.4:2.-.2:1.5:0.-.1:0.-.-.2:1.4:3 1:1.-.-.3:2.-.-.4:3.-.2:1.3:2.-.1:1.4:3.-.2:1.3:2.-.1:1.4:3.-.1:0.3:2.-.1:0`.split(
      `.`,
    ),
  un = ln.map((e, t) => (t % 12 == 3 || t % 12 == 9 ? (e === `-` ? `x` : `x ${e}`) : e)),
  dn = {
    G: [`6:3`, `4:0`, `3:0`, `2:3 1:3`, `3:0`, `6:2`],
    Em7: [`6:0`, `4:2`, `3:0`, `2:3 1:3`, `3:0`, `6:2`],
  },
  fn =
    `5:3.4:2.3:0.2:1.3:0.4:2.6:0.4:2.3:0.2:0.3:0.4:2.5:0.4:2.3:2.2:1.3:2.4:2.6:3.4:2.3:2.2:1.3:2.4:2.4:3.3:2.2:1.1:1.2:1.3:2.4:2.3:0.2:1.1:0.2:1.3:0.4:0.3:0.2:0.1:1.2:0.3:0.6:3.3:0.2:0.1:1.2:0.3:0.4:3.3:2.2:1.1:1.2:1.3:2.6:3.4:0.3:0.2:0.3:0.4:0.5:0.4:2.3:2.2:1.3:2.4:2.4:3.3:2.2:3.4:0.3:2.2:3.6:3.4:2.3:0.2:1.3:0.4:2.6:3.4:0.3:0.2:0.3:0.4:0.5:3.4:2.3:0.2:1.3:0.4:2.6:3.4:2.3:0.2:1.3:0.4:2`.split(
      `.`,
    ),
  pn =
    `6:1 3:0.3:2.4:3 2:1.-.6:1.3:2.4:3.2:1 1:0.6:1.3:2.4:3.2:1.6:3 2:3.1:0.4:0 2:3.2:1.5:0 3:0.3:2.4:2 2:1.-.5:0.3:2.4:2 2:1 1:0.-.6:3 2:3.-.4:0.3:0.6:3 2:3.1:0.4:0 2:3.2:1.6:1 3:0.3:2.4:3 2:1.-.6:1.3:2.4:3.2:1.6:1 1:3.1:0.4:3.3:0.6:3 2:1.2:3.4:0.1:0.5:0.-.4:2 2:1.-.5:0.3:2.4:2.2:1.5:0.-.4:2 2:1.-.6:3 2:3.1:0.4:0 2:3.2:1`.split(
      `.`,
    ),
  mn =
    `6:3.5:5.4:5.5:5.4:5.3:4.-.4:5.2:3.3:4.4:5.3:4.-.4:5.2:3.3:4.6:7.5:9.3:8.5:9.4:9.3:8.-.5:9.3:9.6:7.5:9.4:9 3:8.-.5:9.3:8.5:9 4:9.6:8.5:10.3:9.5:10.4:10.3:9.-.5:10.3:10.6:8.5:10.3:9.-.5:10.3:9.4:10.6:8.3:8.4:10.5:10.3:8.4:10.5:10.4:10.5:10.3:8.4:10.5:10.3:8.4:10.5:10.-`.split(
      `.`,
    ),
  hn =
    `4:2.-.3:0.3:0.D 3:0 2:3 1:3.-.D 3:0 2:3 1:3.U 3:0 2:3 1:3.D 4:2 3:0.-.D 3:0 2:3.U 2:3 1:3.3:0.-.4:2.-.4:0.-.D 3:0 2:3.U 3:0 2:3 1:3.D 6:3 5:2 4:0 3:0.-.D 6:3 5:2 4:0 3:0 2:3 1:3.-.-.U 3:0 2:3 1:3.6:3.-.5:0.5:2.4:0.-.4:2.-.D 3:0 2:3.U 3:0 2:3.D 3:0 2:3 1:3.-.D 3:0 2:3 1:3.U 3:0 2:3 1:3.-.U 3:0 2:3 1:3.D 4:2 3:0.-.3:0.-.4:2.-.4:0.-.D 3:0 2:3.U 3:0 2:3 1:3.D 6:3 5:2 4:0 3:0.-.D 3:0 2:3 1:3.-.-.U 3:0 2:3 1:3.6:3 5:2.-.5:0.5:2.4:0.-`.split(
      `.`,
    ),
  gn =
    `5:0.2:2.3:2.1:0.6:0.2:2.3:2.1:0.5:0.2:2.3:2.1:0.6:0.2:2.2:3.3:0.6:2.2:2.3:2.1:2.5:4.2:2.3:2.1:2.6:2.2:2.3:2.1:2.5:4.2:2.3:2.1:2.6:0.3:1.4:2.1:0.5:2.3:1.4:2.1:0.6:0.3:1.4:2.1:0.5:2.3:1.4:2.1:0.4:0.2:3.3:2.1:2.5:4.-.5:2.-.5:0.3:2.4:2.1:0.6:0.2:0.2:2 4:2.1:0`.split(
      `.`,
    ),
  _n = {
    Am: [`5:0`, `-`, `4:2`, `3:2`, `2:1`, `-`, `1:0`, `-`, `2:1`, `-`, `3:0`, `-`],
    C: [`5:3`, `-`, `4:2`, `3:0`, `2:1`, `-`, `1:0`, `-`, `2:1`, `-`, `3:0`, `-`],
    D: [`4:0`, `-`, `3:2`, `2:3`, `1:2`, `-`, `1:2`, `-`, `2:3`, `-`, `3:0`, `-`],
    F: [`4:3`, `-`, `3:2`, `2:1`, `1:1`, `-`, `1:1`, `-`, `2:1`, `-`, `3:0`, `-`],
    E: [`6:0`, `-`, `5:2`, `4:2`, `3:1`, `-`, `1:0`, `-`, `2:0`, `-`, `3:1`, `-`],
  },
  vn =
    `6:0.4:2.2:3.4:2 3:0.6:2.6:2 3:2 2:3.-.6:3 3:0 2:3.-.-.-.-.-.-.-.-.5:3.3:0.2:1.2:3.3:0.5:3.1:0.2:3.6:3.3:0 2:3 1:3.-.4:0 3:2 2:3.-.1:0.2:3.4:0 3:2`.split(
      `.`,
    ),
  yn =
    `5:0 4:7.3:5.2:5.1:5.1:7 4:6.2:5.3:5.1:7.1:8 4:5.2:5.3:5.1:8.1:2 4:4.2:3.3:2.1:2.1:0 4:3.2:1.3:2.2:1.-.1:0.2:1.3:2.5:2 3:0 2:0.5:0 3:2 2:1.5:0 3:2 2:1.-.-.5:0.5:8.5:7`.split(
      `.`,
    ),
  bn = (e, t) => [e, t, e, t, e, t, e, t],
  xn = [
    ...bn(`4:0`, `3:2 2:3`),
    ...bn(`4:4`, `3:2 2:2`),
    ...bn(`4:0`, `3:2 2:3`),
    `4:4`,
    `3:2 2:2`,
    `4:4`,
    `3:2 2:2`,
    `4:4`,
    `3:2 2:2`,
    `4:4`,
    `-`,
    `5:2`,
    `3:4 2:3`,
    `5:2`,
    `3:4 2:3`,
    `5:2`,
    `3:4 2:3`,
    `5:0`,
    `-`,
    `6:3`,
    `3:4 2:3`,
    `6:3`,
    `3:4 2:3`,
    `5:0`,
    `3:2 2:2`,
    `5:0`,
    `3:2 2:2`,
    ...bn(`5:2`, `3:4 2:3`),
    `5:0`,
    `3:2 2:2`,
    `5:0`,
    `3:2 2:2`,
    `5:0`,
    `3:2 2:5`,
    `5:0`,
    `3:2 2:5`,
  ],
  I = [`6:0`, `-`, `3:0`, `-`, `2:0`, `-`, `1:0`, `-`, `2:0`, `-`, `3:0`, `-`],
  Sn = [`6:0`, `-`, `-`, `5:7`, `4:9`, `3:9`, `2:8 1:7`, `-`, `-`, `-`, `-`, `-`],
  Cn = [`5:5`, `-`, `4:7`, `-`, `3:7 2:7`, `-`, `5:3`, `-`, `4:5`, `-`, `3:5 2:5`, `-`],
  wn = [
    ...I,
    ...I,
    ...I,
    `6:0`,
    `-`,
    `3:0`,
    `-`,
    `2:0`,
    `-`,
    `1:0`,
    `-`,
    `2:0`,
    `-`,
    `1:7`,
    `-`,
    `6:0 1:7`,
    `-`,
    `2:0`,
    `-`,
    `3:0`,
    `-`,
    `1:7`,
    `1:0`,
    `2:0`,
    `-`,
    `3:0`,
    `-`,
    `6:0`,
    `-`,
    `3:0`,
    `-`,
    `2:0 1:7`,
    `-`,
    `2:0 1:8`,
    `-`,
    `1:7`,
    `1:8`,
    `1:5`,
    `-`,
    `2:0 1:7`,
    `-`,
    `1:5`,
    `-`,
    `1:0`,
    `-`,
    `5:0 2:5`,
    `-`,
    `3:5`,
    `-`,
    `2:5`,
    `-`,
    `1:2`,
    `1:0`,
    `2:5`,
    `-`,
    `3:5`,
    `-`,
    `5:0`,
    `-`,
    `3:5`,
    `-`,
    `2:5`,
    `-`,
    `1:0`,
    `-`,
    `5:0 3:5 2:5 1:0`,
    `-`,
    `5:2 3:5 2:5 1:0`,
    `-`,
    `5:3 3:5 2:5 1:0`,
    `-`,
    `5:3`,
    `3:5`,
    `2:5`,
    `3:5`,
    `1:3`,
    `1:0`,
    `2:5`,
    `3:5`,
    `5:3 3:5 2:5 1:0`,
    `-`,
    `5:5 3:7 2:7 1:0`,
    `-`,
    `5:5`,
    `3:7`,
    `2:7`,
    `3:7`,
    `1:0`,
    `1:5`,
    `2:7 1:0`,
    `2:0`,
    `2:0`,
    `2:5`,
    `6:0`,
    `-`,
    `3:12`,
    `-`,
    `2:12`,
    `-`,
    `1:12`,
    `-`,
    `2:0`,
    `-`,
    `3:0`,
    `-`,
    ...I,
    `6:0`,
    `-`,
    `3:0`,
    `-`,
    `-`,
    `-`,
    `1:0`,
    `-`,
    `2:0`,
    `-`,
    `3:0`,
    `-`,
    ...I,
    ...Sn,
    ...Cn,
    ...Sn,
    ...Cn,
    ...Sn,
    ...Cn,
    `6:3`,
    `-`,
    `4:5`,
    `-`,
    `3:4 2:3`,
    `-`,
    `5:2`,
    `-`,
    `4:4`,
    `-`,
    `3:2 2:4`,
    `-`,
    ...I,
    ...I,
    `-`,
    `-`,
    `-`,
    `-`,
    `-`,
    `-`,
  ],
  Tn = [
    ...Array(13).fill(`Em`),
    `Am`,
    `Am`,
    `Am`,
    `Am`,
    `C`,
    `C`,
    `Dadd9`,
    `Dadd9`,
    ...Array(10).fill(`Em`),
    `D`,
    `C`,
    `Em`,
    `Em`,
    `D`,
    `C`,
    `Em`,
    `Em`,
    `D`,
    `C`,
    `G`,
    `B7`,
    ...[, , , , ,].fill(`Em`),
  ],
  En = (e) =>
    Array.from({ length: e.length / 2 }, (t, n) =>
      e[2 * n] === e[2 * n + 1] ? e[2 * n] : `${e[2 * n]} ${e[2 * n + 1]}@6`,
    ),
  Dn = (e, t, n) => [e, `-`, t, n, e, `-`, n, `-`],
  On = [
    `4:0 3:2 2:3`,
    `-`,
    `x`,
    `6:2 4:0 3:2 2:3`,
    `-`,
    `-`,
    `x`,
    `-`,
    `6:3 4:0 3:0`,
    `-`,
    `x`,
    `5:0 4:2 3:2`,
    `-`,
    `5:0`,
    `4:2 3:4`,
    `4:2`,
  ],
  kn = (e) => [e, `1:0`, `2:4`, `1:0`, `-`, `2:0`, `3:2`, `3:1`],
  An =
    `5:0.-.3:2.-.2:2.2:3.2:2 3:2.-.6:4 3:4 2:5.-.6:4.-.3:4 2:5.-.6:2 3:2 2:2.-.-.-.6:2.-.3:2 2:2.-.6:2.-.6:0 3:2 2:2.-.6:0.-.3:2 2:2.-.6:0.-.6:2 3:2 2:3.-.6:2.-.3:2 2:3.-.6:2.-.6:0 3:2 2:3.-.6:0.-.6:0 3:1 2:3.-.-.-.5:0 3:2 2:2.-.5:0.-.3:2 2:2.-.5:0.-.5:0 3:2 2:2.-.5:0.-.5:0 3:2 2:2.-.6:0.6:2`.split(
      `.`,
    ),
  jn =
    `5:3.-.3:0.2:1 1:0.6:3.-.2:0 1:3.-.5:0.-.3:2.2:1 1:0.6:0.-.2:0 1:0.-.6:1.-.3:2.2:1 1:1.6:3.-.2:0 1:3.-.5:3.-.3:0.2:1 1:0.5:0.-.2:0 1:3.-`.split(
      `.`,
    ),
  Mn =
    `4:5.3:0.2:3.4:5.3:0.2:3.-.-.4:4.3:0.2:3.4:4.3:0.2:3.-.-.4:2.3:0.2:3.4:2.3:0.2:3.-.-.4:0.3:0.2:3.4:0.3:0.2:3.-.-.5:3.4:5.3:5 2:5.4:5 3:5.5:3.3:5 2:5.-.4:5 3:5.5:3.4:5.3:5 2:4.4:5 3:5.5:3.3:5 2:4.-.4:0 3:0.6:3.4:0.3:0 2:3.4:0 3:0.6:3.3:0 2:3.-.4:0 3:0.6:3.4:0.3:0 2:3.4:0 3:0.6:3.3:0 2:3.-.4:0 3:0`.split(
      `.`,
    ),
  L = (e) => Array.from({ length: 16 }, (t, n) => e[n] ?? `-`),
  Nn = [
    ...L({ 8: `4:7 3:7 2:6`, 10: `4:5 3:5 2:5`, 12: `.`, 14: `4:3 3:3 2:3` }),
    ...L({ 12: `4:7 3:5 2:6`, 14: `.` }),
    ...L({ 0: `4:7 3:5 2:6`, 2: `4:5p 2:5p`, 4: `.`, 6: `4:5 3:5 2:5`, 14: `3:5/10~ 2:5/10~` }),
    ...L({ 3: `.`, 6: `3:9 2:8`, 8: `.`, 10: `3:9 2:8v` }),
    ...L({ 0: `.`, 8: `4:7 3:7 2:6`, 10: `4:5 3:5 2:5`, 12: `.`, 14: `4:3 3:3 2:3` }),
    ...L({ 12: `4:7 3:5 2:6`, 14: `.` }),
    ...L({ 0: `4:7 3:5 2:6`, 2: `4:5p 2:5p`, 4: `.`, 6: `4:5 3:5 2:5`, 12: `x4:5~ x3:5~ x2:5~` }),
    ...L({ 0: `5:5/7`, 2: `4:5`, 4: `4:7h`, 6: `3:5v`, 12: `x3:5~`, 14: `x3:5>` }),
  ],
  Pn = [
    ...L({ 0: `2:8>`, 1: `2:b10v`, 8: `2:8`, 12: `2:6`, 14: `2:8` }),
    ...L({ 0: `2:6`, 2: `3:7v`, 5: `.`, 6: `3:7v`, 12: `.`, 14: `2:8B10>` }),
    ...L({
      2: `2:8`,
      4: `2:8`,
      6: `2:5~`,
      7: `2:8h`,
      8: `2:5p`,
      10: `2:3>`,
      11: `2:5h`,
      12: `2:3p`,
      14: `3:5`,
      15: `3:7h`,
    }),
    ...L({ 0: `3:5p`, 2: `4:5`, 3: `4:7h`, 4: `4:5p`, 6: `5:5`, 7: `5:7h`, 8: `5:5p`, 10: `.` }),
    ...L({ 7: `2:8~`, 8: `2:10`, 9: `2:8p`, 10: `3:10`, 11: `2:8`, 12: `3:10`, 14: `3:7v` }),
    ...L({ 2: `.`, 6: `3:7`, 11: `.`, 14: `3:7/9` }),
    ...L({
      0: `2:8`,
      1: `2:10h`,
      2: `2:8p`,
      3: `3:9`,
      4: `1:8 2:8`,
      5: `2:10h`,
      6: `2:8p`,
      7: `3:9`,
      8: `1:8 2:8`,
      9: `2:10h`,
      10: `2:8p`,
      11: `3:9`,
      12: `1:8 2:8`,
      13: `2:10h`,
      14: `2:8p`,
      15: `3:9`,
    }),
    ...L({
      0: `1:8 2:8`,
      1: `2:10h`,
      2: `2:8p`,
      3: `3:9`,
      4: `1:8 2:8`,
      5: `2:10h`,
      6: `2:8p`,
      8: `.`,
    }),
    ...L({
      0: `3:12B14>`,
      2: `2:10`,
      3: `1:10`,
      4: `2:13`,
      5: `2:10p`,
      6: `3:12`,
      7: `2:10>`,
      8: `3:12>`,
      9: `3:10p`,
      10: `4:12`,
      12: `4:10~`,
      13: `4:12h`,
      14: `3:10>`,
      15: `2:10>`,
    }),
    ...L({ 0: `3:12>`, 1: `3:V`, 4: `.`, 15: `2:10v~` }),
    ...L({ 5: `.`, 7: `3:12~`, 8: `2:11v>`, 12: `.`, 13: `2:11~`, 14: `.` }),
    ...L({ 0: `2:11B13`, 5: `1:12`, 6: `2:11pb13`, 8: `2:b11`, 10: `1:10>`, 12: `1:10~` }),
  ],
  Fn =
    `4:0pm.-.4:0.-.2:3.3:2.-.4:0.5:3pm.x5:0.5:3.-.2:3.3:0.-.4:0.6:3pm.x6:0.6:3.-.3:0.-.-.3:0.5:0.5:2.4:0.4:2.4:0.5:2.3:2.3:0`.split(
      `.`,
    ),
  R = (e, t = `-`) => Array.from({ length: 24 }, (n, r) => e[r] ?? t),
  In = [
    ...R({ 0: `5:7`, 9: `5:7`, 12: `5:10`, 14: `.`, 16: `5:7`, 18: `.`, 20: `5:5`, 22: `.` }),
    ...R({ 0: `5:3`, 12: `5:2` }),
  ],
  Ln = i(`snatake`) === `old`,
  Rn = (a(`guitar2drive`, 0, 10) ?? 10) / 10,
  zn = (a(`guitar2level`, 0, 10) ?? 3) / 10,
  Bn = i(`guitarpan`) === `off` ? 0 : (a(`guitarpan`, 0, 1) ?? 1),
  Vn = `D 5:7 4:9 3:9 x2:9`,
  Hn = `D 5:7 4:9 3:9`,
  Un = `D 5:9/10> 4:11/12> 3:11/12> 2:11/12>`,
  Wn = `U 5:7> 4:9> 3:9>`,
  Gn = `D 5:5> 4:7> 3:7>`,
  Kn = `D 5:3 4:5 3:5 2:5`,
  qn = R({ 0: Vn, 9: Hn, 12: Un, 14: `.`, 16: Wn, 18: `.`, 20: Gn, 22: `.` }),
  Jn = [
    ...qn,
    ...R({ 0: `D 5:3 4:5 3:5 x2:5`, 12: `D 5:2 4:4 3:4 x2:4`, 18: `x`, 21: `x` }),
    ...qn,
    ...R({
      0: Kn,
      4: `U 5:3/5 4:5/7 3:5/7 2:5/7`,
      8: `D 5:5/3 4:7/5 3:7/5 2:7/5`,
      12: `D 5:3/2 4:5/4 3:5/4 2:5/4`,
      18: `D 4:2pm 3:2pm 2:2pm`,
    }),
  ],
  Yn = R({
    0: `D 6:3pm 5:5pm`,
    3: `D 6:3pm 5:5pm`,
    6: `D 6:3pm 5:5pm`,
    9: `D 6:3pm 5:5pm`,
    12: `D 6:3pm 5:5pm`,
    15: `D 6:3pm 5:5pm`,
    18: `D 6:3pm 5:5pm`,
    21: `D 6:3pm 5:5pm`,
  }),
  Xn = [
    ...Yn,
    ...R({
      0: `D 6:5 5:7 4:7`,
      3: `D 6:5 5:7 4:7`,
      6: `D 6:5 5:7 4:7`,
      9: `D 6:5 5:7 4:7`,
      12: `D 6:5 5:7 4:7 3:6`,
      15: `D 6:5 5:7 4:7 3:6`,
      18: `D 6:5 5:7 4:7 3:6`,
    }),
  ],
  Zn = [...In, ...In, ...Jn],
  Qn = [...Xn, ...Jn, ...Jn],
  $n = R({
    0: `D 5:7 4:9`,
    9: `D 5:7 4:9`,
    12: `D 5:8/10> 4:10/12>`,
    14: `.`,
    16: `U 5:7> 4:9>`,
    18: `.`,
    20: `D 5:5> 4:7>`,
    22: `.`,
  }),
  er = [
    ...$n,
    ...R({ 0: `D 5:3 4:5`, 12: `D 5:2 4:4` }),
    ...$n,
    ...R({ 0: `D 5:3 4:5`, 4: `U 5:3/5 4:5/7`, 8: `D 5:5/3 4:7/5`, 12: `D 5:3/2 4:5/4`, 18: `.` }),
  ],
  tr = [
    ...Yn,
    ...R({
      0: `D 6:5 5:7`,
      3: `D 6:5 5:7`,
      6: `D 6:5 5:7`,
      9: `D 6:5 5:7`,
      12: `D 6:5 5:7`,
      15: `D 6:5 5:7`,
      18: `D 6:5 5:7`,
      21: `D 6:5 5:7`,
    }),
  ],
  nr = [...R({ 0: `.` }), ...R({}), ...R({}), ...R({}), ...er],
  rr = [...tr, ...er, ...er],
  ir =
    `D 6:1 5:3 4:3.-.-.U 6:1 5:3 4:3.D 6:1 5:3 4:3.-.-.x.D 5:0 4:0 3:0.x.D 5:1 4:3 3:3 2:3.-.D 5:1 4:3 3:3 2:3.U 5:1 4:3 3:3 2:3.D 5:0 4:0 3:0.U 5:0 4:0.D 6:4 5:6 4:6.-.-.U 6:4 5:6 4:6.D 6:4 5:6 4:6.-.x.x.x.x.D 5:4 4:6 3:6 2:6.-.D 5:4 4:6 3:6 2:6.U 5:4 4:6 3:6 2:6.x.U 5:0 4:0 3:0.D 6:1 5:3 4:3.-.-.U 6:1 5:3 4:3.D 6:1 5:3 4:3.-.x.x.x.x.D 5:1 4:3 3:3 2:3.-.D 5:1 4:3 3:3 2:3.U 5:1 4:3 3:3 2:3.D 6:0 5:0 4:0 3:0.U 5:0 4:0.D 6:4 5:6 4:6.-.-.U 6:4 5:6 4:6.D 6:4 5:6 4:6.-.x.x.x.x.D 5:4 4:6 3:6.-.D 5:4 4:6 3:6.U 5:4 4:6 3:6.D 5:0 4:0 3:0.-.D 6:1 5:3 4:3.-.-.U 6:1 5:3 4:3.D 6:1 5:3 4:3.-.x.x.x.x.D 5:1 4:3 3:3.-.D 5:1 4:3 3:3.U 5:1 4:3 3:3.D 5:0 4:0 3:0.-.D 6:4 5:6 4:6.-.-.U 6:4 5:6 4:6.D 6:4 5:6 4:6.-.x.x.x.x.D 5:4 4:6 3:6.-.D 5:4 4:6 3:6.U 5:4 4:6 3:6.D 5:0 4:0 3:0.-.D 6:1 5:3 4:3.-.-.U 6:1 5:3 4:3.D 6:1 5:3 4:3.-.x.x.x.x.D 5:1 4:3 3:3.-.D 5:1 4:3 3:3.U 5:1 4:3 3:3.D 5:0 4:0 3:0.-.D 6:4 5:6 4:6.-.-.U 6:4 5:6 4:6.D 6:4 5:6 4:6.-.x.x.x.x.D 5:4 4:6 3:6.-.D 5:4 4:6 3:6.U 5:4 4:6 3:6.D 5:0 4:0 3:0.-.-.-.-.-.3:5.-.2:6.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.3:5.-.2:6.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.3:5.-.-.-.2:6.-.-.-.3:5.-.3:5.-.2:6.-.-.-.3:5.-.3:5.-.2:6.-.-.-.3:5.-.3:5.-.2:6.-.-.-.3:5.-.3:5.-.2:6.-.-.-.3:5.-.3:5.-.2:6.-.-.-.3:5.-.3:5.-.2:6.-.-.-.3:5.-.D 6:0 5:0.-.D 6:15 5:15 4:15.-.-.-`.split(
      `.`,
    ),
  ar =
    `D 6:1 5:3 4:3.-.-.U 6:1 5:3 4:3.D 6:1 5:3 4:3.-.x.x.x.x.D 5:1 4:3 3:3.-.D 5:1 4:3 3:3.U 5:1 4:3 3:3.D 5:0 4:0 3:0.-.D 6:4 5:6 4:6.-.-.U 6:4 5:6 4:6.D 6:4 5:6 4:6.-.x.x.x.x.D 5:4 4:6 3:6.-.D 5:4 4:6 3:6.U 5:4 4:6 3:6.D 5:0 4:0 3:0.-.D 6:1 5:3 4:3.-.-.U 6:1 5:3 4:3.D 6:1 5:3 4:3.-.x.x.x.x.D 5:1 4:3 3:3.-.D 5:1 4:3 3:3.U 5:1 4:3 3:3.D 5:0 4:0 3:0.-.D 6:4 5:6 4:6.-.-.U 6:4 5:6 4:6.D 6:4 5:6 4:6.-.x.x.x.x.D 5:4 4:6 3:6.-.D 5:4 4:6 3:6.U 5:4 4:6 3:6.D 5:0 4:0 3:0.-.D 6:1 5:3 4:3.-.-.U 6:1 5:3 4:3.D 6:1 5:3 4:3.-.x.x.x.U 5:0 4:0 3:0.D 5:1 4:3 3:3.-.D 5:1 4:3 3:3.U 5:1 4:3 3:3.D 5:0 4:0 3:0.-.D 6:4 5:6 4:6.-.-.U 6:4 5:6 4:6.D 6:4 5:6 4:6.-.x.x.x.x.D 5:4 4:6 3:6.-.D 5:4 4:6 3:6.U 5:4 4:6 3:6.D 5:0 4:0 3:0.-.D 6:1 5:3 4:3.-.-.U 6:1 5:3 4:3.D 6:1 5:3 4:3.-.x.x.x.x.D 5:1 4:3 3:3.-.D 5:1 4:3 3:3.U 5:1 4:3 3:3.D 5:0 4:0 3:0.-.D 6:4 5:6 4:6.-.-.U 6:4 5:6 4:6.D 6:4 5:6 4:6.-.x.x.x.x.D 5:4 4:6 3:6.-.D 5:4 4:6 3:6.U 5:4 4:6 3:6.D 5:0 4:0 3:0.-.D 6:1 5:3 4:3.-.-.U 6:1 5:3 4:3.D 6:1 5:3 4:3.-.x.x.x.x.D 5:1 4:3 3:3.-.D 5:1 4:3 3:3.U 5:1 4:3 3:3.D 5:0 4:0 3:0.-.D 6:4 5:6 4:6.-.-.U 6:4 5:6 4:6.D 6:4 5:6 4:6.-.x.x.x.x.D 5:4 4:6 3:6.-.D 5:4 4:6 3:6.U 5:4 4:6 3:6.D 5:0 4:0 3:0.-.D 6:1 5:3 4:3.-.-.U 6:1 5:3 4:3.D 6:1 5:3 4:3.-.x.x.x.x.D 5:1 4:3 3:3.-.D 5:1 4:3 3:3.U 5:1 4:3 3:3.D 5:0 4:0 3:0.-.D 6:4 5:6 4:6.-.-.U 6:4 5:6 4:6.D 6:4 5:6 4:6.-.x.x.x.U 5:0 4:0 3:0.D 5:4 4:6 3:6.U 5:4 4:6 3:6.D 5:4 4:6 3:6.-.D 5:0 4:0 3:0.-.D 6:1 5:3 4:3.-.-.-.D 6:0 5:2 4:2.-.D 6:1 5:3 4:3.-.D 6:2 5:4 4:4.-.D 6:2 5:4 4:4.-.3:3.-.-.-.D 6:1 5:3 4:3.-.-.-.D 6:0 5:2 4:2.-.D 6:1 5:3 4:3.-.D 6:6 5:8 4:8.-.D 6:6 5:8 4:8.-.D 6:5 5:7 4:7.U 6:4 5:6 4:6.D 6:0 5:2 4:2.-.D 6:1 5:3 4:3.-.-.-.D 6:0 5:2 4:2.-.D 6:1 5:3 4:3.-.D 6:2 5:4 4:4.-.D 6:2 5:4 4:4.-.3:3.-.-.-.D 6:1 5:3 4:3.-.-.-.D 6:0 5:2 4:2.-.D 6:1 5:3 4:3.-.D 6:6 5:8 4:8.-.D 6:6 5:8 4:8.-.D 6:5 5:7 4:7.-.D 6:4 5:6 4:6.-`.split(
      `.`,
    ),
  or = typeof location > `u` || new URLSearchParams(location.search).get(`mix`) !== `old`,
  sr = or ? 4 : 0,
  cr = [0, -3, -19, -28],
  lr = -at,
  ur = typeof location > `u` || new URLSearchParams(location.search).get(`mutebody`) !== `off`;
function dr(e, t, n) {
  return ur
    ? e.map((r, i) =>
        r !== `x` || i < t || i >= n
          ? r
          : `x ` +
            e[i - (i % 16)]
              .split(` `)
              .slice(1)
              .map((e) => `x` + e)
              .join(` `),
      )
    : e;
}
var fr = {
    7: `x x5:3 x4:3 x3:3`,
    9: `x x5:3 x4:3 x3:3`,
    22: `x x5:6 x4:6 x3:6`,
    23: `x x5:6 x4:6 x3:6`,
    24: `x x5:6 x4:6 x3:6`,
    25: `x x5:6 x4:6 x3:6`,
    30: `x x5:4 x4:6 x3:6`,
    38: `x x5:3 x4:3 x3:3`,
    39: `x x5:3 x4:3 x3:3`,
    40: `x x5:3 x4:3 x3:3`,
    41: `x x5:3 x4:3 x3:3`,
    54: `x x5:6 x4:6 x3:6`,
    55: `x x5:6 x4:6 x3:6`,
    56: `x x5:6 x4:6 x3:6`,
    57: `x x5:6 x4:6 x3:6`,
  },
  pr = {
    0: `D 6:1 5:3 4:3 x3:3`,
    10: `D 5:1 4:3 3:3 x2:3`,
    12: `D 5:1 4:3 3:3 x2:3`,
    13: `U 5:1 4:3 3:3 x2:3`,
    15: `U x5:0 x4:0`,
    19: `U 6:4 5:6 4:6 x3:6`,
    26: `D 5:4 4:6 3:6 x2:6`,
    28: `D 5:4 4:6 3:6 x2:6`,
    29: `U 5:4 4:6 3:6 x2:6`,
    32: `D 6:1 5:3 4:3 x3:3`,
    35: `U 6:1 5:3 4:3 x3:3`,
    42: `D 5:1 4:3 3:3 x2:3`,
    44: `D 5:1 4:3 3:3 x2:3`,
    45: `U 5:1 4:3 3:3 x2:3`,
    47: `U x5:0 x4:0`,
  },
  mr = ir.map((e, t) => pr[t] ?? fr[t] ?? e);
function hr(e, t, n) {
  return dr(e, t, n).map((r, i) => {
    if (!ur || e[i] !== `x` || i < t || i >= n) return r;
    let a = e[i - (i % 16)].split(` `).slice(1);
    if (!a[0]?.startsWith(`6:`) || a.length !== 3) return r;
    let o = `3:` + a[2].split(`:`)[1];
    if (a[0] !== `6:4`) return `x x` + a[1] + ` x` + a[2] + ` x` + o;
    let s = i % 16 == 0 || e[i - 1] !== `x`;
    return `x x` + a[1] + ` x` + a[2] + (s ? ` ` + o + `pm~` : ` x` + o) + ` ` + a[0];
  });
}
var gr = {
    F5: {
      root: `F`,
      quality: `5`,
      frets: [1, 3, 3, 3, null, null],
      fingers: [1, 3, 3, 3, null, null],
      barre: { fret: 3, from: 1, to: 3 },
      light: [3],
    },
    Ab5: {
      root: `Ab`,
      quality: `5`,
      frets: [4, 6, 6, 6, null, null],
      fingers: [1, 3, 3, 3, null, null],
      barre: { fret: 6, from: 1, to: 3 },
      light: [3],
    },
  },
  _r = {
    'teen-spirit-pick': {
      steps: () => hr(mr, 64, 128),
      variant: t(`Picking`),
      voicings: {
        ...gr,
        Bb5: {
          root: `Bb`,
          quality: `5`,
          frets: [null, 1, 3, 3, 3, null],
          fingers: [null, 1, 3, 3, 3, null],
          barre: { fret: 3, from: 2, to: 4 },
          light: [4],
        },
        Db5: {
          root: `Db`,
          quality: `5`,
          frets: [null, 4, 6, 6, 6, null],
          fingers: [null, 1, 3, 3, 3, null],
          barre: { fret: 6, from: 2, to: 4 },
          light: [4],
        },
      },
    },
    'teen-spirit-riff': { steps: () => hr(ar, 0, 192), variant: t(`Strum`), voicings: gr },
  };
function vr(e) {
  return e.map((e) => {
    let t = _r[e.id];
    return t ? { ...e, steps: t.steps() } : e;
  });
}
function yr(e) {
  return e.map((e) => {
    let t = _r[e.id];
    return !t?.voicings || !e.song
      ? e
      : { ...e, song: { ...e.song, voicings: { ...e.song.voicings, ...t.voicings } } };
  });
}
var z = (e) => [e, `2:15`, `3:14`, `3:12`, `1:15`, `3:14`, `1:14`, `3:14`],
  br = [
    ...z(`4:12`),
    ...z(`4:12`),
    ...z(`4:14`),
    ...z(`4:14`),
    ...z(`3:12`),
    ...z(`3:12`),
    ...z(`4:12`),
    ...z(`4:12`),
  ],
  xr = [
    ...br,
    ...br,
    ...br.slice(0, 48),
    `1:12`,
    `3:14`,
    `2:15`,
    `3:14`,
    `1:12`,
    `3:14`,
    `1:14`,
    `3:14`,
    `1:15`,
    `3:14`,
    `1:14`,
    `3:14`,
    `1:12`,
    `3:14`,
    `2:15`,
    `-`,
  ],
  Sr =
    `4:0 3:2 2:3.-.3:2.2:3 1:2.-.-.-.-.4:0 3:2 2:3 1:3.1:2.3:2.3:2 2:3 1:2.-.-.-.4:0 3:0.5:3 4:2 3:0 2:1.5:3.4:2.4:2 3:0 2:1.-.-.5:3 4:2 3:0 2:1.-.5:3 4:2 3:0 2:3.2:1.4:2.3:0 2:1.-.-.-.4:0 3:0.6:3.5:2.4:0.4:0 3:0.-.-.-.3:0.6:3.5:2.4:0.3:0 2:3.-.-.-.-.4:0.3:2.2:3.2:3 1:2.-.-.-.-.1:3.1:2.2:3.4:0 3:2 2:3 1:2.-.-.-.-.4:0.2:3.3:2.4:0.1:0.2:3.-.1:2.2:3.3:2.4:0.1:2.1:3.1:2.1:0.2:3.5:3.3:0.4:2.2:3.-.3:0.4:2.1:0.-.2:3.5:3.2:3.-.3:0.5:3.3:0.3:2.3:4.2:3.3:2.3:4.2:3.-.3:0.1:0.2:3.3:0.2:3.-.1:0.2:3.3:0.4:0.2:3.3:2.4:0.2:3.3:2.-.3:2 2:3 1:3.-.2:3.3:2.-.4:0 3:2 2:3 1:2.-.-.-`.split(
      `.`,
    ),
  Cr = [...xr, ...Sr],
  wr = (e) => [e, `-`, `-`, `-`, `x`, `-`, e, `-`, `-`, `-`, `-`, `-`, `-`, `-`, `x`, `x`],
  B = `D 4:0 3:2 2:3 1:2`,
  V = `D 4:0 3:2 2:3`,
  Tr = (e) => [
    `D 5:3 4:2 3:0 2:1 1:0`,
    `-`,
    `-`,
    `-`,
    `-`,
    `-`,
    `U 4:2 3:0 2:1`,
    `-`,
    `D 5:3 4:2`,
    `-`,
    `U 4:2 3:0 2:1`,
    `-`,
    `D 5:3 4:2`,
    `-`,
    e.startsWith(`4:2`) ? `U ` + e : e,
    `-`,
  ],
  Er = (e) => [
    `D 6:3 5:2 4:0 3:0 2:3`,
    `-`,
    `-`,
    `-`,
    `-`,
    `-`,
    `U 6:3 5:2 4:0 3:0`,
    `-`,
    `D 5:2 4:0 3:0 2:3`,
    `-`,
    `-`,
    `-`,
    `-`,
    `-`,
    e,
    `-`,
  ],
  Dr = [
    ...wr(`D 5:0 4:2 3:2`),
    ...wr(`D 5:3 4:5 3:5`),
    B,
    `-`,
    `-`,
    `-`,
    `-`,
    `-`,
    `-`,
    `-`,
    `-`,
    `-`,
    `-`,
    `-`,
    `-`,
    `-`,
    V,
    `-`,
    `D 4:0 3:2 2:3 1:3`,
    `-`,
    `1:2`,
    `-`,
    V,
    `-`,
    B,
    `-`,
    `-`,
    `-`,
    `-`,
    `-`,
    `-`,
    `-`,
    `x`,
    `x`,
    ...wr(`D 5:0 4:2 3:2`),
    ...wr(`D 5:3 4:5 3:5`),
    B,
    ...Array(15).fill(`-`),
    V,
    `-`,
    V,
    `-`,
    V,
    `-`,
    V,
    `-`,
    V,
    `-`,
    V,
    `-`,
    V,
    `-`,
    `D 4:0 3:0 2:3`,
    `-`,
    B,
    `-`,
    `-`,
    `-`,
    `-`,
    `-`,
    `U 4:0 3:2 2:3 1:2`,
    `-`,
    B,
    `-`,
    `-`,
    `-`,
    `-`,
    `-`,
    `U 4:0 3:2 2:3 1:2`,
    `-`,
    `D 4:0 3:2 2:3 1:3`,
    `-`,
    `1:2`,
    `-`,
    V,
    `-`,
    `U 4:0 3:2 2:3 1:2`,
    `-`,
    `-`,
    `-`,
    `-`,
    `-`,
    `-`,
    `-`,
    `4:0 3:0`,
    `-`,
    ...Tr(`4:2 3:0 2:1`),
    ...Tr(`4:0 3:0`),
    ...Er(`U 5:2 4:0 3:0 2:3`),
    ...Er(`4:0 3:0`),
    B,
    `-`,
    `-`,
    `-`,
    B,
    `-`,
    `U 4:0 3:2 2:3 1:2`,
    `-`,
    `-`,
    `-`,
    `-`,
    `-`,
    `-`,
    `-`,
    `U 4:0 3:2 2:3`,
    `-`,
    `D 4:0 3:2 2:3 1:3`,
    `-`,
    `1:2`,
    `-`,
    V,
    `-`,
    `U 4:0 3:2 2:3 1:2`,
    `-`,
    `-`,
    `-`,
    `-`,
    `-`,
    `-`,
    `-`,
    `-`,
    `-`,
  ],
  Or = (e, t) => [e, `-`, `4:0`, `2:3`, `2:3`, `4:0`, t, `-`, `4:0`, `2:3`, `2:3`, `4:0`],
  kr = (e) => [`D ${e}`, `-`, `-`, `U ${e}`, `D ${e}`, `-`],
  Ar = [...Or(`5:5`, `6:0`), ...Or(`6:3`, `6:3`), ...Or(`5:2`, `5:0`), ...Or(`6:3`, `6:3`)],
  jr = `5:2 4:4 3:4 2:3 1:2`,
  Mr = `5:0 4:4 3:4 2:2 1:0`,
  Nr = `6:3 5:2 4:0 3:0 2:3 1:3`,
  Pr = [...kr(jr), ...kr(Mr), ...kr(Nr), ...kr(Nr)],
  Fr = [...Pr, ...Pr],
  Ir = [...Ar, ...Ar],
  Lr = `6:3 4:0 3:0 2:3`,
  Rr = `6:3 5:5 4:4 2:3`,
  zr = [
    `D 5:2 4:0 2:3`,
    `-`,
    `D 5:2 2:3`,
    `U 5:2 4:0 2:3`,
    `-`,
    `U 5:2 2:2`,
    `D 5:2 4:0 2:2`,
    `-`,
    `D 5:2 4:0 2:2`,
    `U 5:2 4:0 2:2`,
    `D 5:2 4:0 2:2`,
    `-`,
    `D 5:2 4:0 2:2`,
    `-`,
    `D 5:2 4:0 2:3`,
    `-`,
    `D ${Lr}`,
    `-`,
    `D 6:3 3:0`,
    `U ${Lr}`,
    `-`,
    `U 6:3 4:4`,
    `D ${Rr}`,
    `-`,
    `-`,
    `U 6:3 4:4`,
    `D ${Rr}`,
    `-`,
    `D ${Lr}`,
    `U ${Rr}`,
    `D 6:3 4:0 2:3`,
    `-`,
  ],
  Br = [...Fr, ...Fr, ...zr, ...zr],
  Vr = `D 6> 5 4 3 2 1`,
  Hr = `D 5~ 4 3 2 1`,
  Ur = `U 3> 4 5 6`,
  Wr = [Vr, `-`, `-`, Hr, `-`, Ur, `D 6~ 5 4 3`, `-`, Ur],
  Gr = [
    `D 6> 5 4 3 2 1`,
    `-`,
    `-`,
    `D 5~ 4 3 2 1`,
    `-`,
    `U 1 2 3 4 5 6`,
    `D 6~ 5 4 3 2`,
    `-`,
    `U 1 2 3 4 5 6`,
  ],
  Kr =
    `4:2.-.2:0.-.3:0.-.2:0.-.4:2.-.2:0.-.3:0.-.-.-.5:3.-.4:5.-.3:0.-.4:5.-.5:3.-.4:5.-.3:0.-.-.-.6:3.-.5:2.-.4:0.-.5:2.-.6:3.-.5:2.-.4:0.-.5:2.-.1:0.-.2:3.-.3:0.-.4:0.-.5:0.-.6:2.-.5:0.-.D 4:0 3:0 2:0 1:0.U 3:0 2:0 1:0`.split(
      `.`,
    ),
  qr =
    `5:3 2:1.-.4:2.3:0.5:3.2:1.4:2.3:0.5:2 2:3.-.4:0.3:0.5:2.2:3.4:0.3:0.5:0 1:0.-.4:2.3:2.5:0.2:1.4:2.3:2.5:0 2:1.-.4:2.3:2.5:0.2:1.4:2.3:0.6:3 2:0.-.4:0.3:0.6:3.2:0.4:0.3:0.4:0 1:1.-.3:2.2:1.4:0.1:1.3:2.-.5:0 1:0.-.4:2.3:2.5:0.2:1.4:2.3:2.5:0 2:1.-.4:2.3:2.5:0 2:1.-.5:2> 2:3>.-`.split(
      `.`,
    ),
  Jr = [
    `4:2 3:0 2:0`,
    `2:1`,
    `4:2 3:0 2:0`,
    `4:0 3:0 2:3`,
    `-`,
    `2:3`,
    `3:0`,
    `-`,
    `5:7 3:0 2:8`,
    `-`,
    `5:7`,
    `5:5 3:0 2:7`,
    `-`,
    `2:7`,
    `3:0`,
    `-`,
  ],
  Yr =
    `4:0 3:2.-.2:3 1:2.2:3.2:3 1:0.2:3 1:2.4:0.3:2 2:3.-.3:2.2:3 1:2.2:3 1:0.4:0.3:2 2:3.6:0 5:0.6:3 5:2 4:0 3:0 2:0.-.2:3.5:2 4:0.1:0.5:2 4:0.3:0 2:3.5:2 4:0.4:0.5:0 4:2 3:0 2:2.4:2 3:0.5:0 4:2 3:0 2:2.3:0 2:3.5:0 4:2.3:0 2:2 1:0.4:2.2:2`.split(
      `.`,
    ),
  Xr = [`5:3`, `3:0`, `2:1 1:0`, `3:0`],
  Zr = [`6:3`, `3:0`, `2:0 1:3`, `3:0`],
  Qr = [`5:0`, `3:2`, `2:1 1:0`, `3:2`],
  $r = [`4:3`, `3:2`, `2:1 1:1`, `3:2`],
  ei = [`4:3`, `3:2`, `4:2 3:0 2:1`, `4:0 1:1`],
  ti = [
    ...Xr,
    ...Zr,
    `5:0`,
    `3:2`,
    `2:1 1:0`,
    `6:3`,
    `4:3`,
    `3:2`,
    `2:1 1:0`,
    `3:2`,
    ...Xr,
    ...Zr,
    ...ei,
    ...Xr,
    ...Qr,
    ...Zr,
    ...$r,
    ...Xr,
    ...Xr,
    ...Zr,
    ...ei,
    ...Xr,
  ],
  ni =
    `6:0 2:7.2:9.-.2:9.x.-.-.-.5:6 2:7.-.-.2:7.x.-.-.-.5:4 2:5.-.-.2:5.x.-.-.-.-.-.-.-.x.-.-.-.5:9 2:10.-.-.2:10.x.-.-.-.5:7 2:9.-.-.2:9.x.-.-.-.5:6 2:7.-.-.2:7.x.-.-.-.-.-.-.-.-.-.-.-`.split(
      `.`,
    ),
  ri =
    `2:8 1:7.2:10 1:8.-.2:12 1:10.-.2:10 1:8.2:8 1:7.-.2:13 1:12.2:15 1:13.-.2:17 1:15.-.2:15 1:13.2:13 1:12.-.2:8 1:7.2:10 1:8.-.2:12 1:10.-.2:10 1:8.2:8 1:7.-.3:7 2:10.-.-.2:7.-.2:8.2:10.-.2:3.-.-.1:3.-.2:3.-.-.2:1.-.-.1:3.-.1:0.4:2.-.4:5.1:3.3:4.2:3.-.1:3.3:4.-.3:11.1:10.-.3:9 1:8.-.3:7 1:7.3:5 1:5.-.3:4 1:3.-.4:5.2:3.-.1:3.3:4.-.1:0.-.4:2.1:3.-.1:0.3:0.-.2:3.2:3.4:5.3:4.-.2:3.4:5.-.1:2.2:1.3:2.1:0.-.1:2.3:2.-`.split(
      `.`,
    ),
  ii =
    `4:7.-.-.-.-.-.-.-.-.-.-.-.4:7.4:7.-.-.4:4.-.-.-.4:2.4:4.-.3:2.-.4:4.-.4:2.-.4:4.3:2.4:4.3:2.-.-.-.-.-.-.-.-.-.-.4:7.3:7.4:7.2:5 3:5.2:5 3:5.4:7.-.-.-.-.-.-.-.-.-.4:0.4:2.-.4:0.4:2.-.4:7.-.-.-.-.-.-.-.-.-.-.-.4:7.4:7.-.-.4:4.-.-.-.4:2.4:4.-.3:2.-.4:4.-.4:2.-.4:4.3:2.4:4.3:2.-.-.-.-.-.-.-.-.-.-.-.4:2.4:4.3:2.4:4.3:2.-.-.-.-.-.-.-.-.-.4:0.4:2.-.4:0.4:2.-`.split(
      `.`,
    ),
  ai = {
    'whats-up-pick': [
      `-`,
      `-`,
      `-`,
      `-`,
      `-`,
      `-`,
      `-`,
      `-`,
      `-`,
      `-`,
      `3:9>`,
      `3:9>`,
      `-`,
      `3:9>`,
      `-`,
      `3:9>`,
    ],
    'autumn-leaves': [
      `-`,
      `-`,
      `-`,
      `-`,
      `4:2`,
      `-`,
      `-`,
      `-`,
      `4:4`,
      `-`,
      `-`,
      `-`,
      `3:0`,
      `-`,
      `-`,
      `-`,
    ],
  },
  oi = {
    bass: [`R`, `~`, `~`, `~`, `~`, `~`, `~`, `~`, `~`, `~`, `R^`, `~`, `~`, `~`, `~`, `~`],
    drums: [
      { at: 10, voice: `tomHigh`, velocity: 0.7 },
      { at: 10.25, voice: `tomHigh`, velocity: 0.9 },
      { at: 14.25, voice: `tomLow`, velocity: 0.7 },
      { at: 14.5, voice: `tomLow`, velocity: 0.9 },
      { at: 15.5, voice: `kick`, velocity: 0.85 },
    ],
  },
  si = {
    'whats-up': { ...oi, where: `before-band`, crash: !0 },
    'whats-up-pick': {
      ...oi,
      bass: [`-`, `-`, `-`, `-`, `-`, `-`, `-`, `-`, `R`, `~`, `R^`, `~`, `~`, `~`, `~`, `~`],
      where: `lead-in`,
    },
  },
  ci =
    `5:0.3:2.4:2.2:0.5:0.-.2:0 4:0.2:1 4:2.5:0.3:2.4:0.-.2:1 5:0.2:0.4:0.3:0.5:0.3:2.4:2.2:0.5:0.-.2:0 4:0.2:1 4:2.5:0.3:2.4:0.-.2:1 5:0.2:0.4:0.3:0.5:0.-.2:1 3:2 4:2.-.5:0.-.3:2.4:2.5:3.-.2:1 3:0 4:2.-.5:3.-.3:0.4:2.6:3.-.2:0 3:0 4:0.-.6:3.-.3:0.4:0.5:0.-.2:1 3:2 4:2.-.5:0.-.3:2.4:2.6:3.-.2:0 3:0 4:0.-.6:3.-.3:0.4:0.6:3.-.2:0 3:0 4:0.-.6:3.-.3:0.4:0`.split(
      `.`,
    ),
  li =
    `5:3.3:0.4:2.2:1.5:3.3:0.4:2.4:0.5:2.3:0.4:0.2:3.5:2.3:0.2:3.-.5:0.3:0.4:2.2:1.5:0.3:0.4:2.4:0.5:2.3:0.4:0.2:3.5:2.3:0.4:0.2:0.5:3.3:0.4:2.2:1.5:3.3:0.4:2.-.5:2.3:0.4:0.2:3.5:2.3:0.4:0.-.5:0.3:0.4:2.2:1.5:0.3:0.4:2.4:0.5:2.3:0.4:0.2:3.5:2.3:0.4:0.2:0.6:3 2:1.2:0.4:0.1:3.6:3.-.4:0.-.6:2 4:0.3:2.4:0.3:2.6:2 2:1.3:2.4:0.3:0.6:0.-.4:2.1:0.5:2.3:0.4:2.2:0.6:0 1:0.-.2:0.1:0.6:0.-.4:2.3:0.5:3.2:1.4:2.2:1.5:3.2:1.3:0.2:3.5:2.1:3.4:0.2:3.5:2.2:3.3:2.3:0.5:0 2:0.2:1.4:2.2:1.5:0.3:0.4:2.3:2.6:2 2:1.2:3.4:0.3:2.6:2.2:1.4:0.3:0.6:3 2:1.2:0.4:0.1:3.-.-.4:0.-.6:2 2:3.3:2.4:0.3:2.2:1.3:2.4:0.3:0.6:0.-.4:2.1:0.-.-.4:2.3:0.6:0.3:0.2:0 1:0.-.-.2:0 1:0.-.-.3:0 1:0.-.2:1.1:0.5:3 3:0.-.1:0.2:0.5:2 1:3.-.4:0 2:3.1:3.5:2.3:0.4:0.3:0.5:0.-.4:2.-.5:0.3:0.4:2.2:1.5:0.3:0.4:2.4:0.5:2.3:0.4:0.3:0`.split(
      `.`,
    ),
  ui =
    `4:2 1:3.-.-.-.3:0 1:2.-.-.-.2:3 1:3.-.-.-.3:0 1:2.-.-.-.5:3 1:3.-.-.-.3:0 2:3.-.-.-.1:3.-.-.-.3:0 2:1.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.3:0.-.2:0.-.4:2 1:3.-.-.-.3:0 1:2.-.2:3 1:3.-.4:2.-.2:3.-.3:0 1:2.-.2:3 1:3.-.5:3.-.3:0.-.2:3.-.1:3.-.5:3.-.3:0.-.2:1.-.4:0.-.6:3 3:3.3:4.-.-.2:1.-.-.-.4:0 3:0 2:3.-.-.-.2:0.-.-.-.4:0 3:2.-.-.-.-.-.-.-.4:0.-.-.-.3:0.-.4:4.-.6:0 3:0.-.-.-.5:2.-.-.-.4:2.-.-.-.3:0.-.3:2.-.5:3 2:0.-.-.-.4:2.-.-.-.3:0.-.-.-.4:2 3:0 2:0.-.2:1.-.6:3 2:3.-.-.-.4:0.-.-.-.3:0.-.-.-.2:1.-.2:0.-.4:0 3:2.-.-.-.-.-.-.-.4:4.-.-.-.-.-.-.-.6:0 1:3.-.4:2.-.3:0 2:3.-.6:0.-.2:3 1:3.-.1:5.-.1:3.-.1:2.-.5:3 1:3.-.3:0.-.2:3.-.5:3.-.2:3 1:3.-.1:5.-.1:3.-.1:2.-.6:3 1:3.-.1:5.-.3:0 1:7.-.1:8.-.4:0 1:10.-.1:7.-.2:10.-.2:8.-.4:0 2:7.-.-.-.3:7.-.4:0.-.1:3.-.1:3.1:5.1:3.-.1:2.-.6:0 1:3.-.4:2.-.3:0 2:3.-.6:0.-.2:3 1:3.-.1:5.-.1:3.-.1:2.-.5:3 1:3.-.3:0.-.2:3.-.5:3.-.2:3 1:3.-.1:5.-.1:3.-.1:2.-.6:3 1:3.-.1:5.-.3:0 1:7.-.1:8.-.4:0 1:10.-.1:7.-.2:10.-.2:8.-.4:0 2:7.-.-.-.3:7.-.4:0.-.1:3.-.1:3.1:5.1:3.-.1:2.-`.split(
      `.`,
    ),
  di =
    `1:0.-.-.-.1:0.-.-.-.1:0.-.-.-.1:0.-.-.-.1:0.-.1:0.-.1:0.-.1:0.-.1:0.-.1:0.-.1:0.-.1:0.-.1:0.1:0.1:0.1:0.1:0.1:0.1:0.1:0.1:0.1:0.1:0.1:0.1:0.1:0.1:0.1:0.5:0.-.5:3.-.6:0.-.5:3.6:0.5:0.-.5:3.-.6:0.-.5:3.-.5:0 1:0.1:0.5:3 1:0.1:0.6:0 1:0.1:0.5:3 1:0.1:0.5:0 1:0.1:0.5:3 1:0.1:0.6:0 1:0.1:0.5:3 1:0.1:0.5:0 1:0.1:0.5:3 1:0.1:0.6:0 1:0.1:1.5:3 1:0.2:4.5:0 1:0.-.5:3 1:5.-.6:0 1:8.-.3:5.-.2:0 1:10.1:10.4:0 1:10.1:10.6:0 1:10.1:8.4:0 1:7.1:10.5:0 1:8.1:8.3:5 1:8.1:8.6:0 1:8.1:7.3:5 1:5.1:8.2:0 1:7.1:7.5:6 1:7.1:7.6:2 1:2.-.5:6 1:7.-.6:0 1:4.-.-.-.6:0 1:0.-.-.6:4.5:0 1:0.1:0.5:3 1:0.1:0.6:0 1:0.1:0.5:3 1:0.1:0.5:0 1:0.1:0.5:3 1:0.1:0.6:0 1:0.1:0.5:3 1:0.1:0.5:0 1:0.1:1.5:3 1:0.2:4.6:0 1:0.-.3:5 1:5.1:8.5:0 1:12.-.5:0 1:17.-.6:0 1:20.-.5:0.-.4:0 1:10.1:8.4:0 1:7.1:10.3:5 1:8.1:7.6:0 1:5.1:8.2:0 1:7.1:5.4:0 1:4.1:7.5:0 1:5.1:0.2:1.3:2.6:0 1:1.1:0.6:2 2:3.2:1.6:4 2:0.3:2.3:1.2:0.5:0 3:2.-.-.-.5:0.-.-.5:4.4:0 2:3.-.6:1.2:2.5:0 2:3.-.6:1 1:0.-.4:0 1:1.-.6:1 1:0.-.5:0 2:3.-.6:1 1:1.-.5:3 1:0.-.6:0.2:3.5:0 2:1.-.6:0 2:3.-.5:3 1:0.-.6:0.-.5:0.-.6:0 2:1.-.6:0 2:0.-.6:4.3:3.5:2 3:4.-.6:4 2:1.-.6:0 2:3.-.6:4 2:1.-.5:2 2:0.-.6:4 2:3.-.5:0 2:1.-.5:0 3:2.-.5:3 2:1.-.6:0 1:0.-.5:0 1:5.-.6:0 1:0.-.5:3 2:1.-.5:0 3:2.-.4:0 2:3.-.6:1.2:2.5:0 2:3.-.6:1 1:0.-.4:0 1:1.-.6:1 1:0.-.5:0 2:3.-.6:1 1:1.-.5:3 1:0.-.6:0.2:3.5:0 2:1.-.6:0 2:3.-.5:3 1:0.-.6:0.-.5:0 1:5.-.6:0.-.4:0.-.6:1 2:3.-.5:2.-.6:1 1:1.-.6:0 1:0.-.5:3 2:1.-.4:0 2:3.-.5:2 2:0.-.5:0 3:2.-.-.-.-.-.6:0 4:2.-.5:0 3:2.-.-.-.6:0.-.-.6:4`.split(
      `.`,
    ),
  fi =
    `1:12.1:11.1:12.1:7.1:10.1:8.6:5 1:5.5:7.4:7.3:5.2:5.1:5.6:0 1:7.5:7.4:6.3:9.2:9.1:7.6:5 1:8.5:7.4:7.1:0.1:12.1:11.1:12.1:11.1:12.1:7.1:10.1:8.6:5 1:5.5:7.4:7.3:5.2:5.1:5.6:0 1:7.5:7.4:6.3:9.1:8.1:7.6:5 1:5.5:7.4:7.-.1:12.1:11`.split(
      `.`,
    ),
  pi =
    `5:2 2:0.2:2.4:4 2:3.1:0.5:2 1:2.2:3.4:4 1:2.-.5:2 1:1.2:2.4:4 1:1.-.5:2 1:0.2:1.4:4 1:0.-.5:2 2:0.2:2.4:4 2:3.1:0.5:2 1:2.2:3.4:4 1:2.1:7.5:5 1:5.1:2.5:0 2:3.1:2.5:5 1:5.-.5:0.-`.split(
      `.`,
    ),
  mi = [`1:3 6:0`, `-`, `1:2 5:0`, `1:0`, `2:4 5:2`, `-`, `2:5 5:0`, `1:2`],
  hi = [`2:0 6:3`, `-`, `2:2 6:2`, `2:4`, `2:5 6:0`, `-`, `2:3 6:2`, `2:1`],
  gi = [
    ...mi,
    ...hi,
    `3:4 6:3`,
    `-`,
    `3:2 6:5`,
    `3:0`,
    `4:4 5:2`,
    `-`,
    `3:0 5:0`,
    `3:2`,
    `3:4 6:3`,
    `3:2`,
    `3:0 5:2`,
    `4:4`,
    `4:2 6:0`,
    `6:2`,
    `1:0 6:3`,
    `1:2 6:2`,
    ...mi,
    ...hi,
    `3:4 6:3`,
    `-`,
    `3:2 5:3`,
    `3:0`,
    `4:4 5:5`,
    `-`,
    `5:5`,
    `4:5`,
    `6:3 5:2 4:0 3:0`,
    `-`,
    `-`,
    `-`,
    `-`,
    `-`,
    `1:0 6:3`,
    `1:2 6:2`,
  ],
  H = (e, t, n) => [`6:3`, e, t, n, t, e, t, e],
  _i = [
    ...H(`4:0`, `3:4`, `3:2`),
    ...H(`4:0`, `3:4`, `3:2`),
    ...H(`4:2`, `2:1`, `2:0`),
    ...H(`4:2`, `2:1`, `2:0`),
    ...H(`4:4`, `2:1`, `2:0`),
    ...H(`4:4`, `2:1`, `2:0`),
    ...H(`4:5`, `3:4`, `3:2`),
    `6:3`,
    `4:5`,
    `3:4`,
    `3:2`,
    `3:4`,
    `4:5`,
    `3:4`,
    `4:4`,
  ],
  vi =
    `5:5 1:2.3:2.2:3.3:2.5:0 1:0.3:2.2:2.3:2.5:2 2:3.4:4.3:4.4:4.6:2 2:2.4:4.3:2.4:4.6:3 2:0.4:0.3:0.4:0.5:5 3:2.4:4.-.4:4.6:3 2:0.4:0.3:0.4:0.5:0 2:2.4:2.3:2.4:2.5:5 2:3 1:2.4:4.3:2.4:4.5:0 2:2 1:0.4:2.3:2.4:2.5:2 3:4 2:3.4:4.4:0.4:4.6:2 3:2 2:2.5:4.4:4.5:4.6:3 3:0 2:0.5:2.4:0.5:2.5:5 4:4 3:2.-.-.-.6:3 3:0 2:0.5:2.4:0.5:2.5:0 4:2 2:2.3:2.-.3:2`.split(
      `.`,
    ),
  yi =
    `5:0 2:1.-.-.-.2:3.-.5:3 1:0.-.-.1:1.1:0.-.6:3 2:3.-.-.-.2:0.-.5:2 3:0.-.-.3:2.2:0.-.5:0 2:1.-.-.-.3:2.-.6:1 3:2.-.-.3:1.3:2.-.6:0 2:0.-.-.-.3:1.-.5:2 4:2.-.-.-.3:2.-.5:0 2:1.-.-.-.2:3.-.5:3 1:0.-.-.1:1.1:0.-.6:3 2:3.-.-.-.2:0.-.5:2 3:0.-.-.3:2.2:0.-.5:0 2:1.-.-.2:0.3:2.-.6:0 3:1.-.-.4:4.3:1.-.5:0 3:2.-.-.-.-.-.4:2 3:2.-.-.-.3:2.-`.split(
      `.`,
    ),
  bi =
    `1:4 4:2.2:0.1:5 4:4.2:0.1:7 4:6.2:0.1:2 4:1.2:0.3:2.2:0.5:2.2:0.1:4 4:2.2:0.1:5 4:4.2:0.1:7 4:6.2:0.1:2 4:1.2:0.3:2.2:0.5:2.2:0.1:12 4:11.3:9.1:11 4:9.3:9.1:9 4:7.2:7.1:7 4:9.2:9.4:11.1:0.3:11.2:10.3:13 2:0.1:0.3:3 2:2.1:2.5:2.3:2 2:4.1:0 3:1 4:2.-.6:0.-.-.-`.split(
      `.`,
    ),
  xi =
    `1:7 6:0.2:0.3:0.1:7.2:0.3:0.1:7.2:0.3:0.1:7 6:0.2:0.3:0.1:5.2:0.3:0.1:3.2:0.3:0.1:3 6:0.2:0.3:0.1:2.2:0.3:0.1:0.2:0.3:0.1:0 6:0.2:0.3:0.1:3.2:0.3:0.1:7.2:0.3:0.1:12 6:0.2:0.3:0.1:12.2:0.3:0.1:12.2:0.3:0.1:12 6:0.2:0.3:0.1:10.2:0.3:0.1:8.2:0.3:0.1:8 5:0.2:5.3:5.1:7.2:5.3:5.1:5.2:5.3:5.1:5 5:0.2:5.3:5.1:7.2:5.3:5.1:8.2:5.3:5.1:7 6:7.2:7.3:8.1:8.2:7.3:8.1:7.2:7.3:8.1:11 6:7.2:7.3:8.1:8.2:7.3:8.1:7.2:7.3:8.1:7 6:0.2:0.3:0.1:5.2:0.3:0.1:3.2:0.3:0.1:3 6:0.2:0.3:0.1:2.2:0.3:0.1:0.2:0.3:0.1:2 5:2.2:0.3:2.1:2.2:0.3:2.1:2.2:0.3:2.1:2 4:1.2:0.3:2.1:3.2:0.3:2.1:2.2:0.3:2.1:0 4:2.2:0.3:0.1:0 5:2.2:0.3:0.1:0 6:3.2:0.3:0.1:0 6:0.-.-.-.-.-.-.-.-.1:4 6:0.2:0.3:1.1:4.2:0.3:1.1:4.2:0.3:1.1:4 6:0.2:0.3:1.1:2.2:0.3:1.1:0.2:0.3:1.1:0 5:0.3:2.4:4.2:4.3:2.4:4.2:4.3:2.4:4.2:4 5:0.3:2.4:4.2:3.3:2.4:4.2:4.3:2.4:4.1:9 6:7.2:7.3:8.1:9.2:7.3:8.1:9.2:7.3:8.1:9 6:7.2:7.3:8.1:11.2:7.3:8.1:9.2:7.3:8.1:9 6:0.2:9.3:9.1:7.2:9.3:9.1:7.2:9.3:9.1:7 6:0.2:9.3:9.1:9.2:9.3:9.1:11.2:9.3:9.1:12 6:0.2:9.3:9.1:12.2:9.3:9.1:12.2:9.3:9.1:12 6:0.2:9.3:9.1:11.2:9.3:9.1:10.2:9.3:9.1:9 5:0.2:5.3:6.1:9.2:5.3:6.1:9.2:5.3:6.1:9 5:0.2:5.3:6.1:7.2:5.3:6.1:5.2:5.3:6.1:4 5:2.2:4.3:4.1:4.2:4.3:4.1:4.2:4.3:4.1:4 5:2.2:4.3:4.1:5.2:4.3:4.1:2.2:4.3:4.1:0 4:2.2:0.3:1.1:0 5:2.2:0.3:1.1:0 6:4.2:0.3:1.1:0 6:0.-.-.-.-.-.-.-.-`.split(
      `.`,
    ),
  Si =
    `6:0 3:0 2:0,-,-,3:2 2:1,4:4 3:2,-,-,3:0 2:0,5:0 3:2 2:1,-,-,3:2 2:1,3:0 2:0,-,-,3:2 2:1,5:5 4:4 3:2,-,-,4:4 2:3,4:2 2:1,-,-,4:4 2:3,6:3 3:0 2:0,-,-,3:0 2:0,4:4 3:2,-,-,3:0 2:0,5:3 4:2 3:0,-,-,4:2 3:0,. 5:6 4:4,-,-,4:2 3:0,6:2 4:4 3:2,-,-,4:4 3:2,4:2 3:0,-,-,4:4 3:2,6:7 5:6 4:4,-,-,5:6 2:0,. 5:4 4:7,-,-,5:6 2:0,6:0 4:2 3:0,-,4:4,-,4:2,-,-,-,4:2 3:0,-,2:0,-,3:0 1:0,-,2:3,-,3:2 2:1,-,2:0,-,5:3 3:2,-,3:0,-,5:5 4:4,-,3:2,-,4:4 2:3,-,2:1,-,3:0 2:0,-,3:2,-,5:2 3:0,-,4:4,-,5:3 4:2,-,3:0,-,4:2 2:1,-,2:0,-,4:4 3:2,-,3:0,-,5:0 4:4,-,4:2,-,5:2 4:1,-,4:4,-,4:1 2:0,-,3:2,-,4:2 3:0,-,4:4,-,6:0 4:2,-,-,-,6:3 1:0,-,5:2,-,4:2 1:3,-,4:0,-,5:3 1:5,-,5:2,-,5:0 2:1,-,6:3,-,6:2 2:3,-,5:0,-,4:0 1:2,-,5:3,-,5:2 1:3,-,5:0,-,6:3 2:0,-,6:2,-,6:0 2:1,-,6:3,-,5:3 1:0,-,5:2,-,5:0 1:2,-,6:3,-,. 6:2 3:2,-,6:0,-,4:1 2:0,-,6:2,-,5:2 2:4,-,5:0,-,6:3 1:0,-,6:2,-,6:0 4:2,-,-,-`.split(
      `,`,
    ),
  Ci =
    `5:0 2:1.-.4:2.-.3:2.-.2:1.-.6:0.-.-.-.4:2.-.-.-.4:0.-.-.-.5:0 4:0.-.4:2.-.5:0.-.4:4.-.6:2.-.-.-.6:3 4:0 2:0.-.-.-.4:0 2:0.-.-.-.5:2.-.-.-.3:0.-.-.-.6:3.-.5:3.-.-.-.4:0.-.6:0.-.4:2.-.5:3.-.-.-.6:2 3:2.-.-.-.4:4.-.-.-.5:3.-.-.-.4:4.-.-.-.6:2.-.-.-.5:2.-.5:4.-.6:2.-.4:1.-.5:0.-.-.-.6:0 3:0.-.5:2.-.4:2.-.3:0.-.5:2.-.-.-.4:2.-.-.-.6:0 5:2.-.-.-.4:2.-.4:4.-.5:2.-.3:0.-.5:2.-.-.-.5:0 2:1.-.4:2.-.3:2.-.2:1.-.6:0.-.-.-.4:2.-.-.-.4:0.-.-.-.5:0 4:0.-.4:2.-.5:0.-.4:4.-.6:2.-.-.-.6:3 4:0 2:0.-.-.-.4:0 2:0.-.-.-.5:2.-.-.-.3:0.-.-.-.5:3.-.2:3.-.4:2.-.2:1.-.6:3.-.2:0.-.3:0.-.-.-.6:2 3:2.-.-.-.4:4.-.-.-.5:3.-.-.-.4:4.-.-.-.5:2.-.4:4.-.5:0.-.3:2.-.5:2.-.3:0.-.4:1.-.4:2.-.6:0.-.5:2.-.4:2.-.-.-.5:0 3:2 2:1.-.-.-.6:0.-.4:2.-.6:0.-.-.-.5:2.-.3:0.4:2.4:1.-.-.-.4:2.-.-.-.5:2 4:4.-.-.-.5:6.-.5:2 4:4.-.6:2.-.-.-.5:0.-.-.-.5:2.-.-.-.5:6.-.5:2.-.6:2 4:2.-.4:4.-.5:0.-.-.-.6:0 3:0.-.5:2.-.4:2.-.3:0.-.5:2.-.-.-.4:2.-.-.-.6:0.-.4:2.-.5:2.-.4:2.-.5:2 4:4.-.3:0.-.4:2.-.-.-.4:0 3:2.-.5:3.-.4:4.-.3:2.-.5:0.-.-.-.5:3.-.-.-.4:0.-.-.-.5:3 3:2.-.2:3.-.4:0.-.2:1.-.5:3.-.-.-.6:3 2:0.-.3:0.-.4:0.-.2:0.-.5:2.-.-.-.4:0.-.-.-.6:3.-.-.-.4:0 2:0.-.3:0.-.5:2.-.2:0.-.4:0.-.-.-.6:2 3:2 2:1.-.-.-.4:1.2:1.-.2:0.5:2 4:1 3:2.-.-.-.6:2.3:2.-.3:0.5:2 4:4.-.-.-.4:4.-.-.-.5:0 4:1 2:1.-.-.-.4:1.-.-.-.4:2.-.-.3:0 2:0.4:2.-.-.3:0.4:1.-.-.-.3:0 2:0.-.-.3:0.4:0.-.-.-.3:0 2:0.-.-.-.5:4.-.-.-.3:0 2:0.-.-.3:0.5:3.-.-.-.4:2 2:0.-.-.3:2.5:3.-.-.3:0.4:2.-.-.-.5:2 4:4.-.-.-.5:0.-.-.3:0.6:2.-.-.5:2.-.-.-.-.6:0 4:2.-.-.-.3:0 2:0.-.-.-.5:0 3:2 2:1.-.-.-.4:2.-.-.5:2 4:2.6:0.-.-.-.1:0.-.-.-.2:3.-.-.-.2:1.-.-.-`.split(
      `.`,
    ),
  wi =
    `1:17.1:15.1:17.-.-.-.-.-.-.-.1:15.1:13.1:12.1:10.1:9.-.1:10.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.1:5.1:3.1:5.-.-.-.-.-.-.-.2:5.-.2:6.-.2:2.-.2:3.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.5:12.5:10.5:12.-.-.-.-.-.-.-.5:10.5:8.5:7.5:5.5:4.-.5:5.-.-.-.-.-.-.-.6:0.-.5:4.-.4:5.-.3:3.-.2:5.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.6:0 5:5 3:2 2:3.-.-.-.4:2.-.-.-.4:4.-.-.-.-.-.-.-`.split(
      `.`,
    ),
  Ti = [`4:0 1:2`, `-`, `1:2`, `-`, `4:0 1:3`, `-`, `1:5`, `-`],
  Ei = [`5:0 1:5`, `-`, `1:3`, `-`, `5:0 1:2`, `-`, `1:0`, `-`],
  Di = [`4:0 2:3`, `-`, `2:3`, `-`, `4:0 1:0`, `-`, `1:2`, `-`],
  Oi = [`5:0 2:5`, `-`, `-`, `2:3`, `4:0 2:3`, `-`, `-`, `-`],
  ki = [
    ...Ti,
    ...Ei,
    ...Di,
    `5:0 1:2`,
    `-`,
    `-`,
    `1:0`,
    `5:0 1:0`,
    `-`,
    `-`,
    `-`,
    ...Ti,
    ...Ei,
    ...Di,
    ...Oi,
    `5:0 1:0`,
    `-`,
    `1:0`,
    `-`,
    `5:0 1:2`,
    `-`,
    `4:0 2:3`,
    `-`,
    `5:0 1:0`,
    `-`,
    `1:2`,
    `1:3`,
    `5:0 1:2`,
    `-`,
    `4:0 2:3`,
    `-`,
    `5:0 1:0`,
    `-`,
    `1:2`,
    `1:3`,
    `5:1 1:2`,
    `-`,
    `6:2 1:0`,
    `-`,
    `5:2 2:3`,
    `-`,
    `6:0 2:5`,
    `-`,
    `5:0 3:2`,
    `-`,
    `5:0 1:2`,
    `-`,
    `4:0`,
    `-`,
    `1:2`,
    `-`,
    `4:0 1:3`,
    `-`,
    `1:5`,
    `-`,
    ...Ei,
    ...Di,
    ...Oi,
  ],
  Ai = [
    `6:3 2:0`,
    `-`,
    `2:0`,
    `-`,
    `2:0`,
    `-`,
    `-`,
    `-`,
    `4:0 2:0`,
    `-`,
    `2:0`,
    `-`,
    `2:0`,
    `-`,
    `-`,
    `-`,
  ],
  ji = [
    `6:3 2:0`,
    `-`,
    `2:3`,
    `-`,
    `3:0`,
    `-`,
    `-`,
    `3:2`,
    `. 4:0 3:4vg`,
    `-`,
    `-`,
    `-`,
    `-`,
    `-`,
    `-`,
    `-`,
  ],
  Mi = [
    `5:3 2:1!`,
    `-`,
    `2:1`,
    `-`,
    `2:1`,
    `-`,
    `-`,
    `2:1`,
    `6:3 2:1`,
    `-`,
    `2:0`,
    `-`,
    `2:0`,
    `-`,
    `2:0`,
    `2:0`,
  ],
  Ni = [
    ...Ai,
    ...ji,
    ...Mi,
    `5:0 3:4`,
    `-`,
    `3:2`,
    `-`,
    `3:2`,
    `-`,
    `3:4`,
    `-`,
    `4:0 3:2`,
    `-`,
    `-`,
    `-`,
    `2:2q3`,
    `-`,
    `-`,
    `-`,
    ...Ai,
    ...ji,
    ...Mi,
    `4:0 2:2q3`,
    `-`,
    `2:3`,
    `-`,
    `2:1`,
    `-`,
    `3:2`,
    `-`,
    `6:3 3:0`,
    `-`,
    `-`,
    `-`,
    `-`,
    `-`,
    `-`,
    `-`,
  ],
  Pi = [`6:3 2:3`, `4:0`, `3:0`, `1:0`, `2:3`, `-`],
  Fi = [`6:3 2:0`, `4:0`, `3:0`, `4:0`, `3:0`, `4:0`],
  Ii = [`5:3 1:0`, `4:2`, `3:0`, `2:1`, `1:0`, `-`],
  Li = [`5:3 1:3`, `3:0`, `2:1`, `1:2`, `1:0`, `-`],
  Ri = [
    ...Pi,
    ...Fi,
    ...Pi,
    ...Fi,
    `4:0 1:5`,
    `3:2`,
    `2:3`,
    `3:2`,
    `1:5`,
    `-`,
    `4:0 1:2`,
    `3:2`,
    `2:1`,
    `3:2`,
    `2:1`,
    `3:2`,
    `6:3 1:3`,
    `4:0`,
    `3:0`,
    `2:0`,
    `1:3`,
    `-`,
    `6:3 2:3`,
    `4:0`,
    `3:0`,
    `4:0`,
    `3:0`,
    `4:0`,
    ...Ii,
    ...Li,
    ...Pi,
    ...Fi,
    ...Ii,
    ...Li,
    ...Pi,
    ...Fi,
    `4:0 1:5`,
    `3:7`,
    `2:7`,
    `3:7`,
    `1:5`,
    `-`,
    `4:0 1:8`,
    `3:7`,
    `4:0`,
    `1:5`,
    `2:7`,
    `-`,
    `4:5 2:8`,
    `3:7`,
    `4:5`,
    `3:7`,
    `2:8`,
    `-`,
    `4:5 1:7`,
    `3:7`,
    `2:8`,
    `3:7`,
    `2:8`,
    `3:0`,
    `6:3 1:3`,
    `3:0`,
    `2:3`,
    `3:0`,
    `2:0`,
    `3:0`,
    `4:0 2:3`,
    `3:2`,
    `4:0`,
    `2:1`,
    `3:2`,
    `-`,
    `6:3 4:0 3:0`,
    `-`,
    `-`,
    `-`,
    `-`,
    `-`,
    `6:3`,
    `4:0`,
    `3:0`,
    `4:0`,
    `3:0`,
    `4:0`,
  ],
  U = [`4:4`, `3:4`, `2:3`],
  zi = [
    `5:2 4:4`,
    `3:4`,
    `2:3`,
    ...U,
    ...U,
    ...U,
    `5:0 4:4`,
    `3:4`,
    `2:3`,
    ...U,
    ...U,
    ...U,
    `6:3 4:5`,
    `3:4`,
    `2:3`,
    `4:5`,
    `3:4`,
    `2:3`,
    `6:0 4:5`,
    `3:5`,
    `2:5`,
    `4:5`,
    `3:5`,
    `2:5`,
    `6:2 4:4`,
    `3:3`,
    `2:5`,
    `4:4`,
    `3:4`,
    `2:3`,
    `6:2 4:4`,
    `3:4`,
    `2:2`,
    `4:2`,
    `3:3`,
    `2:2`,
    `5:2 4:0`,
    `4:4`,
    `3:4`,
    ...U,
    ...U,
    `4:4 1:2`,
    `3:4`,
    `2:3 1:2`,
    `6:6 5:9 2:7`,
    `3:6`,
    `1:0`,
    `5:9`,
    `3:6`,
    `1:0`,
    `5:9`,
    `3:6`,
    `1:0`,
    `5:9 2:7`,
    `3:6`,
    `1:0 2:7`,
    `5:2 4:4 1:2`,
    `3:4`,
    `2:3`,
    ...U,
    `6:0 4:5 1:3`,
    `3:4`,
    `2:5`,
    `4:5`,
    `3:4`,
    `2:5`,
    `5:0 4:4 1:2`,
    `3:2`,
    `2:3`,
    `4:4`,
    `3:2`,
    `2:3`,
    `5:0 4:5 1:0`,
    `3:2`,
    `2:2`,
    `4:5 1:5`,
    `3:2`,
    `2:2`,
  ],
  Bi =
    `6:0 1:8.1:8.-.5:0 1:8.5:8 1:7.-.5:0 1:6.-.6:0 1:5.-.-.5:0 1:5.4:3 1:4.-.5:0 1:3.-.6:0 1:1.-.1:0.5:0 1:1.4:3 1:3.-.5:0 1:1.-.6:0 1:0.-.-.6:8.3:0 1:10.-.6:8 1:9.-.6:0 1:8.1:8.-.6:8 1:8.3:0 1:7.-.6:8 1:6.-.6:0 2:10.-.-.6:8 2:10.3:0 2:8.-.6:8 2:6.-.6:0 2:5.-.2:3.5:0 2:5.3:0 2:6.-.5:0 2:5.-.6:0 2:3.-.-.5:0.5:8 1:10.-.5:0 1:9.-`.split(
      `.`,
    ),
  Vi = [`3:0 2:8`, `3:0 2:7`, `3:0 2:7`, `3:0`, `3:0`, `3:0 2:10`, `3:0 1:8`, `3:0 2:7`],
  Hi = [
    `5:10 4:9 3:7 2:8`,
    `-`,
    `-`,
    `3:7`,
    `5:10 2:8`,
    `-`,
    `-`,
    `3:7`,
    `5:10 2:8`,
    `3:7`,
    `2:8`,
    `1:7`,
    `4:0 1:10`,
    `-`,
    `-`,
    `-`,
    `3:5 1:8`,
    `-`,
    `-`,
    `1:5`,
    `3:5 1:8`,
    `-`,
    `-`,
    `1:5`,
    `3:5 1:8`,
    `1:5`,
    `2:7`,
    `1:5`,
    `5:5 3:7`,
    `-`,
    `-`,
    `-`,
    `4:9 3:0 2:8`,
    `3:0`,
    `3:0 2:8`,
    `3:0`,
    `3:0`,
    `3:0 2:12`,
    `3:0 2:10`,
    `3:0 2:8`,
    ...Vi,
    `3:0 2:10`,
    `3:0 2:8`,
    `3:0 2:8`,
    `3:0`,
    `3:0`,
    `3:0 2:12`,
    `3:0 2:10`,
    `3:0 2:8`,
    ...Vi,
  ],
  Ui =
    `6:3 5:2 4:0 2:3.-.3:0.3:2.5:0 2:0.2:1.5:2 2:3.-.3:0.-.3:0.-.5:3 1:0.-.2:1.2:3.1:0.1:2.5:2 1:3.-.3:0.-.3:0.-.5:0 2:1.-.2:3.2:1.2:0.3:2.6:3 2:0.-.2:1.2:0.3:2.3:0.5:5 4:4.-.5:2 3:0.3:2.6:3 2:0.3:0.5:5 3:2.-.5:5.5:3.5:2.5:0`.split(
      `.`,
    ),
  Wi =
    `6:3 4:0.-.3:4 2:3 1:2.-.1:5.-.5:5 1:3.-.3:2 2:2 1:2.-.2:2.-.6:3 3:4.-.4:4 2:2.-.2:3.-.5:5 3:2.-.2:2 1:2.-.-.-.6:3 4:4.-.3:4 2:3.-.-.-.5:5.-.3:2 2:2 1:2.-.-.-.6:3.-.3:4 2:3.-.-.-.5:5.-.3:2 2:2 1:2.-.-.-`.split(
      `.`,
    ),
  Gi =
    `5:7 4:9 1:7.-.2:9.-.2:7.-.3:9.-.2:7.-.2:9.-.5:7 4:9 1:7.-.2:9.-.2:7.-.3:9.-.2:7.2:9.2:7.2:9.5:7 4:9 1:7.-.2:9.-.1:7.-.6:9 5:11 4:11 3:9 1:9.-.2:9.-.1:9.-.5:7 4:9 1:7.-.2:9.-.2:7.-.3:4 2:5.-.4:6.-.4:4.-`.split(
      `.`,
    ),
  Ki =
    `5:2 1:2.-.4:4.-.3:4.-.4:4.-.4:2 2:0.-.3:0 2:2.-.4:2 2:3.-.3:0 2:5.-.5:2 1:2.-.4:4.-.3:4.-.4:4 2:3.-.5:2 1:2.-.4:4.-.3:4.-.4:4 2:3.-.5:2 1:2.-.4:4.-.3:4.-.4:4 2:0.-.6:4 4:3 2:3.-.2:0.-.6:3 4:2 3:0.-.6:2 3:3 2:3.-.5:2 2:0.-.4:4.-.3:4.-.4:4.-.5:2.-.4:4 2:5.-.3:4 2:3.-.4:4 2:2.-.5:2 2:3 1:2.-.4:4.-.3:4.-.4:4.-.6:4 4:3 2:0.-.2:2.-.6:3 4:2 2:3.-.2:5.-.3:4 1:2.-.4:0.-.4:4.-.2:3.-.4:2 3:3 2:2 1:2.-.-.-.4:0 3:4 2:3.-.2:3.-.5:4 4:2 3:3 1:2.-.-.-.5:2 4:0 3:4.-.5:0 2:0.-.6:4 4:3 2:3.-.2:0.-.6:3 4:2 3:0.-.6:2 3:3 2:3.-.5:2 2:0.4:0.4:4.3:4.4:4.4:0.5:2.4:0.4:4.3:4.4:4.4:0.5:2.-.-.-`.split(
      `.`,
    ),
  qi = [
    `6:0 1:4`,
    `-`,
    `1:4`,
    `-`,
    `6:0 1:4`,
    `-`,
    `1:2`,
    `1:0`,
    `6:0 1:7`,
    `-`,
    `-`,
    `-`,
    `6:0`,
    `-`,
    `1:7`,
    `1:5`,
  ],
  Ji = [
    `6:0 1:7`,
    `-`,
    `1:5`,
    `1:4`,
    `6:0 1:5`,
    `-`,
    `1:7`,
    `-`,
    `6:0 1:9`,
    `-`,
    `1:7`,
    `-`,
    `6:0`,
    `-`,
    `1:0`,
    `-`,
  ],
  Yi = [
    ...qi,
    ...qi,
    `6:0 1:4`,
    `-`,
    `6:0 1:5`,
    `1:7`,
    `6:5 1:5`,
    `-`,
    `6:6 1:4`,
    `-`,
    `6:7 2:7`,
    `-`,
    `2:4`,
    `-`,
    `2:0`,
    `-`,
    `6:0 1:0`,
    `-`,
    ...qi,
    ...qi,
    `6:0 1:4`,
    `-`,
    `6:0 1:5`,
    `1:7`,
    `6:5 1:5`,
    `-`,
    `6:6 1:4`,
    `-`,
    `6:7 2:7`,
    `-`,
    `-`,
    `-`,
    `-`,
    `-`,
    `6:0 2:0 1:0`,
    `-`,
    ...Ji,
    ...Ji,
  ],
  Xi = [`6:0 1:7`, `-`, `2:7 1:5`, `-`, `2:5 1:3`, `-`, `2:7 1:5`, `-`],
  Zi = [
    `5:0 2:1`,
    `-`,
    `-`,
    `-`,
    `2:3`,
    `2:1`,
    `2:0`,
    `2:1`,
    `5:0 2:5`,
    `-`,
    `-`,
    `-`,
    `2:6`,
    `2:5`,
    `2:4`,
    `2:5`,
    `5:0 1:7`,
    `1:5`,
    `1:4`,
    `1:5`,
    `5:0 1:7`,
    `1:5`,
    `1:4`,
    `1:5`,
    `5:0 1:8`,
    `-`,
    `-`,
    `-`,
    `1:5`,
    `-`,
    `1:8`,
    `-`,
    ...Xi,
    ...Xi,
    `6:0 1:7`,
    `-`,
    `2:7 1:5`,
    `-`,
    `5:2 2:5 1:3`,
    `-`,
    `5:2 2:4 1:2`,
    `-`,
    `6:0 2:5`,
    `-`,
    `-`,
    `-`,
    `3:4`,
    `3:2`,
    `3:1`,
    `3:2`,
  ],
  W = (e, t) => [`D`, `-`, `-`, `D`, `-`, `U`, e, t],
  Qi = [
    ...W(`6:0`, `6:4`),
    ...W(`5:0`, `6:4`),
    ...W(`6:0`, `-`),
    ...W(`6:2`, `6:0`),
    ...W(`4:0`, `4:4`),
    ...W(`6:0`, `6:4`),
    ...W(`6:0`, `6:4`),
    ...W(`6:0`, `6:4`),
  ],
  $i =
    `6:2.-.5:0.6:2.5:0.6:2.6:2.6:1.6:0.5:2.6:0.6:0.-.5:2.6:0.6:1.6:2.-.5:0.6:2.5:0.6:2.6:2.6:1.6:0.5:2.6:0.U 4:2 3:1 2:0 1:0.-.U 4:2 3:1 2:0 1:0.D 6:0 5:2 4:2.U 5:0 4:0 3:0.D 6:2 5:4 4:4.-.D 6:2 5:4.U 3:4 2:2 1:2.-.-.D 6:2 5:4 4:4.U 5:0 4:0 3:0.D 6:5 5:7 4:7.U 6:5 5:7 4:7 3:6 2:5.D 6:5 5:7 4:7.U 4:7 3:6 2:5 1:5.-.U 4:7 3:6.D 6:5 5:7 4:7 3:6 2:5 1:5.U 5:0 4:0 3:0.D 6:2 5:4 4:4.-.D 6:2 5:4.U 3:4 2:2 1:2.-.-.D 6:2 5:4 4:4.U 5:0 4:0 3:0.D 6:5 5:7 4:7.U 6:5 5:7 4:7 3:6 2:5.D 6:5 5:7 4:7.U 4:7 3:6 2:5 1:5.-.U 5:7 4:7.D 6:5 5:7 4:7 3:6 2:5 1:5.U 5:0 4:0 3:0.D 6:2 5:4 4:4.-.D 6:2 5:4.U 3:4 2:2 1:2.-.-.D 6:2 5:4 4:4.U 5:0 4:0 3:0.D 6:5 5:7 4:7.U 6:5 5:7 4:7 3:6 2:5.D 6:5 5:7 4:7.U 4:7 3:6 2:5 1:5.-.-.D 6:5 5:7 4:7 3:6 2:5 1:5.U 5:0 4:0 3:0.D 6:2 5:4 4:4.-.D 6:2 5:4 4:4.U 3:4 2:2 1:2.-.-.D 6:2 5:4 4:4.U 5:0 4:0 3:0.D 6:5 5:7 4:7.U 5:7 4:7 3:6 2:5 1:5.D 6:5 5:7 4:7.U 5:7 4:7 3:6.D 6:5 5:7 4:7 3:6 2:5 1:5.-.6:0.6:1`.split(
      `.`,
    ),
  ea =
    `D 6:2 5:4 4:4.-.D 6:2 5:4.U 3:4 2:2 1:2.-.-.D 6:2 5:4 4:4.U 5:0 4:0 3:0.D 6:5 5:7 4:7.U 6:5 5:7.D 6:5 5:7 4:7 3:6.U 4:7 3:6 2:5 1:5.-.U 4:7 3:6 2:5.D 6:5 5:7 4:7 3:6 2:5 1:5.U 5:0 4:0 3:0.D 6:2 5:4 4:4.-.D 6:2 5:4.U 3:4 2:2 1:2.-.-.D 6:2 5:4 4:4 3:4 2:2 1:2.U 5:0 4:0 3:0.D 6:5 5:7 4:7.U 6:5 5:7.-.U 4:7 3:6 2:5.-.U 5:7 4:7.D 6:5 5:7 4:7 3:6 2:5 1:5.U 5:0 4:0 3:0.D 6:2 5:4 4:4.-.D 6:2 5:4.U 3:4 2:2 1:2.-.-.D 6:2 5:4 4:4.U 5:0 4:0 3:0.D 6:5 5:7 4:7.U 6:5 5:7 4:7 3:6 2:5.D 6:5 5:7 4:7.U 4:7 3:6 2:5 1:5.-.U 4:7 3:6.D 6:5 5:7 4:7 3:6 2:5 1:5.U 5:0 4:0 3:0.D 6:2 5:4 4:4.-.D 6:2 5:4 4:4.U 3:4 2:2 1:2.-.-.D 6:2 5:4 4:4.U 5:0 4:0 3:0.D 6:5 5:7 4:7 3:6.-.D 6:5 5:7 4:7 3:6.U 4:7 3:6 2:5 1:5.D 6:5 5:7 4:7 3:6.U 4:7 3:6 2:5 1:5.D 6:5 5:7 4:7 3:6 2:5.U 5:0 4:0 3:0.D 6:7 5:9 4:9.U 6:7 5:9 4:9.-.3:9.-.U 6:7 5:9 4:9 3:9 2:7 1:7.4:9.U 5:0 4:0 3:0.D 5:5 4:7 3:7.U 5:5 4:7 3:7.-.2:7.-.3:7.4:7.U 5:0 4:0 3:0.D 6:7 5:9 4:9.U 6:7 5:9 4:9.-.1:7.-.U 6:7 5:9 4:9 2:7.4:9.U 5:0 4:0 3:0.D 5:5 4:7 3:7.U 5:5 4:7 3:7.D 5:5 4:7 3:7.2:7.-.3:7.4:7.U 4:0 3:0.D 6:7 5:9 4:9.U 6:7 5:9 4:9.3:9.1:7.-.U 6:7 5:9 4:9 2:7 1:7.4:9.U 5:0 4:0 3:0.D 5:5 4:7 3:7.U 5:5 4:7 3:7.-.2:7.-.3:7.4:7.U 5:0 4:0 3:0.D 6:7 5:9 4:9.U 6:7 5:9 4:9.3:9.1:7.-.U 6:7 5:9 4:9 2:7 1:7.4:9.U 5:0 4:0 3:0.D 5:5 4:7 3:7.U 5:5 4:7 3:7.D 5:5 4:7 3:7.U 5:5 4:7 3:7 2:7.-.6:0.6:0.6:1`.split(
      `.`,
    ),
  ta = [`-`, `5:7`, `4:5`, `6:6`, `6:5`, `-`, `5:7`, `6:0`],
  na = (e) => e.flatMap((e) => [e, `-`]),
  ra = [
    ...na(ta),
    ...na(ta),
    ...na(ta),
    ...na(ta),
    `-`,
    `-`,
    `6:0`,
    `-`,
    `5:7`,
    `-`,
    `6:6`,
    `-`,
    `6:5`,
    `-`,
    `-`,
    `-`,
    `6:0`,
    `-`,
    `D 6:0 5:2 4:2`,
    `-`,
    `-`,
    `-`,
    `6:0`,
    `-`,
    `5:7`,
    `-`,
    `6:6`,
    `-`,
    `6:5`,
    `-`,
    `-`,
    `-`,
    `6:0`,
    `-`,
    `D 6:0 5:2 4:2`,
    `-`,
    `-`,
    `-`,
    `6:0`,
    `-`,
    `5:7`,
    `-`,
    `6:6`,
    `-`,
    `6:5`,
    `-`,
    `-`,
    `-`,
    `6:0`,
    `-`,
    `D 6:3 5:5`,
    `-`,
    `-`,
    `-`,
    `6:0`,
    `-`,
    `D 6:2 5:4`,
    `-`,
    `6:0`,
    `-`,
    `D 6:2 5:4`,
    `-`,
    `D 6:3 5:5`,
    `-`,
    `D 6:2 5:4`,
    `-`,
    `D 6:0 5:2 4:2`,
    `-`,
    `-`,
    `-`,
    `6:0`,
    `-`,
    `5:7`,
    `-`,
    `6:6`,
    `-`,
    `6:5`,
    `-`,
    `-`,
    `-`,
    `6:0`,
    `-`,
    `D 6:0 5:2 4:2`,
    `-`,
    `-`,
    `-`,
    `6:0`,
    `-`,
    `5:7`,
    `-`,
    `6:6`,
    `-`,
    `6:5`,
    `-`,
    `-`,
    `-`,
    `6:0`,
    `-`,
    `D 6:0 5:2 4:2`,
    `-`,
    `-`,
    `-`,
    `6:0`,
    `-`,
    `5:7`,
    `-`,
    `6:6`,
    `-`,
    `6:5`,
    `-`,
    `-`,
    `-`,
    `6:0`,
    `-`,
    `D 6:3 5:5`,
    `-`,
    `-`,
    `-`,
    `6:0`,
    `-`,
    `D 6:2 5:4`,
    `-`,
    `6:0`,
    `-`,
    `D 6:2 5:4`,
    `-`,
    `D 6:3 5:5`,
    `-`,
    `D 6:2 5:4`,
    `-`,
    `D 6:0 5:2 4:2`,
    `-`,
  ],
  ia = (e) => e.replace(/(\d:\d+)(?=\s|$)/g, `$1pm`),
  aa = ra.map((e, t) => {
    if (t < 64) return e;
    let n = (t - 64) >> 4,
      r = (t - 64) % 16;
    return n % 4 == 3 ? (r >= 2 && r <= 12 && e !== `-` ? ia(e) : e) : r === 12 ? ia(e) : e;
  }),
  oa = {};
function sa(e) {
  return e.flatMap((e) => {
    let t = oa[e.id];
    return t
      ? [
          e,
          {
            ...e,
            id: `${e.id}-2`,
            name: `${e.name} 2`,
            steps: t.steps(),
            ...(t.sections && { sections: t.sections(e.sections ?? []) }),
          },
        ]
      : [e];
  });
}
function ca(e) {
  return e.flatMap((e) => {
    let t = oa[e.id];
    return !t || !e.song
      ? [e]
      : [
          e,
          {
            ...e,
            id: `${e.id}-2`,
            bars: t.bars?.(e.bars) ?? e.bars,
            song: {
              ...e.song,
              variant: t.variant,
              dev: !0,
              pattern: { ...e.song.pattern, id: `${e.song.pattern.id}-2` },
              ...(t.barVoicings && { barVoicings: t.barVoicings(e.song) }),
              bass: t.bass ?? e.song.bass,
              drumPart: t.drumPart ?? e.song.drumPart,
            },
          },
        ];
  });
}
var la =
    `6:3 2:0.-.3:0.-.5:0 2:1.-.3:0.-.5:2 2:3.-.-.-.5:10 2:12.-.3:0 2:12.3:0 2:12.5:10.3:0.3:0 2:12.-.5:10 2:12.-.3:0 2:12.3:0 2:12.5:10.3:0.3:0 2:12.-`.split(
      `.`,
    ),
  G = (e, t, n = ``) => [
    `${e} ${t}`,
    `-`,
    `3:0 ${t}`,
    `3:0 ${t}`,
    e,
    `3:0`,
    `3:0 ${t}${n ? ` ${n}` : ``}`,
    `-`,
  ],
  ua = [
    ...la,
    ...la,
    `5:3 2:5`,
    `-`,
    `3:0`,
    `-`,
    `5:4 1:3`,
    `-`,
    `3:0`,
    `-`,
    `5:5 2:7`,
    `-`,
    `3:0`,
    `-`,
    `5:6 1:5`,
    `-`,
    `3:0`,
    `-`,
    ...G(`5:7`, `2:8`),
    ...G(`5:6`, `2:8`),
    `5:5 2:7`,
    `-`,
    `3:0`,
    `-`,
    `5:4 2:0 1:3`,
    `-`,
    `3:0`,
    `-`,
    ...G(`5:3`, `2:5`),
    ...G(`5:3`, `2:4`),
    ...G(`5:2`, `2:3`),
    ...G(`5:0`, `2:2`),
    ...G(`4:0`, `2:1`),
    ...G(`6:3`, `2:0`),
    `5:3 2:5`,
    `-`,
    `3:0`,
    `-`,
    `5:2 2:3`,
    `-`,
    `3:0`,
    `-`,
    ...G(`5:0`, `2:2`, `1:0`),
    ...G(`4:0`, `2:1`, `1:0`),
    ...G(`6:3`, `2:0`),
  ],
  da = [
    `G Am7`,
    `G/B G`,
    `G`,
    `G`,
    `Am7 G/B`,
    `G`,
    `G`,
    `C A7/C#`,
    `Dadd4 B7/D#`,
    `Em`,
    `Cm/Eb`,
    `Dadd4 A9/C#`,
    `C`,
    `Cm`,
    `G/B`,
    `A7`,
    `D7`,
    `G`,
    `C G/B`,
    `A7`,
    `D7`,
    `G`,
  ],
  fa = [
    `Em`,
    `Em`,
    `Em`,
    `Em`,
    `E5`,
    `E5`,
    `E5 G5@14`,
    `G5 E5@2`,
    `E5`,
    `E5`,
    `E5 G5@14`,
    `G5 E5@2`,
  ],
  pa = sa(
    vr([
      {
        ...N(
          `gymnopedie`,
          `Gymnopédie No. 1 picking`,
          Wi,
          2,
          3,
          t(`The melody over the alternating chords.`),
        ),
        melody: !0,
      },
      {
        ...N(
          `morning-mood`,
          `Morning Mood picking`,
          Gi,
          4,
          3,
          t(`The flute's call and answer over held chords.`),
        ),
        melody: !0,
      },
      {
        ...N(
          `swan-lake`,
          `Swan Lake picking`,
          Ki,
          4,
          4,
          t(`The oboe theme over a rocking accompaniment.`),
        ),
        melody: !0,
      },
      {
        ...N(`vivaldi-spring`, `Spring picking`, Yi, 4, 4, t(`The ritornello over the low E.`)),
        melody: !0,
      },
      {
        ...N(
          `rondo-alla-turca`,
          `Rondo alla Turca picking`,
          Zi,
          4,
          2,
          t(`The theme over the left hand's bass.`),
        ),
        melody: !0,
      },
      {
        ...N(
          `ode-to-joy`,
          `Ode to Joy picking`,
          ki,
          2,
          4,
          t(`The theme over the bass of the score.`),
        ),
        melody: !0,
      },
      {
        ...N(
          `jingle-bells`,
          `Jingle Bells picking`,
          Ni,
          4,
          4,
          t(`Melody and bass in first position.`),
        ),
        melody: !0,
        neck: `played`,
        sections: [{ from: 0, vibrato: !1 }],
      },
      {
        ...N(
          `silent-night`,
          `Silent Night picking`,
          Ri,
          2,
          3,
          t(`The theme over the bass of the score.`),
        ),
        melody: !0,
        neck: `played`,
      },
      {
        ...N(
          `moonlight-sonata`,
          `Moonlight Sonata picking`,
          zi,
          3,
          4,
          t(`The triplets over the bass, the melody from bar 5.`),
        ),
        melody: !0,
      },
      {
        ...N(`habanera`, `Habanera picking`, Bi, 4, 2, t(`The theme over the habanera bass.`)),
        melody: !0,
      },
      {
        ...N(
          `eine-kleine-nachtmusik`,
          `Eine kleine Nachtmusik picking`,
          Hi,
          2,
          4,
          t(`The opening theme and its answer.`),
        ),
        melody: !0,
      },
      {
        ...N(
          `minuet-in-g`,
          `Minuet in G picking`,
          Ui,
          2,
          3,
          t(`Melody and bass in first position.`),
        ),
        melody: !0,
      },
      {
        ...N(
          `hotel-california-riff`,
          `Hotel California picking`,
          cn,
          4,
          4,
          t(`The record's 12-string intro, note for note.`),
        ),
        technique: `pick`,
      },
      N(
        `im-yours-solo`,
        `I'm Yours picking`,
        ln,
        3,
        4,
        t(`Swung bass and chord tones, as written.`),
      ),
      N(
        `im-yours-solo-chuck`,
        `I'm Yours picking 2`,
        un,
        3,
        4,
        t(`The solo intro with a chuck on 2 and 4.`),
      ),
      {
        ...N(
          `hallelujah-pick`,
          `Hallelujah picking`,
          dn.G,
          3,
          2,
          t(`Bass, then the held top notes over the G string.`),
        ),
        byChord: dn,
      },
      N(
        `perfect-drone`,
        `Perfect drone`,
        [...F, ...F, ...F, ...an],
        3,
        4,
        t(`Ab and C on the G and B strings, a fill every 4th bar.`),
      ),
      N(
        `perfect-drone-bass`,
        `Perfect picking 2`,
        sn([...on(F), ...on(F), ...on(F), ...on(an)]),
        3,
        4,
        t(`The drone and fill with each chord's bass on beat 1.`),
      ),
      {
        ...N(
          `perfect-pick`,
          `Perfect picking`,
          nn,
          3,
          4,
          t(`Bass on 1, the B string and the open G on every beat.`),
        ),
        byChord: { D: [`-`, `-`, `-`, `-`, `-`, `-`, `B 4`, `-`, `-`, `-`, `-`, `-`] },
      },
      {
        ...N(
          `wonderwall-pick`,
          `Wonderwall picking`,
          [
            `D`,
            `-`,
            `D 6 5 4 3`,
            `-`,
            `D`,
            `-`,
            `6 5`,
            `U 3 2 1`,
            `D 6 5`,
            `U 4 3 2 1`,
            `D 6 5`,
            `-`,
            `D`,
            `-`,
            `6 5`,
            `U 3 2 1`,
          ],
          4,
          4,
          t(`The transcribed strokes, per chord.`),
        ),
        byChord: en,
        technique: `pick`,
      },
      {
        ...N(
          `good-riddance-pick`,
          `Good Riddance (Time of Your Life) picking`,
          P(Wt.join(` `)),
          4,
          4,
          t(`The recorded verse picking, per chord.`),
        ),
        byChord: {
          G5: P(`6 - 4 2 - 3 4 3`),
          Csus2: P(`5 - 5 2 - 3 5 3`),
          D5: P(`4 - 3 2 - 3 4 3:0`),
          Em: P(`6 - 3 2 - 3 4 -`),
          C: P(`5 - 3 2 - 3 4 3`),
        },
        technique: `pick`,
      },
      N(
        `cant-help-falling-pick`,
        `Can't Help Falling in Love picking`,
        fn,
        3,
        4,
        t(`A bass and a rise and fall over each chord, in triplets.`),
      ),
      N(
        `let-her-go-intro`,
        `Let Her Go picking`,
        pn,
        4,
        4,
        t(`Thumb bass and the chord in 16ths, as on the record.`),
      ),
      {
        ...N(
          `creep-intro`,
          `Creep picking`,
          mn,
          2,
          4,
          t(`The clean barre-chord arpeggio of the intro and verse.`),
        ),
        technique: `pick`,
      },
      {
        ...N(
          `wish-you-were-here-intro`,
          `Wish You Were Here picking`,
          hn,
          4,
          4,
          t(`The 12-string part: notes and quick strums over Em7 and G.`),
        ),
        technique: `pick`,
      },
      N(
        `country-roads-pick`,
        `Take Me Home, Country Roads picking`,
        gn,
        2,
        4,
        t(`Alternating bass with the B, G and high e strings answering.`),
      ),
      {
        ...N(
          `rising-sun-pick`,
          `House of the Rising Sun picking`,
          _n.Am,
          4,
          3,
          t(`Bass, up the chord with a quick pair, then back down.`),
        ),
        byChord: _n,
        technique: `pick`,
      },
      N(
        `shallow-intro`,
        `Shallow picking`,
        vn,
        2,
        4,
        t(`Fingerpicked chords with a held G5 and a Cadd9 arpeggio.`),
      ),
      N(
        `thinking-out-loud-pick`,
        `Thinking Out Loud picking`,
        On,
        2,
        4,
        t(`Chords on 1 and the "&" of 2, slaps on 2 and 4.`),
      ),
      {
        ...N(
          `photograph-riff`,
          `Photograph picking`,
          kn(`4:2`),
          2,
          4,
          t(`The same picked figure on every chord over its bass.`),
        ),
        byChord: { E: kn(`4:2`), 'C#m': kn(`5:4`), Bsus4: kn(`5:2`), Asus2: kn(`5:0`) },
      },
      {
        ...N(
          `tears-in-heaven-pick`,
          `Tears in Heaven picking`,
          An,
          4,
          4,
          t(`Alternating bass under chord pinches, as on the record.`),
        ),
        melody: !0,
      },
      N(
        `dont-look-back-pick`,
        `Don't Look Back in Anger picking`,
        jn,
        2,
        4,
        t(`Thumb, index, then middle and ring together, twice a bar.`),
      ),
      N(
        `wake-me-up-pick`,
        `Wake Me Up When September Ends picking`,
        Mn,
        2,
        4,
        t(`A walking bass under open strings, then pinched chords.`),
      ),
      {
        ...N(
          `sweet-home-alabama-riff`,
          `Sweet Home Alabama picking`,
          Fn,
          4,
          4,
          t(`The intro riff over D, Csus2 and G.`),
        ),
        technique: `pick`,
        sections: [
          { from: 2, separate: !0 },
          { from: 3 },
          { from: 4, separate: !0 },
          { from: 5 },
          { from: 10, separate: !0 },
          { from: 11 },
          { from: 12, separate: !0 },
          { from: 13 },
          { from: 16, separate: !0 },
        ],
      },
      {
        ...N(
          `sultans-of-swing-solo`,
          `Sultans of Swing picking`,
          o(Nn, Pn),
          4,
          4,
          t(`The outro solo's opening, bends and vibrato as the record plays them.`),
        ),
        neck: `played`,
        sections: [
          { from: 0, vibrato: !1 },
          { from: 50, vibrato: !1, position: 8 },
          { from: 64, vibrato: !1 },
          { from: 111, separate: !0, vibrato: !1, position: 5 },
          { from: 128, separate: !0, vibrato: !1, position: 6 },
          { from: 166, separate: !0, vibrato: !1, position: 5 },
          { from: 170, separate: !0, vibrato: !1, position: 3 },
          { from: 174, separate: !0, vibrato: !1, position: 5 },
          { from: 186, separate: !0, vibrato: !1, position: 3 },
          { from: 192, separate: !0, vibrato: !1, position: 7 },
          { from: 206, separate: !0, vibrato: !1, position: 6 },
          { from: 224, separate: !0, vibrato: !1, position: 8 },
          { from: 256, separate: !0, vibrato: !1, position: 10 },
          { from: 284, separate: !0, vibrato: !1, position: 9 },
        ],
      },
      {
        ...N(
          `seven-nation-army-riff`,
          `Seven Nation Army picking`,
          Zn,
          6,
          4,
          t(`The single-string riff twice, then the chorus chords.`),
        ),
        technique: `pick`,
        hits: !0,
        sections: [
          {
            from: 0,
            octave: 1,
            octaveReplacesBass: !0,
            record: !0,
            vibrato: !1,
            ...(Ln ? {} : { take: `hard` }),
          },
          { from: 96, octave: 0, record: `riff`, pan: -0.6 * Bn },
        ],
      },
      {
        ...N(
          `seven-nation-army-strum`,
          `Seven Nation Army strum`,
          Qn,
          6,
          4,
          t(`The build-up in 8ths, then the chorus twice.`),
        ),
        technique: `pick`,
        hits: !0,
        sections: [{ from: 0, record: `riff`, pan: -0.6 * Bn }],
      },
      {
        ...N(`seven-nation-army-lead-riff`, `Seven Nation Army lead (under the picking)`, nr, 6, 4),
        technique: `pick`,
      },
      {
        ...N(`seven-nation-army-lead`, `Seven Nation Army lead (under the strum)`, rr, 6, 4),
        technique: `pick`,
      },
      {
        ...N(
          `teen-spirit-pick`,
          `Smells Like Teen Spirit picking`,
          dr(ir, 64, 128),
          4,
          4,
          t(`The intro riff, then the two-note verse and pre-chorus.`),
        ),
        technique: `pick`,
        sections: [
          { from: 0, recordDrive: -0.2, record: !0, chuckVelocity: 0.2 },
          { from: 64, drive: 0.15, recordDrive: 0.6, record: `riff` },
          { from: 128, drive: -0.2, stop: !0 },
          { from: 250, drive: 0 },
        ],
      },
      {
        ...N(
          `teen-spirit-riff`,
          `Smells Like Teen Spirit strum`,
          dr(ar, 0, 192),
          4,
          4,
          t(`The chorus riff with its muted strokes, then the post-chorus.`),
        ),
        technique: `pick`,
        sections: [{ from: 0, drive: -0.45, recordDrive: 0, record: !0 }],
      },
      {
        ...N(
          `sweet-child-riff`,
          `Sweet Child O' Mine picking`,
          Cr,
          2,
          4,
          t(`The 8th-note intro high on the neck, then the open-chord verse.`),
        ),
        technique: `pick`,
        sections: [
          { from: 0, separate: !0, record: !0 },
          { from: 192, drive: -1, levelDb: 1.6 },
        ],
      },
      {
        ...N(
          `sweet-child-strum`,
          `Sweet Child O' Mine strum`,
          Dr,
          4,
          4,
          t(`The chorus: A5, C5 and D hits with muted strokes. Then the interlude on D, C and G.`),
        ),
        technique: `pick`,
        restBeats: 1,
        sections: [
          { from: 32, drive: -1 },
          { from: 64, drive: 0 },
          { from: 96, drive: -1 },
        ],
      },
      {
        ...N(
          `iris-pick`,
          `Iris picking`,
          Ir,
          4,
          3,
          t(`The verse in 6/8, a bass note under the D strings, twice.`),
        ),
        technique: `pick`,
      },
      {
        ...N(
          `only-exception-strum`,
          `The Only Exception strum`,
          Wr,
          3,
          3,
          t(`A ringing down, a soft down on 2, an up on its "&", a ghost down, an up.`),
        ),
        technique: `pick`,
        byChord: { E: Gr, 'F#7add11': Gr },
      },
      {
        ...N(
          `iris-strum`,
          `Iris strum`,
          Br,
          4,
          4,
          t(`The chorus twice on Bm, A and G, then the intro figure twice.`),
        ),
        technique: `pick`,
      },
      {
        ...N(
          `zombie-pick`,
          `Zombie picking`,
          Kr,
          4,
          4,
          t(`Clean 8th-note arpeggios across the open strings.`),
        ),
        technique: `pick`,
      },
      {
        ...N(
          `dust-in-the-wind-pick`,
          `Dust in the Wind picking`,
          qr,
          4,
          4,
          t(`A Travis roll: pinch, D and G strings, every beat.`),
        ),
        melody: !0,
      },
      N(
        `fast-car-riff`,
        `Fast Car picking`,
        Jr,
        2,
        4,
        t(`Open-string chords, then the high Em and Dadd4 shapes.`),
      ),
      {
        ...N(
          `here-comes-the-sun-riff`,
          `Here Comes the Sun picking`,
          Yr,
          2,
          4,
          t(`The capo-7 riff over D, G and A7.`),
        ),
        technique: `pick`,
      },
      N(
        `let-it-be-pick`,
        `Let It Be picking`,
        ti,
        2,
        4,
        t(`Thumb, G string, a pinch on the beat, with the bass walking down F, E, D to C.`),
      ),
      {
        ...N(
          `love-yourself-pick`,
          `Love Yourself picking`,
          ni,
          4,
          4,
          t(`Two-note shapes with a slap on 2 and 4.`),
        ),
        melody: !0,
      },
      {
        ...N(
          `fur-elise`,
          `Für Elise picking`,
          fi,
          2,
          3,
          t(`The melody on the high string over the broken chords.`),
        ),
        melody: !0,
      },
      {
        ...N(
          `brown-eyed-girl-riff`,
          `Brown Eyed Girl picking`,
          ri,
          2,
          4,
          t(`The intro riff in thirds up the neck, then the fills over the verse.`),
        ),
      },
      {
        ...N(
          `whats-up-pick`,
          `What's Up picking`,
          ii,
          4,
          4,
          t(`The electric's line over the intro and the first verse.`),
        ),
        technique: `pick`,
        sections: [{ from: 0, separate: !0 }],
      },
      {
        ...N(
          `landslide-pick`,
          `Landslide picking`,
          li,
          4,
          4,
          t(`The fingerpicked intro, then the chorus.`),
        ),
      },
      {
        ...N(
          `jolene-pick`,
          `Jolene picking`,
          ci,
          4,
          4,
          t(`The picked riff with its hammer-ons, then the verse.`),
        ),
      },
      {
        ...N(
          `river-flows-pick`,
          `River Flows in You picking`,
          ui,
          4,
          4,
          t(`The opening theme, the flowing main theme, then the climbing middle part.`),
        ),
        melody: !0,
      },
      {
        ...N(
          `rush-e`,
          `Rush E picking`,
          di,
          4,
          4,
          t(
            `The melody with the left hand under it: the E opening, the fast theme, the singing theme.`,
          ),
        ),
        melody: !0,
      },
      {
        ...N(
          `mountain-king`,
          `In the Hall of the Mountain King picking`,
          pi,
          2,
          4,
          t(`The rising theme over a marching bass.`),
        ),
        melody: !0,
      },
      {
        ...N(
          `bach-bourree`,
          `Bourrée in E minor picking`,
          gi,
          2,
          4,
          t(`Two voices: the melody over a walking bass.`),
        ),
        melody: !0,
      },
      N(
        `bach-cello-prelude`,
        `Cello Suite No. 1 Prelude picking`,
        _i,
        4,
        4,
        t(`The arpeggios over the open G.`),
      ),
      {
        ...N(
          `canon-in-d`,
          `Canon in D picking`,
          vi,
          2,
          4,
          t(`The violins' theme over the ground bass.`),
        ),
        melody: !0,
      },
      {
        ...N(`greensleeves`, `Greensleeves picking`, yi, 4, 3, t(`The tune with a bass, in 6/8.`)),
        melody: !0,
      },
      {
        ...N(`lagrima`, `Lágrima picking`, bi, 2, 3, t(`The melody in tenths over the open B.`)),
        melody: !0,
      },
      {
        ...N(
          `romanza`,
          `Romanza picking`,
          xi,
          3,
          3,
          t(`The tune on the top string over triplet arpeggios: the minor half, then the major.`),
        ),
        melody: !0,
      },
      {
        ...N(
          `autumn-leaves`,
          `Autumn Leaves picking`,
          Ci,
          4,
          4,
          t(`The whole tune over a thumb-picked bass, from the first theme to the last line.`),
        ),
        melody: !0,
      },
      {
        ...N(
          `passacaglia`,
          `Passacaglia picking`,
          Si,
          4,
          4,
          t(
            `The theme in thirds over the falling bass, then two variations: broken chords over a walking bass, and the hands swapped.`,
          ),
        ),
        melody: !0,
      },
      {
        ...N(
          `bach-toccata`,
          `Toccata and Fugue in D minor picking`,
          wi,
          4,
          4,
          t(`The three runs, the pedal D and the chord.`),
        ),
        melody: !0,
      },
      {
        ...N(
          `stairway-intro`,
          `Stairway to Heaven picking`,
          yn,
          2,
          4,
          t(`The fingerpicked arpeggio over the falling bass.`),
        ),
        melody: !0,
      },
      N(
        `hey-there-delilah-pick`,
        `Hey There Delilah picking`,
        xn,
        2,
        4,
        t(`Bass on the beat, a pair of strings on the "&".`),
      ),
      {
        ...N(
          `nothing-else-matters-intro`,
          `Nothing Else Matters picking`,
          wn,
          4,
          3,
          t(`The whole intro: arpeggio, melody lick, fills and harmonics.`),
        ),
        melody: !0,
      },
      {
        ...N(
          `yellow-pick`,
          `Yellow picking`,
          Dn(`6:7`, `3:8`, `2:0 1:0`),
          2,
          4,
          t(`Thumb, index and a pinch, in the record's tuning.`),
        ),
        byChord: {
          B: Dn(`6:7`, `3:8`, `2:0 1:0`),
          'F#6': Dn(`6:2`, `3:3`, `2:2 1:0`),
          Emaj7: Dn(`6:0`, `3:1`, `2:0 1:0`),
        },
      },
      {
        ...N(
          `stand-by-me-riff`,
          `Stand By Me picking`,
          Qi,
          2,
          4,
          t(`The bass riff on the low strings between chord strokes.`),
        ),
        technique: `pick`,
      },
      {
        ...N(
          `come-as-you-are-riff`,
          `Come As You Are picking`,
          $i,
          2,
          4,
          t(`The low-string riff twice, then the refrain's chords.`),
        ),
        technique: `pick`,
      },
      {
        ...N(
          `come-as-you-are-chorus`,
          `Come As You Are strum`,
          ea,
          2,
          4,
          t(`The pre-chorus chords, then the chorus.`),
        ),
        technique: `pick`,
      },
      {
        ...N(
          `enter-sandman-intro`,
          `Enter Sandman picking`,
          aa,
          4,
          4,
          t(`The clean opening, then the main riff.`),
        ),
        technique: `pick`,
        sections: [
          { from: 0, drive: -0.8, recordDrive: -2, record: !0 },
          {
            from: 64,
            separate: !0,
            drive: -0.6,
            recordDrive: 0,
            record: `riff`,
            vibrato: { delaySec: 0.12, onsetSec: 0.15 },
          },
        ],
      },
      {
        ...N(
          `blackbird-pick`,
          `Blackbird picking`,
          ua,
          4,
          2,
          t(`The opening and first verse, with the moving bass and treble parts.`),
        ),
        melody: !0,
      },
      ...O.flatMap((e) => e.picks),
    ]),
  ),
  ma = {
    C: { root: `C`, quality: `maj`, frets: [null, 3, 2, 0, 1, 0] },
    Em: { root: `E`, quality: `min`, frets: [0, 2, 2, 0, 0, 0], fingers: [0, 1, 2, 0, 0, 0] },
    Am: { root: `A`, quality: `min`, frets: [null, 0, 2, 2, 1, 0] },
    'Am/G': { root: `A`, quality: `min`, frets: [3, null, 2, 2, 1, 0] },
    F: {
      root: `F`,
      quality: `maj`,
      frets: [null, null, 3, 2, 1, 1],
      fingers: [null, null, 3, 2, 1, 1],
      barre: { fret: 1, from: 4, to: 5 },
    },
    G7: { root: `G`, quality: `7`, frets: [3, 2, 0, 0, 0, 1] },
    G: { root: `G`, quality: `maj`, frets: [3, 2, 0, 0, 0, 3], fingers: [3, 2, 0, 0, 0, 4] },
    Dm: { root: `D`, quality: `min`, frets: [null, null, 0, 2, 3, 1] },
  },
  ha = {
    Am: { root: `A`, quality: `min`, frets: [null, 0, 2, 2, 1, 0] },
    Fmaj7: {
      root: `F`,
      quality: `maj7`,
      frets: [1, null, 3, 2, 1, 0],
      fingers: [1, null, 3, 2, 1, 0],
    },
    G: { root: `G`, quality: `maj`, frets: [3, 2, 0, 0, 0, 3] },
    Em: { root: `E`, quality: `min`, frets: [0, 2, 2, 0, 0, 0], fingers: [0, 1, 2, 0, 0, 0] },
  },
  ga = {
    G: { root: `G`, quality: `maj`, frets: [3, 5, 5, 4, 3, 3] },
    B: { root: `B`, quality: `maj`, frets: [7, 9, 9, 8, 7, 7] },
    C: { root: `C`, quality: `maj`, frets: [8, 10, 10, 9, 8, 8] },
    Cm: { root: `C`, quality: `min`, frets: [8, 10, 10, 8, 8, 8] },
  },
  _a = {
    Am: { root: `A`, quality: `min`, frets: [null, 0, 2, 2, 1, 0] },
    C: { root: `C`, quality: `maj`, frets: [null, 3, 2, 0, 1, 0] },
    D: { root: `D`, quality: `maj`, frets: [null, null, 0, 2, 3, 2] },
    F: {
      root: `F`,
      quality: `maj`,
      frets: [null, null, 3, 2, 1, 1],
      fingers: [null, null, 3, 2, 1, 1],
      barre: { fret: 1, from: 4, to: 5 },
    },
    E: { root: `E`, quality: `maj`, frets: [0, 2, 2, 1, 0, 0] },
  },
  va = {
    Em7: { root: `E`, quality: `m7`, frets: [0, 2, 2, 0, 3, 0] },
    'D/F#': {
      root: `D`,
      quality: `maj`,
      frets: [2, null, 0, 2, 3, 2],
      fingers: [null, null, 0, 1, 3, 2],
    },
    G: { root: `G`, quality: `maj`, frets: [3, 2, 0, 0, 3, 3] },
    C: { root: `C`, quality: `maj`, frets: [null, 3, 2, 0, 1, 0] },
    D: { root: `D`, quality: `maj`, frets: [null, null, 0, 2, 3, 2] },
  },
  ya = {
    E: { root: `E`, quality: `maj`, frets: [0, 2, 2, 1, null, null] },
    'C#m': { root: `C#`, quality: `min`, frets: [null, 4, 6, 6, 5, null] },
    Bsus4: { root: `B`, quality: `sus4`, frets: [null, 2, 2, 4, null, null] },
    Asus2: {
      root: `A`,
      quality: `sus2`,
      frets: [null, 0, 2, 2, 0, null],
      fingers: [null, null, 2, 3, null, null],
    },
  },
  ba = {
    A: { root: `A`, quality: `maj`, frets: [null, 0, 2, 2, 2, null] },
    'E/G#': { root: `E`, quality: `maj`, frets: [4, null, 2, 4, 5, null] },
    'F#m': { root: `F#`, quality: `min`, frets: [2, 4, 4, 2, 2, null] },
    'F#m/E': {
      root: `F#`,
      quality: `m7`,
      frets: [0, 4, 4, 2, 2, null],
      fingers: [null, 3, 4, 1, 1, null],
      barre: { fret: 2, from: 3, to: 4 },
    },
    'D/F#': { root: `D`, quality: `maj`, frets: [2, null, 0, 2, 3, null] },
    E7sus4: { root: `E`, quality: `sus4`, frets: [0, 2, 0, 2, 3, null] },
    E7: { root: `E`, quality: `7`, frets: [0, 2, 0, 1, 3, null] },
  },
  xa = {
    C: { root: `C`, quality: `maj`, frets: [null, 3, 2, 0, 1, 0] },
    G: { root: `G`, quality: `maj`, frets: [3, 2, 0, 0, 0, 3], fingers: [3, 2, 0, 0, 0, 4] },
    Am: { root: `A`, quality: `min`, frets: [null, 0, 2, 2, 1, 0] },
    E: { root: `E`, quality: `maj`, frets: [0, 2, 2, 1, 0, 0] },
    F: { root: `F`, quality: `maj`, frets: [1, 3, 3, 2, 1, 1] },
  },
  Sa = {
    G5: {
      root: `G`,
      quality: `5`,
      frets: [null, null, 5, 0, 3, null],
      fingers: [null, null, 4, 0, 2, null],
    },
    'G5/F#': {
      root: `G`,
      quality: `maj7`,
      frets: [null, null, 4, 0, 3, null],
      fingers: [null, null, 3, 0, 2, null],
    },
    Em7: { root: `E`, quality: `m7`, frets: [null, null, 2, 0, 3, null] },
    'G5/D': {
      root: `G`,
      quality: `5`,
      frets: [null, null, 0, 0, 3, null],
      fingers: [null, null, 0, 0, 2, null],
    },
    C: {
      root: `C`,
      quality: `maj`,
      frets: [null, 3, 5, 5, 5, null],
      fingers: [null, 1, 3, 3, 3, null],
      barre: { fret: 5, from: 2, to: 4 },
    },
    Cm: { root: `C`, quality: `min`, frets: [null, 3, 5, 5, 4, null] },
    G: { root: `G`, quality: `5`, frets: [3, null, 0, 0, 3, null] },
  },
  Ca = {
    B: {
      root: `B`,
      quality: `maj`,
      frets: [7, 9, 7, 8, 0, 0],
      fingers: [1, 3, 1, 2, 0, 0],
      barre: { fret: 7, from: 0, to: 2 },
    },
    'F#6': { root: `F#`, quality: `maj`, frets: [2, 4, 4, 3, 2, 0] },
    Emaj7: { root: `E`, quality: `maj7`, frets: [0, 2, 0, 1, 0, 0] },
  },
  wa = {
    C: { root: `C`, quality: `maj`, frets: [null, 3, 2, 0, 1, 0] },
    'G/B': {
      root: `G`,
      quality: `maj`,
      frets: [null, 2, 0, 0, 3, null],
      fingers: [null, 2, 0, 0, 3, null],
    },
    Am: { root: `A`, quality: `min`, frets: [null, 0, 2, 2, 1, 0] },
    G: { root: `G`, quality: `maj`, frets: [3, 2, 0, 0, 0, 3] },
    Dm7: { root: `D`, quality: `m7`, frets: [null, null, 0, 2, 1, 1] },
  },
  Ta = {
    D: { root: `D`, quality: `maj`, frets: [null, null, 0, 2, 3, 2] },
    G: { root: `G`, quality: `maj`, frets: [3, 2, 0, 0, 0, 3] },
    A7: { root: `A`, quality: `7`, frets: [null, 0, 2, 0, 2, 0] },
  },
  Ea = {
    C: { root: `C`, quality: `maj`, frets: [null, 3, 2, 0, 1, 0] },
    G: { root: `G`, quality: `maj`, frets: [3, 2, 0, 0, 0, 3], fingers: [3, 2, 0, 0, 0, 4] },
    Am: { root: `A`, quality: `min`, frets: [null, 0, 2, 2, 1, 0] },
    Fmaj7: { root: `F`, quality: `maj7`, frets: [null, null, 3, 2, 1, 0] },
    F: {
      root: `F`,
      quality: `maj`,
      frets: [null, null, 3, 2, 1, 1],
      fingers: [null, null, 3, 2, 1, 1],
      barre: { fret: 1, from: 4, to: 5 },
    },
  },
  Da = {
    D: { root: `D`, quality: `maj`, frets: [null, 5, 4, 2, 3, 2] },
    A: { root: `A`, quality: `maj`, frets: [null, 0, 2, 2, 2, 0] },
    Bm: { root: `B`, quality: `min`, frets: [null, 2, 4, 4, 3, 2] },
    'F#m': { root: `F#`, quality: `min`, frets: [2, 4, 4, 2, 2, 2] },
    G: { root: `G`, quality: `maj`, frets: [3, 2, 0, 0, 0, 3] },
  },
  Oa = (e, t) => ({
    root: t,
    quality: `maj`,
    frets: [null, e, e + 2, e + 2, e + 2, null],
    fingers: [null, 1, 3, 3, 3, null],
    barre: { fret: e + 2, from: 2, to: 4 },
  }),
  ka = ((a(`thick`, 0, 100) ?? 50) - 50) * 0.12,
  Aa = Ln
    ? {
        curveDb: [
          -12.86, -5.89, -13.53, -2.61, -4.26, -11.04, -14.12, -11.57, -17.1, -12.97, -11.52,
          -18.29, -14.77, -8.68, -12.19, -4.79, -8, -8, -8,
        ],
        lowDb: [-3.67, -4.66, -9.32, -16.73, -30.73],
        levelDb: 9.04,
      }
    : {
        curveDb: [
          -5.19, 6, -11.93, 1.9, -1.43, -13.33, -9.65, -11.13, -18.18, -16.02, -14.55, -21, -21.74,
          -14.31, -21, -17.64, -12, -10, -4,
        ],
        lowDb: [5.42, 1.02, -4.46, -7.73, -21.73],
        levelDb: 4.74,
      },
  ja = {
    record: {
      guitarTone: 0.2,
      extraDriveDb: [0, 0],
      atDrive: 0.12,
      highCutHz: 2e4,
      curveDb: Aa.curveDb.map((e, t) => e + (t === 0 ? ka : t === 1 ? ka / 2 : 0)),
      lowDb: Aa.lowDb.map((e) => e + ka),
      ambience: 1,
      levelDb: Aa.levelDb,
    },
    records: {
      riff: {
        guitarTone: 1,
        extraDriveDb: [0, 0],
        atDrive: 0.12,
        highCutHz: 2e4,
        curveDb: [
          -7.41, -0.64, -11.48, -11.11, -8.89, -9.96, -8.39, -10.57, -10.19, -5.68, -4.96, -11.13,
          -2.6, -0.37, -0.37, -0.37, -0.37, -0.37, -0.37,
        ],
        ambience: 1,
        levelDb: 4.88,
      },
    },
  },
  Ma = {
    E5: { ...Oa(7, `E`), quality: `5`, light: [4] },
    C5: { ...Oa(3, `C`), quality: `5`, light: [4] },
    B5: { ...Oa(2, `B`), quality: `5`, light: [4] },
    G5: {
      root: `G`,
      quality: `5`,
      frets: [3, 5, null, null, null, null],
      fingers: [1, 3, null, null, null, null],
    },
    A5: {
      root: `A`,
      quality: `5`,
      frets: [5, 7, 7, null, null, null],
      fingers: [1, 3, 4, null, null, null],
    },
    A: {
      root: `A`,
      quality: `maj`,
      frets: [5, 7, 7, 6, null, null],
      fingers: [1, 3, 4, 2, null, null],
    },
    G: Oa(10, `G`),
    C: Oa(3, `C`),
    B: Oa(2, `B`),
  },
  Na = {
    instrument: `electric`,
    preset: `crunch`,
    guitar: `lp-bridge`,
    amp: { gain: Rn, tone: 0.55, level: zn },
    eq: { low: 2, mid: 1, high: 0 },
    delay: { mix: 0, timeMs: 300, feedback: 0.2 },
    reverb: { mix: 0.035, type: `room` },
    pan: Bn,
    voicings: Ma,
  },
  Pa = `C5+G5+C6+E6 - - - - - - B4+G5+B5+D6 - - - - - - - - C5+E5+A5+C6 - - - - - - A4+F5+A5+C6 - - - - - - - -`,
  Fa = [
    `. - G5+E5 - A5+F5 - E5+C5 - - - - - - - - -`,
    `E5+C5 - - - G4+D4 - A4+F4 - - - - - - - - -`,
    `. - G5+E5 - A5+F5 - E5+C5 - - - - - - - - -`,
    `E5+C5 - - - G4+D4 - F5+C5 - - - - - E4+C4 D4+B3 C4+A3 C4+A3`,
    Pa,
    Pa,
  ].join(` `),
  Ia = [
    `E4+C5+E5+A3 - - - - - - - E4+C5+E5+G#3 - - - - - - -`,
    `E4+A4+C5+G3 - - - - - - - D4+A4+C5+F#3 - - - - - . -`,
    `C4+A4+C5+F3 - - - - - - - - - - - - - - -`,
    `G4+B4+D5+A3 - A4+C5+E5+A3 - - - - - - - - - . - - -`,
  ].join(` `),
  La = {
    C: { root: `C`, quality: `maj`, frets: [null, 3, 2, 0, 1, 0] },
    Dm: { root: `D`, quality: `min`, frets: [null, null, 0, 2, 3, 1] },
    Am: { root: `A`, quality: `min`, frets: [null, 0, 2, 2, 1, 0] },
    G: { root: `G`, quality: `maj`, frets: [3, 2, 0, 0, 0, 3] },
    F: { root: `F`, quality: `maj`, frets: [1, 3, 3, 2, 1, 1] },
  },
  Ra = {
    F5: {
      root: `F`,
      quality: `5`,
      frets: [1, 3, 3, null, null, null],
      fingers: [1, 3, 3, null, null, null],
      barre: { fret: 3, from: 1, to: 2 },
    },
    Bb5: {
      root: `Bb`,
      quality: `5`,
      frets: [null, 1, 3, 3, 3, null],
      fingers: [null, 1, 3, 3, 3, null],
      barre: { fret: 3, from: 2, to: 4 },
    },
    Ab5: {
      root: `Ab`,
      quality: `5`,
      frets: [4, 6, 6, null, null, null],
      fingers: [1, 3, 3, null, null, null],
      barre: { fret: 6, from: 1, to: 2 },
    },
    Db5: {
      root: `Db`,
      quality: `5`,
      frets: [null, 4, 6, 6, 6, null],
      fingers: [null, 1, 3, 3, 3, null],
      barre: { fret: 6, from: 2, to: 4 },
    },
    'F5/C': {
      root: `F`,
      quality: `5`,
      bass: `C`,
      frets: [null, null, null, 5, 6, null],
      fingers: [null, null, null, 1, 2, null],
    },
    'F#5': {
      root: `F#`,
      quality: `5`,
      frets: [2, 4, 4, null, null, null],
      fingers: [1, 3, 3, null, null, null],
      barre: { fret: 4, from: 1, to: 2 },
    },
    A5: {
      root: `A`,
      quality: `5`,
      frets: [5, 7, 7, null, null, null],
      fingers: [1, 3, 3, null, null, null],
      barre: { fret: 7, from: 1, to: 2 },
    },
  },
  za = {
    Bb5: {
      root: `Bb`,
      quality: `5`,
      frets: [6, 8, 8, null, null, null],
      fingers: [1, 3, 3, null, null, null],
      barre: { fret: 8, from: 1, to: 2 },
    },
  },
  Ba = { mix: 0.3, timeMs: 320, feedback: 0.3 },
  Va = {
    D: { root: `D`, quality: `maj`, frets: [null, null, 0, 2, 3, 2] },
    C: { root: `C`, quality: `maj`, frets: [null, 3, 2, 0, 1, 0] },
    G: { root: `G`, quality: `maj`, frets: [3, 2, 0, 0, 3, null] },
    A5: { root: `A`, quality: `5`, frets: [null, 0, 2, 2, null, null] },
    C5: {
      root: `C`,
      quality: `5`,
      frets: [null, 3, 5, 5, null, null],
      fingers: [null, 1, 3, 4, null, null],
    },
  },
  Ha = {
    Em: {
      root: `E`,
      quality: `min`,
      frets: [0, null, null, 0, 0, 0],
      fingers: [0, null, null, 0, 0, 0],
    },
    Am: {
      root: `A`,
      quality: `min`,
      frets: [null, 0, null, 5, 5, 5],
      fingers: [null, 0, null, 1, 1, 1],
      barre: { fret: 5, from: 3, to: 5 },
    },
    B7: {
      root: `B`,
      quality: `7`,
      frets: [7, null, null, 8, 7, 7],
      fingers: [1, null, null, 2, 1, 1],
      barre: { fret: 7, from: 0, to: 5 },
    },
    'B7/D#': {
      root: `B`,
      quality: `7`,
      bass: `D#`,
      frets: [null, null, 1, 2, 0, 2],
      fingers: [null, null, 1, 2, 0, 3],
    },
    E: {
      root: `E`,
      quality: `maj`,
      frets: [0, null, null, 1, 0, 0],
      fingers: [0, null, null, 1, 0, 0],
    },
    'B7/A': {
      root: `B`,
      quality: `7`,
      bass: `A`,
      frets: [null, 0, 4, 2, 4, 0],
      fingers: [null, 0, 3, 1, 4, 0],
    },
    A: {
      root: `A`,
      quality: `maj`,
      frets: [null, 0, null, 6, 5, 5],
      fingers: [null, 0, null, 2, 1, 1],
      barre: { fret: 5, from: 4, to: 5 },
    },
  },
  Ua = {
    root: `B`,
    quality: `7`,
    frets: [null, 2, null, 2, 0, 2],
    fingers: [null, 1, null, 2, 0, 3],
  },
  Wa = {
    root: `B`,
    quality: `7`,
    frets: [null, 2, null, 4, 4, 4],
    fingers: [null, 1, null, 2, 3, 4],
  },
  Ga = {
    root: `E`,
    quality: `maj`,
    frets: [0, null, null, 9, 9, null],
    fingers: [0, null, null, 2, 3, null],
  },
  Ka = {
    root: `E`,
    quality: `maj`,
    frets: [0, null, null, 9, 9, null],
    fingers: [0, null, null, 1, 1, null],
    barre: { fret: 9, from: 3, to: 4 },
  },
  qa = {
    Em: {
      root: `E`,
      quality: `min`,
      frets: [0, null, null, 0, 0, 0],
      fingers: [0, null, null, 0, 0, 0],
    },
    Am: {
      root: `A`,
      quality: `min`,
      frets: [null, 0, null, 2, 1, null],
      fingers: [null, 0, null, 2, 1, null],
    },
    D: {
      root: `D`,
      quality: `maj`,
      frets: [null, 5, 4, 2, 3, null],
      fingers: [null, 4, 3, 1, 2, null],
    },
    G: {
      root: `G`,
      quality: `maj`,
      frets: [3, null, null, 0, 0, null],
      fingers: [2, null, null, 0, 0, null],
    },
    C: {
      root: `C`,
      quality: `maj`,
      frets: [null, 3, 2, 0, null, null],
      fingers: [null, 3, 2, 0, null, null],
    },
    'F#dim': {
      root: `F#`,
      quality: `min`,
      frets: [2, null, 4, 2, null, null],
      fingers: [1, null, 4, 2, null, null],
    },
    B7: {
      root: `B`,
      quality: `7`,
      frets: [null, 2, 1, 2, 0, null],
      fingers: [null, 2, 1, 3, 0, null],
    },
  },
  Ja = {
    root: `B`,
    quality: `7`,
    frets: [7, 6, 4, null, 0, null],
    fingers: [3, 2, 1, null, 0, null],
  },
  Ya = {
    root: `B`,
    quality: `7`,
    frets: [2, 2, 1, null, null, null],
    fingers: [2, 3, 1, null, null, null],
  },
  Xa = {
    root: `C`,
    quality: `maj`,
    frets: [null, null, 2, 0, null, null],
    fingers: [null, null, 2, 0, null, null],
  },
  Za = {
    root: `F#`,
    quality: `min`,
    frets: [null, null, null, null, null, 2],
    fingers: [null, null, null, null, null, 1],
  },
  Qa = {
    root: `D`,
    quality: `maj`,
    bass: `F#`,
    frets: [2, 0, 0, null, 3, 2],
    fingers: [1, 0, 0, null, 4, 2],
  },
  $a = {
    Am: { root: `A`, quality: `min`, frets: [0, 0, 2, 2, 1, 0], fingers: [0, 0, 2, 3, 1, 0] },
    D: { root: `D`, quality: `maj`, frets: [null, 0, 0, 2, 3, 2], fingers: [null, 0, 0, 1, 3, 2] },
    G: { root: `G`, quality: `maj`, frets: [3, 2, 0, 0, 0, 3], fingers: [2, 1, 0, 0, 0, 3] },
    C: {
      root: `C`,
      quality: `maj`,
      frets: [3, 3, 2, 0, 1, 0],
      fingers: [3, 3, 2, 0, 1, 0],
      barre: { fret: 3, from: 0, to: 1 },
    },
    'F#dim': {
      root: `F#`,
      quality: `min`,
      frets: [2, 3, 4, 2, null, null],
      fingers: [1, 2, 3, 1, null, null],
      barre: { fret: 2, from: 0, to: 3 },
    },
    B7: { root: `B`, quality: `7`, frets: [2, 2, 1, 2, 0, null], fingers: [2, 3, 1, 4, 0, null] },
    Em: { root: `E`, quality: `min`, frets: [0, 2, 2, 0, 0, 0], fingers: [0, 2, 3, 0, 0, 0] },
    D7: { root: `D`, quality: `7`, frets: [null, 0, 0, 2, 1, 2], fingers: [null, 0, 0, 2, 1, 3] },
    'B7/A': {
      root: `B`,
      quality: `7`,
      bass: `A`,
      frets: [null, 0, 1, null, 2, null],
      fingers: [null, 0, 1, null, 2, null],
    },
    'Em/D#': {
      root: `E`,
      quality: `min`,
      bass: `D#`,
      frets: [null, null, 1, 0, 0, null],
      fingers: [null, null, 1, 0, 0, null],
    },
    'Em/D': {
      root: `E`,
      quality: `min`,
      bass: `D`,
      frets: [null, null, 0, 0, 0, null],
      fingers: [null, null, 0, 0, 0, null],
    },
    'Em/C#': {
      root: `E`,
      quality: `min`,
      bass: `C#`,
      frets: [null, 4, null, 0, 0, null],
      fingers: [null, 3, null, 0, 0, null],
    },
  },
  eo = {
    root: `B`,
    quality: `7`,
    frets: [null, 2, 4, 2, null, null],
    fingers: [null, 2, 4, 3, null, null],
  },
  to = {
    root: `B`,
    quality: `7`,
    frets: [2, 2, 4, 2, null, null],
    fingers: [1, 1, 3, 1, null, null],
    barre: { fret: 2, from: 0, to: 3 },
  },
  no = {
    root: `F#`,
    quality: `min`,
    frets: [2, null, 1, 2, 1, null],
    fingers: [2, null, 1, 3, 1, null],
    barre: { fret: 1, from: 2, to: 4 },
  },
  ro = {
    root: `E`,
    quality: `min`,
    frets: [null, null, 2, 0, 0, null],
    fingers: [null, null, 2, 0, 0, null],
  },
  io = {
    Cmaj7: { root: `C`, quality: `maj7`, frets: [null, 3, 2, 0, 0, 0] },
    G5: {
      root: `G`,
      quality: `5`,
      frets: [3, null, 0, 0, 3, null],
      fingers: [2, null, 0, 0, 3, null],
    },
    Em: { root: `E`, quality: `min`, frets: [null, 7, null, 0, 8, null] },
    Dadd4: { root: `D`, quality: `maj`, frets: [null, 5, null, 0, 7, null] },
  },
  ao = {
    Em: { root: `E`, quality: `min`, frets: [0, 2, 2, 0, 0, 0], fingers: [0, 1, 2, 0, 0, 0] },
    'D6add9/F#': {
      root: `D`,
      quality: `add9`,
      frets: [2, 0, 0, 2, 0, 0],
      fingers: [1, 0, 0, 2, 0, 0],
    },
  },
  oo = {
    D: { root: `D`, quality: `maj`, frets: [null, null, 0, 2, 3, 2] },
    A7: { root: `A`, quality: `7`, frets: [null, 0, 2, 0, 2, 0] },
    A: { root: `A`, quality: `maj`, frets: [null, 0, 2, 2, 2, 0] },
    'F#7': { root: `F#`, quality: `7`, frets: [2, 4, 2, 3, 2, 2] },
    Bm: { root: `B`, quality: `min`, frets: [null, 2, 4, 4, 3, 2] },
  },
  so = {
    Dm: { root: `D`, quality: `min`, frets: [null, null, 0, 2, 3, 1] },
    Bb: {
      root: `Bb`,
      quality: `maj`,
      frets: [null, 1, 3, 3, 3, 1],
      fingers: [null, 1, 3, 3, 3, 1],
      barre: { fret: 1, from: 1, to: 5 },
    },
    C: { root: `C`, quality: `maj`, frets: [null, 3, 2, 0, 1, 0] },
    'Dm/A': {
      root: `D`,
      quality: `min`,
      bass: `A`,
      frets: [null, null, 7, 7, 6, null],
      fingers: [null, null, 2, 3, 1, null],
    },
    'C/G': {
      root: `C`,
      quality: `maj`,
      bass: `G`,
      frets: [null, null, 5, 5, 5, null],
      fingers: [null, null, 1, 1, 1, null],
      barre: { fret: 5, from: 2, to: 4 },
    },
    'Bb/F': {
      root: `Bb`,
      quality: `maj`,
      bass: `F`,
      frets: [null, null, 3, 3, 3, null],
      fingers: [null, null, 1, 1, 1, null],
      barre: { fret: 3, from: 2, to: 4 },
    },
    'F/A': {
      root: `F`,
      quality: `maj`,
      bass: `A`,
      frets: [null, null, 7, 5, 6, null],
      fingers: [null, null, 3, 1, 2, null],
    },
  },
  co = {
    root: `C`,
    quality: `maj`,
    frets: [null, 7, null, 5, null, null],
    fingers: [null, 3, null, 1, null, null],
  },
  lo = {
    G: { root: `G`, quality: `maj`, frets: [3, 2, 0, 0, 0, 3] },
    C: { root: `C`, quality: `maj`, frets: [null, 3, 2, 0, 1, 0] },
    A7: { root: `A`, quality: `7`, frets: [null, 0, 2, 0, 2, 0] },
    D7: { root: `D`, quality: `7`, frets: [null, null, 0, 2, 1, 2] },
  },
  uo = {
    ...lo,
    G: { root: `G`, quality: `maj`, frets: [3, 2, 0, 0, 0, 3], fingers: [3, 2, 0, 0, 0, 4] },
  },
  fo = {
    D: {
      root: `D`,
      quality: `maj`,
      frets: [null, null, 0, 7, 7, 5],
      fingers: [null, null, 0, 2, 3, 1],
    },
    D7: {
      root: `D`,
      quality: `7`,
      frets: [null, null, 0, 7, 7, 8],
      fingers: [null, null, 0, 2, 3, 4],
    },
    G: {
      root: `G`,
      quality: `maj`,
      frets: [null, null, 5, 7, 8, 7],
      fingers: [null, null, 1, 2, 4, 3],
    },
  },
  po = { G: { root: `G`, quality: `maj`, frets: [3, 2, 0, 0, 0, 3], fingers: [2, 1, 0, 0, 0, 4] } },
  mo = {
    G: { root: `G`, quality: `maj`, frets: [3, 2, 0, 0, 3, 3] },
    'G/B': {
      root: `G`,
      quality: `maj`,
      frets: [null, 2, 0, 0, 3, 3],
      fingers: [null, 1, 0, 0, 3, 4],
    },
    C: { root: `C`, quality: `maj`, frets: [null, 3, 2, 0, 1, 0] },
    Am: { root: `A`, quality: `min`, frets: [null, 0, 2, 2, 1, 0] },
    D: { root: `D`, quality: `maj`, frets: [null, null, 0, 2, 3, 2] },
  },
  ho = {
    A: { root: `A`, quality: `maj`, frets: [null, 0, 2, 2, 2, 0], fingers: [null, 0, 1, 2, 3, 0] },
    'F#m': { root: `F#`, quality: `min`, frets: [2, 4, 4, 2, 2, 2] },
    D: { root: `D`, quality: `maj`, frets: [null, null, 0, 2, 3, 2] },
    E: { root: `E`, quality: `maj`, frets: [0, 2, 2, 1, 0, 0] },
  },
  go = {
    G: { root: `G`, quality: `maj`, frets: [3, 2, 0, 0, 0, 3], fingers: [2, 1, 0, 0, 0, 3] },
    Em: { root: `E`, quality: `min`, frets: [0, 2, 2, 0, 0, 0], fingers: [0, 1, 2, 0, 0, 0] },
    C: { root: `C`, quality: `maj`, frets: [null, 3, 2, 0, 1, 0] },
    D: { root: `D`, quality: `maj`, frets: [null, null, 0, 2, 3, 2] },
  },
  _o = {
    G: {
      root: `G`,
      quality: `maj`,
      frets: [3, null, null, 0, 0, null],
      fingers: [3, null, null, 0, 0, null],
    },
    Am7: {
      root: `A`,
      quality: `m7`,
      frets: [null, 0, null, 0, 1, null],
      fingers: [null, 0, null, 0, 1, null],
    },
    'G/B': {
      root: `G`,
      quality: `maj`,
      bass: `B`,
      frets: [null, 2, null, 0, 3, null],
      fingers: [null, 1, null, 0, 3, null],
    },
    C: {
      root: `C`,
      quality: `maj`,
      frets: [null, 3, null, 0, 5, null],
      fingers: [null, 1, null, 0, 3, null],
    },
    'A7/C#': {
      root: `A`,
      quality: `7`,
      bass: `C#`,
      frets: [null, 4, null, 0, null, 3],
      fingers: [null, 2, null, 0, null, 1],
    },
    Dadd4: {
      root: `D`,
      quality: `maj`,
      frets: [null, 5, null, 0, 7, null],
      fingers: [null, 1, null, 0, 3, null],
    },
    'B7/D#': {
      root: `B`,
      quality: `7`,
      bass: `D#`,
      frets: [null, 6, null, 0, null, 5],
      fingers: [null, 2, null, 0, null, 1],
    },
    Em: {
      root: `E`,
      quality: `min`,
      frets: [null, 7, null, 0, 8, null],
      fingers: [null, 1, null, 0, 2, null],
    },
    'Cm/Eb': {
      root: `C`,
      quality: `min`,
      bass: `Eb`,
      frets: [null, 6, null, 0, 8, null],
      fingers: [null, 1, null, 0, 3, null],
    },
    'A9/C#': {
      root: `A`,
      quality: `7`,
      bass: `C#`,
      frets: [null, 4, null, 0, 0, 3],
      fingers: [null, 2, null, 0, 0, 1],
    },
    Cm: {
      root: `C`,
      quality: `min`,
      frets: [null, 3, null, 0, 4, null],
      fingers: [null, 1, null, 0, 2, null],
    },
    A7: {
      root: `A`,
      quality: `7`,
      frets: [null, 0, null, 0, 2, 0],
      fingers: [null, 0, null, 0, 2, 0],
    },
    D7: {
      root: `D`,
      quality: `7`,
      frets: [null, null, 0, 0, 1, 0],
      fingers: [null, null, 0, 0, 1, 0],
    },
  },
  vo = {
    ..._o,
    G: { root: `G`, quality: `maj`, frets: [3, 2, 0, 0, 0, 3], fingers: [3, 2, 0, 0, 0, 4] },
    Am7: { root: `A`, quality: `m7`, frets: [null, 0, 2, 0, 1, 0] },
    'G/B': {
      root: `G`,
      quality: `maj`,
      bass: `B`,
      frets: [null, 2, 0, 0, 0, 3],
      fingers: [null, 2, 0, 0, 0, 4],
    },
    C: { root: `C`, quality: `maj`, frets: [null, 3, 2, 0, 1, 0] },
    Cm: { root: `C`, quality: `min`, frets: [null, 3, 5, 5, 4, 3] },
    Em: { root: `E`, quality: `min`, frets: [0, 2, 2, 0, 0, 0] },
    Dadd4: { root: `D`, quality: `maj`, frets: [null, null, 0, 0, 3, 2] },
    A7: { root: `A`, quality: `7`, frets: [null, 0, 2, 0, 2, 0] },
    D7: { root: `D`, quality: `7`, frets: [null, null, 0, 2, 1, 2] },
    'A7/C#': {
      root: `A`,
      quality: `7`,
      bass: `C#`,
      frets: [null, 4, 2, 0, 2, 0],
      fingers: [null, 4, 1, 0, 2, 0],
    },
    'A9/C#': {
      root: `A`,
      quality: `7`,
      bass: `C#`,
      frets: [null, 4, 2, 0, 0, 0],
      fingers: [null, 3, 1, 0, 0, 0],
    },
    'B7/D#': {
      root: `B`,
      quality: `7`,
      bass: `D#`,
      frets: [null, 6, 4, 4, 4, 5],
      fingers: [null, 4, 1, 1, 1, 2],
      barre: { fret: 4, from: 2, to: 4 },
    },
    'Cm/Eb': {
      root: `C`,
      quality: `min`,
      bass: `Eb`,
      frets: [null, 6, 5, 5, 4, null],
      fingers: [null, 3, 2, 2, 1, null],
      barre: { fret: 5, from: 2, to: 3 },
    },
  },
  yo = {
    'F#m': { root: `F#`, quality: `min`, frets: [2, 4, 4, 2, 2, 2] },
    E: { root: `E`, quality: `maj`, frets: [0, 2, 2, 1, 0, 0] },
    'F#sus4': {
      root: `F#`,
      quality: `sus4`,
      frets: [2, 4, 4, 4, 2, 2],
      fingers: [1, 2, 3, 4, 1, 1],
      barre: { fret: 2, from: 0, to: 5 },
    },
    A: {
      root: `A`,
      quality: `maj`,
      frets: [5, 7, 7, 6, 5, 5],
      fingers: [1, 3, 4, 2, 1, 1],
      barre: { fret: 5, from: 0, to: 5 },
    },
    Bsus4: {
      root: `B`,
      quality: `sus4`,
      frets: [7, 9, 9, 9, 7, 7],
      fingers: [1, 2, 3, 4, 1, 1],
      barre: { fret: 7, from: 0, to: 5 },
    },
    D: {
      root: `D`,
      quality: `maj`,
      frets: [null, 5, 7, 7, 7, 5],
      fingers: [null, 1, 2, 3, 4, 1],
      barre: { fret: 5, from: 1, to: 5 },
    },
  },
  bo = {
    root: `E`,
    quality: `5`,
    frets: [0, null, null, null, null, null],
    fingers: [0, null, null, null, null, null],
  },
  xo = {
    Em: {
      root: `E`,
      quality: `min`,
      frets: [0, 7, 5, null, null, null],
      fingers: [0, 3, 1, null, null, null],
    },
    E5: {
      root: `E`,
      quality: `5`,
      frets: [0, 2, 2, null, null, null],
      fingers: [0, 1, 2, null, null, null],
    },
    F5: {
      root: `F`,
      quality: `5`,
      frets: [1, 3, null, null, null, null],
      fingers: [1, 3, null, null, null, null],
    },
    G5: {
      root: `G`,
      quality: `5`,
      frets: [3, 5, null, null, null, null],
      fingers: [1, 3, null, null, null, null],
    },
    'F#5': {
      root: `F#`,
      quality: `5`,
      frets: [2, 4, null, null, null, null],
      fingers: [1, 3, null, null, null, null],
    },
    C5: {
      root: `C`,
      quality: `5`,
      frets: [null, 3, 5, null, null, null],
      fingers: [null, 1, 3, null, null, null],
    },
    B5: {
      root: `B`,
      quality: `5`,
      frets: [null, 2, 4, null, null, null],
      fingers: [null, 1, 3, null, null, null],
    },
  },
  So = { ...xo, E5: bo };
function Co(e) {
  if (e.stepsPerBeat === 3 && e.beatsPerBar === 2) return [`1`, `2`, `3`, `4`, `5`, `6`];
  let t = {
    2: [`&`],
    3: [`la`, `li`],
    4: [`e`, `&`, `a`],
    6: [`la`, `li`, `&`, `la`, `li`],
    8: [`ta`, `e`, `ta`, `&`, `ta`, `a`, `ta`],
    12: [``, ``, `e`, ``, ``, `&`, ``, ``, `a`, ``, ``],
  }[e.stepsPerBeat] ?? [`&`];
  return Array.from({ length: e.beatsPerBar }, (e, n) => [String(n + 1), ...t]).flat();
}
function wo(e) {
  return e.stepsPerBeat === 4 && e.beatsPerBar === 3;
}
function To(e, t) {
  return _t(e.meter) !== t.beatsPerBar || (e.feel === `6/8`) !== wo(t)
    ? !1
    : t.stepsPerBeat === 3
      ? e.stepsPerBeat === 3
      : e.stepsPerBeat !== 3 || e.meter.unit === 4;
}
var Eo = {
    reggae: `reggae`,
    funk: `funk-16ths`,
    'boom-chick': `country`,
    waltz: `waltz`,
    shuffle: `shuffle`,
    'im-yours-solo': `shuffle`,
    'im-yours-solo-chuck': `shuffle`,
    'im-yours-strum': `shuffle`,
    'im-yours-book': `shuffle`,
  },
  Do = [`rock-8ths`, `waltz`, `two-four`, `ballad-68`, `ballad-128`, `rock-ballad-68`];
function Oo(e, t) {
  let n = Ps(t);
  if (!n || To(n, e)) return t;
  let r = (t) => {
    let n = Ps(t);
    return n && To(n, e) ? n.id : void 0;
  };
  return r(Eo[e.id]) ?? Do.map(r).find(Boolean) ?? wt.find((t) => To(t, e))?.id ?? t;
}
function ko(e, t) {
  let n = t.song;
  return (
    !n ||
    [n.pattern, ...(n.barPatterns ?? [])].every((t) => {
      let n = t ? Q(t) : void 0;
      return !n || To(e, n);
    })
  );
}
var K = (e, t, n, r = 2, i = 4) => {
    let a = n.replace(/\|/g, ` `).trim().split(/\s+/),
      o = a.length / (r * i);
    return {
      id: e,
      name: t,
      stepsPerBeat: r,
      beatsPerBar: i,
      ...(o > 1 ? { bars: o } : {}),
      steps: a,
    };
  },
  Ao = [
    K(`root-quarters`, t(`Root on every beat`), `R ~ | R ~ | R ~ | R ~`),
    K(`long`, t(`Long notes (ballad)`), `R ~ | ~ ~ | ~ ~ | ~ ~`),
    K(`ballad`, t(`Ballad, lead-in`), `R ~ | ~ ~ | R ~ | ~ L`),
    K(`ballad-2`, t(`Ballad, 2 bars`), `R ~ | ~ ~ | ~ ~ | ~ ~ || R ~ | ~ ~ | R ~ | 5 L`),
    K(`two-feel`, t(`Half notes, root and fifth`), `R ~ | ~ ~ | 5 ~ | ~ ~`),
    K(`fifties-walk`, t(`50s walk (1, 2&, 4, 4&)`), `R ~ | ~ R | ~ ~ | 5, 6,`),
    K(`pop-push`, t(`Pop push (1, 2&, 4)`), `R ~ | ~ R | ~ ~ | R L`),
    K(`pop-riff`, t(`80s pop riff (R 5 b7 8)`), `R 5 | b7 8 | b7 5 | 4 5`),
    K(`octave-pop`, t(`Octaves (disco pop)`), `R 8' | R 8' | R 8' | R 8'`),
    K(`root-8ths`, t(`Rock 8ths`), `R R | R R | R R | R R`),
    K(`rock-lead`, t(`Rock 8ths, lead-in`), `R R | R R | R R | R L`),
    K(`rock-2`, t(`Rock 8ths, fill every 2`), `R R | R R | R R | R R || R R | R R | R R | 5 L`),
    K(`rock-octave`, t(`Rock 8ths, octave lift`), `R R | R R | 8 8 | 8 8`),
    K(`rock-gallop`, t(`Rock gallop`), `R ~ R R | R ~ R R | R ~ R R | R ~ R R`, 4),
    K(`root-fifth`, t(`Country root-fifth`), `R ~ | 5, ~ | R ~ | 5, ~`),
    K(`country-walk`, t(`Country, walk-up`), `R ~ | 5, ~ | R ~ | 5, ~ || R ~ | 5, ~ | 2 ~ | 3 ~`),
    K(`walk-up`, t(`Walk-up (R 2 3)`), `R ~ | ~ ~ | R ~ | 2 3`),
    K(`walking`, t(`Walking (jazz)`), `R ~ | 3 ~ | 5 ~ | A ~`),
    K(`funk`, t(`Funk 16ths`), `R ~ - R | g - R' 8' | - R - g | b7 ~ 5 -`, 4),
    K(`reggae`, t(`Reggae one-drop`), `- - | - 5' | R ~ | ~ -`),
    K(`bossa`, t(`Bossa nova`), `R ~ | ~ 5 | 5 ~ | ~ A`),
    K(`shuffle`, t(`Shuffle boogie`), `R - 3 | 5 - 6 | b7 - 6 | 5 - 3`, 3),
    K(`six-eight`, t(`6/8 ballad`), `R ~ ~ | R ~ L`, 3, 2),
    K(`six-eight-fifth`, t(`6/8, root and fifth`), `R ~ ~ | 5 ~ L`, 3, 2),
    K(`waltz`, t(`3/4 waltz`), `R ~ | ~ ~ | 5 ~`, 2, 3),
  ],
  q = (e) => [`R`, `R`, `5`, `8`, `~`, `~`, `~`, `5`, `8`, `g`, e, `~`, `~`, `~`, `~`, `~`],
  jo = [
    ...q(`5`),
    ...q(`R`),
    ...q(`5`),
    ...q(`R`),
    ...q(`5`),
    ...q(`R`),
    ...q(`5`),
    `R`,
    `R`,
    `5`,
    `8`,
    `~`,
    `~`,
    `~`,
    `5`,
    `8`,
    `~`,
    `~`,
    `5`,
    `8`,
    `~`,
    `~`,
    `~`,
  ],
  Mo = [
    ...jo.slice(0, 48),
    `4,`,
    `4,`,
    `R`,
    `4`,
    `~`,
    `~`,
    `~`,
    `R`,
    `4`,
    `g`,
    `4,`,
    `~`,
    `~`,
    `~`,
    `~`,
    `~`,
    ...jo.slice(64),
  ],
  No = `-.R.R.~.R.~.-.R.6,.R.R.~.R.~.~.R.R.R.R.~.R.~.-.b7,.~.R.R.b7,.R.~.b7,.~`.split(`.`),
  Po = `R~~--RR~~R2R8~~--88~~~~-R~~--RR~~~~~R~~R~~R~----`.split(``),
  Fo =
    `R.~.-.R.~.~.-.-.-.-.-.-.-.-.g.R.~.~.-.-.g.4.~.b5.8.~.-.8.~.~.-.-.-.-.-.-.-.-.g.8.~.~.-.-.g.A^.~.~.8.~.-.8.~.~.-.-.-.-.-.-.-.-.g.8.~.~.-.-.g.b7.~.~.8.~.-.8.~.~.-.-.-.-.-.-.-.-.g.8.~.-.8.~.~.2^.~.~`.split(
      `.`,
    ),
  J = (e, t) => [`R`, `~`, `~`, `~`, `~`, `~`, `~`, e, `R'`, `-`, `R`, `~`, `~`, `~`, t + `'`, `-`],
  Io = [
    ...J(`R`, `R`),
    ...J(`R`, `R`),
    ...J(`5,`, `5,`),
    ...J(`5,`, `5,`),
    ...J(`5,`, `5,`),
    ...J(`5,`, `A`),
    ...J(`5,`, `5,`),
    `R`,
    `~`,
    `~`,
    `~`,
    `2`,
    `~`,
    `~`,
    `~`,
    `3`,
    `~`,
    `~`,
    `~`,
    `4`,
    `~`,
    `~`,
    `~`,
  ],
  Lo =
    `R.~.~.~.R.~.5.R.R.~.~.~.~.~.-.-.R.~.~.~.~.~.5.R.R.~.~.~.~.~.b7,.6,.R.~.~.~.~.~.~.5.8.~.8.~.~.~.~.~.R.~.~.~.~.~.8.5.8.~.8.~.~.~.4.A.R.~.~.~.~.~.R.R.R.~.R.~.~.~.R.~.R.~.~.~.~.~.5.8.5.~.R.~.R.~.R.7,.R.~.~.~.~.~.~.5.8.~.8.~.~.~.~.~.R.~.~.~.8.~.5.~.R.~.R.~.2.3.5.~`.split(
      `.`,
    ),
  Ro =
    `8.8.5^.8.8.8^'.-.-.7.7.5^.7.7.7'.-.-.8.8.5^.8.8.8^'.-.-.5.5.2^.5.5.5^'.-.-.R.R.R.R.R.R.R.R.R.R.R.R.R.R.R.M6,.R.R.R.R.R.R.R.R.R.R.R.R.R.R.4.~`.split(
      `.`,
    ),
  zo =
    `R.~.~.~.~.~.-.g.R.~.~.~.-.b7,.b3.~.R.~.~.~.~.~.-.g.R.~.~.~.-.5,.R.~.R.~.~.~.~.~.~.~.~.~.~.~.-.2,.4,.~.R.~.~.~.~.~.~.~.~.~.~.5,.~.5,.b7,.~`.split(
      `.`,
    ),
  Bo = [
    zo.slice(0, 16),
    [`R`, `~`, `~`, `~`, `~`, `~`, `-`, `g`, `R`, `~`, `~`, `~`, `~`, `5,`, `R`, `~`],
    [`R`, `~`, `~`, `~`, `~`, `~`, `~`, `~`, `~`, `~`, `~`, `~`, `R`, `R`, `b7,`, `~`],
    zo.slice(48),
    zo,
  ].flat(),
  Vo = `R.~.-.-.-.R.3.~.R.~.-.R.3.~.b5.~.8.~.-.-.-.3.b5.~.R.~.~.2,.~.b3,.~.3,`.split(`.`),
  Ho = [...Vo, ...Vo, ...Vo],
  Uo = [
    ...Vo,
    ...Vo,
    `R`,
    `~`,
    `~`,
    `~`,
    `~`,
    `6,`,
    `A`,
    `~`,
    `R`,
    `~`,
    `~`,
    `~`,
    `~`,
    `R`,
    `3`,
    `~`,
    `8`,
    `~`,
    `~`,
    `R`,
    `~`,
    `3`,
    `~`,
    `5`,
    `8`,
    `~`,
    `~`,
    `8`,
    `~`,
    `4`,
    `5`,
    `~`,
    `R`,
    `~`,
    `~`,
    `R`,
    `~`,
    `6,`,
    `A`,
    `~`,
    `R`,
    `~`,
    `~`,
    `R`,
    `~`,
    `2`,
    `4`,
    `2`,
    `R`,
    `~`,
    `~`,
    `3`,
    `~`,
    `4`,
    `~`,
    `2`,
    `R`,
    `-`,
    `R`,
    `R`,
    `b3`,
    `R`,
    `3`,
    `~`,
  ],
  Wo =
    `R~~~--R~~~~~----R~R~--R~~~~~--R~R~~~--R~~~~~----R~R~--R~~~~~--R~8~~~--R~~~~~----R~R~--R~~~~~~-R2R~~~--R~~~~~----R~R~--R~~~~~RRRR`.split(
      ``,
    ),
  Go =
    `-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.-.2^.~.8.~.~.~.M6.~.~.~.M6.~.R.~.~.~.R.~.~.~.~.~.R.~.R.~.~.~.~.~.~.~.8.~.7.~.~.~.M6.~.-.-.5.~.~.~.5.~.R.~.~.~.~.~.R.~.R.~.~.~.4.5.~.~.R.~.~.~.~.~.R.~.R.~.~.~.4.5.~.~.R.~.~.~.~.~.R.~.R.~.~.~.4.5.~.~.R.~.~.~.~.~.R.~.3.~.~.~.4.~.~.~.8.~.~.~.~.~.8.~.8.~.~.~.4^.5^.~.~.8.~.~.~.~.~.8.~.8.~.~.~.4^.5^.~.~.R.~.~.~.~.~.R.~.R.~.~.~.4.5.~.~.R.~.~.~.~.~.R.~.R.~.~.~.3.~.~.~.8.~.~.~.~.~.8.~.8.~.~.~.~.~.~.~.8.~.~.~.~.~.8.~.8.~.~.~.~.~.~.~.8.~.~.~.~.~.8.~.7.~.~.~.~.~.7.~.8.~.~.~.~.~.8.~.b7.~.~.~.~.~.b7.~.8.~.~.~.~.~.8.~.8.~.~.~.~.~.~.~.8.~.~.~.~.~.8.~.8.~.~.~.~.~.~.~.8.~.~.~.~.~.8.~.7.~.~.~.~.~.7.~.8.~.~.~.~.~.8.~.b7.~.~.~.~.~.b7.~.8.~.~.~.~.~.8.~.8.~.~.~.~.~.~.~.8.~.~.~.~.~.8.~.8.~.~.~.~.~.~.~.R.~.~.~.~.~.R.~.4.5.~.~.4.5.~.~.8.~.7.~.~.~.M6.~.-.-.5.~.~.~.5.~`.split(
      `.`,
    ),
  Ko =
    `R.~.-.-.5,.~.-.-.R.~.-.-.5,.~.-.-.R.~.-.-.5,.~.b7,.R.-.-.b7,.~.5,.~.b7,.~.R.~.-.-.5,.~.-.-.8.~.-.-.8.~.-.-.3.~.-.-.3.~.-.-.R.~.-.-.R.~.-.-.R.~.-.-.5,.~.-.-.R.~.-.-.5,.~.-.-`.split(
      `.`,
    ),
  qo =
    `R.~.~.~.3.~.4.~.8.~.~.~.~.~.~.~.8.~.~.~.8.~.b7.~.8.~.~.~.8.~.2^.~.R.~.~.~.~.~.3.~.8.~.~.~.~.~.-.-.8.~.~.~.7.~.M6.~.R.8.8.~.8.7.7.~.8.~.~.~.3^.~.-.-.8.~.~.~.4^.~.-.-.8.~.~.~.5^.~.-.-.R.~.~.8.8.~.~.~.R.~.~.~.3.~.4.~.8.~.~.~.8.~.-.-.8.~.-.8.7.~.M6.~.R.8.8.-.8.~.7.~`.split(
      `.`,
    ),
  Jo = [`8`, `g`, `8`, `g`, `8`, `g`, `8`, `g`, `3`, `g`, `3`, `2,`, `6,`, `g`, `6,`, `R`],
  Yo =
    `8.~.-.8.~.-.5.7.8.~.-.8.~.-.8.7.8.~.-.8.~.-.b7.~.8.~.-.8.~.-.8.b7.R.~.-.R.~.-.R.3.8.~.-.8.~.-.8.3^.8.~.-.8.~.-.5.7.8.~.-.8.~.-.5.7`.split(
      `.`,
    ),
  Xo = { 18: `-`, 19: `-`, 20: `-`, 21: `-`, 22: `-`, 23: `-` },
  Zo = [
    ...R({ 0: `8`, 9: `8`, 12: `b3^'`, 16: `8'`, 20: `b7'` }, `~`),
    ...R({ 0: `R`, 12: `R`, ...Xo }, `~`),
  ],
  Qo = [
    ...R({ 0: `8`, 9: `8`, 12: `8'`, 16: `6'`, 20: `5'` }, `~`),
    ...R({ 0: `R`, 12: `R`, ...Xo }, `~`),
    ...R({ 0: `8`, 9: `8`, 12: `8'`, 16: `6'`, 20: `5'` }, `~`),
    ...R({ 0: `R`, 4: `2`, 8: `R`, 12: `R`, ...Xo }, `~`),
  ],
  $o = [
    ...R({ 0: `R`, 3: `R`, 6: `R`, 9: `R`, 12: `R`, 15: `R`, 18: `R`, 21: `R` }, `~`),
    ...R({ 0: `R`, 3: `R`, 6: `R`, 9: `R`, 12: `R`, 15: `R`, 18: `R`, 21: `R` }, `~`),
  ],
  es = [...Zo, ...Zo, ...Qo],
  ts = [...$o, ...Qo, ...Qo],
  Y = `R.~.~.R.R.~.~.~.g.4.R.R.R.~.b3.~.R.~.~.R.R.~.~.~.g.4.R.R.R.~.~.~`.split(`.`),
  ns = `R.~.~.~.R.~.R.~.4.~.4.~.4.~.4.~.b3.~.~.~.b3.~.b3.~.b6.~.b6.~.b6.~.5.~`.split(`.`),
  rs = [...Array(64).fill(`-`), ...Y, ...Y, ...ns, ...ns, ...ns, ...ns],
  is = `R~~~R~R~R~R~g~~~5~~~5~5~R~R~R~R~`.split(``),
  as = [
    ...Y,
    ...Y,
    ...Y,
    ...Y,
    ...Y,
    ...Y.slice(0, 16),
    ...Y.slice(16, 30),
    `R`,
    `~`,
    ...is,
    ...is,
  ],
  X = (e, t = `R`) => [`R`, `~`, `~`, `~`, e, `~`, `R`, `~`, `R`, `~`, `~`, `~`, e, `~`, t, `~`],
  os = [
    ...Array(128).fill(`-`),
    `8`,
    `~`,
    `~`,
    `~`,
    `~`,
    `~`,
    `3^`,
    `~`,
    `~`,
    `~`,
    `8`,
    `~`,
    `3^`,
    `~`,
    `4^`,
    `~`,
    `5^`,
    `~`,
    `~`,
    `~`,
    `6^`,
    `~`,
    `5^`,
    `~`,
    `4^`,
    `~`,
    `3^`,
    `~`,
    `8`,
    `~`,
    `R`,
    `~`,
    `8`,
    `~`,
    `~`,
    `~`,
    `~`,
    `~`,
    `5^`,
    `~`,
    `~`,
    `~`,
    `~`,
    `~`,
    `~`,
    `~`,
    `8`,
    `~`,
    `4^`,
    `~`,
    `3^`,
    `~`,
    `8`,
    `~`,
    `4^`,
    `~`,
    `~`,
    `~`,
    `3^`,
    `~`,
    `8`,
    `~`,
    `2`,
    `~`,
    `8`,
    `~`,
    `~`,
    `~`,
    `~`,
    `~`,
    `~`,
    `~`,
    `~`,
    `~`,
    `~`,
    `~`,
    `-`,
    `-`,
    `4^`,
    `5^`,
    `8^`,
    `~`,
    `~`,
    `~`,
    `~`,
    `~`,
    `~`,
    `~`,
    `~`,
    `~`,
    `~`,
    `~`,
    `-`,
    `-`,
    `-`,
    `4^`,
    `4^`,
    `~`,
    `3^`,
    `~`,
    `8`,
    `~`,
    `4^`,
    `~`,
    `~`,
    `~`,
    `3^`,
    `~`,
    `8`,
    `~`,
    `~`,
    `~`,
    `~`,
    `~`,
    `~`,
    `~`,
    `~`,
    `~`,
    `~`,
    `~`,
    `~`,
    `~`,
    `~`,
    `~`,
    `R`,
    `~`,
    `~`,
    `~`,
    ...X(`5,`),
    `R`,
    `~`,
    `~`,
    `~`,
    `5,`,
    `~`,
    `R`,
    `~`,
    `2`,
    `3`,
    `~`,
    `5`,
    `~`,
    `3`,
    `~`,
    `5,`,
    `R`,
    `~`,
    `~`,
    `~`,
    `6,`,
    `~`,
    `R`,
    `~`,
    `R`,
    `~`,
    `~`,
    `~`,
    `g`,
    `~`,
    `R`,
    `~`,
    `R`,
    `~`,
    `~`,
    `~`,
    `6,`,
    `~`,
    `R`,
    `~`,
    `4`,
    `~`,
    `3`,
    `~`,
    `2`,
    `~`,
    `R`,
    `~`,
    ...X(`6,`),
    `R`,
    `~`,
    `6,`,
    `~`,
    `b7`,
    `~`,
    `7`,
    `~`,
    `8`,
    `~`,
    `2`,
    `~`,
    `4`,
    `~`,
    `b5`,
    `~`,
    ...X(`5,`),
    `2`,
    `3`,
    `~`,
    `5`,
    `~`,
    `5,`,
    `~`,
    `R`,
    `~`,
    `4`,
    `~`,
    `~`,
    `~`,
    `3`,
    `~`,
    `~`,
    ...X(`5,`),
    ...X(`5,`, `6,`),
    ...X(`6,`),
    `R`,
    `~`,
    `~`,
    `~`,
    `6,`,
    `~`,
    `R`,
    `~`,
    `R`,
    `~`,
    `R`,
    `~`,
    `7,`,
    `~`,
    `6,`,
    `~`,
    ...X(`6,`),
    `R`,
    `~`,
    `~`,
    `~`,
    `g`,
    `~`,
    `R`,
    `~`,
    `R`,
    `~`,
    `8`,
    `~`,
    `2`,
    `~`,
    `2`,
    `~`,
    `R`,
    `~`,
    `~`,
    `~`,
    `5,`,
    `~`,
    `R`,
    `~`,
    `R`,
    `~`,
    `~`,
    `~`,
    `g`,
    `~`,
    `R`,
    `~`,
    `R`,
    `~`,
    `8`,
    `~`,
    `5,`,
    `~`,
    `R`,
    `~`,
    `4`,
    `~`,
    `~`,
    `~`,
    `3`,
    `~`,
    `~`,
    `~`,
    ...X(`5,`),
    ...X(`5,`, `6,`),
    ...X(`6,`),
    `R`,
    `~`,
    `3,`,
    `~`,
    `3,`,
    `~`,
    `3,`,
    `~`,
    `4,`,
    `~`,
    `4,`,
    `~`,
    `b5,`,
    `~`,
    `b5,`,
    `~`,
    ...X(`6,`),
    `R`,
    `~`,
    `~`,
    `~`,
    `6,`,
    `~`,
    `R`,
    `~`,
    `R`,
    `~`,
    `6,`,
    `~`,
    `4`,
    `~`,
    `b5`,
    `~`,
    `R`,
    `~`,
    `~`,
    `~`,
    `5,`,
    `~`,
    `R`,
    `~`,
    `R`,
    `~`,
    `~`,
    `~`,
    `5,`,
    `~`,
    `b7`,
    `7`,
    `8`,
    `~`,
    `8`,
    `~`,
    `8`,
    `~`,
    `8`,
    `~`,
    `8`,
    `~`,
    `2,`,
    `~`,
    `2`,
    `~`,
    `~`,
    `~`,
  ],
  ss = [
    `R`,
    `~`,
    `~`,
    `~`,
    `g`,
    `~`,
    `R`,
    `~`,
    `~`,
    `~`,
    `~`,
    `~`,
    `R`,
    `~`,
    `2`,
    `~`,
    `R`,
    `~`,
    `~`,
    `~`,
    `g`,
    `~`,
    `R`,
    `~`,
    `~`,
    `~`,
    `~`,
    `~`,
    `R`,
    `~`,
    `M6,`,
    `M6,`,
    `R`,
    `~`,
    `~`,
    `~`,
    `-`,
    `-`,
    `R`,
    `~`,
    `R`,
    `~`,
    `~`,
    `~`,
    `-`,
    `-`,
    `R`,
    `~`,
    `R`,
    `~`,
    `~`,
    `~`,
    `5,`,
    `~`,
    `R`,
    `~`,
    `5`,
    `~`,
    `4`,
    `~`,
    `3`,
    `~`,
    `R`,
    `~`,
    `R`,
    `~`,
    `~`,
    `~`,
    `g`,
    `~`,
    `R`,
    `~`,
    `~`,
    `~`,
    `~`,
    `~`,
    `R`,
    `~`,
    `2`,
    `~`,
    `R`,
    `~`,
    `~`,
    `~`,
    `g`,
    `~`,
    `R`,
    `~`,
    `~`,
    `~`,
    `~`,
    `~`,
    `R`,
    `~`,
    `~`,
    `~`,
    `R`,
    `~`,
    `~`,
    `~`,
    `5,`,
    `~`,
    `R`,
    `~`,
    `R`,
    `~`,
    `~`,
    `~`,
    `5,`,
    `~`,
    `b7`,
    `7`,
    `8`,
    `~`,
    `8`,
    `~`,
    `8`,
    `~`,
    `8`,
    `~`,
    `8`,
    `~`,
    `2,`,
    `~`,
    `2`,
    `~`,
    `~`,
    `~`,
    `R`,
    `~`,
    `~`,
    `~`,
    `g`,
    `~`,
    `R`,
    `~`,
    `R`,
    `~`,
    `~`,
    `~`,
    `g`,
    `~`,
    `R`,
    `~`,
    `R`,
    `~`,
    `~`,
    `~`,
    `5,`,
    `~`,
    `R`,
    `~`,
    `R`,
    `~`,
    `8`,
    `~`,
    `R`,
    `~`,
    `5,`,
    `~`,
    `R`,
    `~`,
    `~`,
    `~`,
    `g`,
    `~`,
    `R`,
    `~`,
    `R`,
    `~`,
    `~`,
    `~`,
    `g`,
    `~`,
    `R`,
    `~`,
    `R`,
    `~`,
    `8`,
    `~`,
    `R`,
    `~`,
    `6,`,
    `~`,
    `R`,
    `~`,
    `8`,
    `~`,
    `R`,
    `~`,
    `6,`,
    `~`,
    ...X(`6,`),
    `R`,
    `~`,
    `6,`,
    `~`,
    `3`,
    `~`,
    `2`,
    `~`,
    `4`,
    `~`,
    `2`,
    `~`,
    `b5`,
    `~`,
    `2`,
    `~`,
    ...X(`5,`),
    `R`,
    `~`,
    `8`,
    `~`,
    `R`,
    `~`,
    `R`,
    `~`,
    `4`,
    `~`,
    `~`,
    `~`,
    `3`,
    `~`,
    `~`,
    `~`,
  ],
  cs =
    `R.~.~.~.~.~.2.~.~.~.~.~.R.~.~.~.~.~.R.~.~.~.~.~.M6,.~.~.~.~.~.5,.~.~.~.~.~.R.~.~.~.~.~.R.~.~.~.~.~`.split(
      `.`,
    ),
  ls = [...cs, ...cs],
  us = [`R`, `~`, `~`, `R`, `R`, `~`, `R`, `~`, `~`, `R`, `R`, `~`],
  ds = [...us, ...us, ...us, ...us],
  fs = `M6,.~.~.M6,.~.M6,.5,.~.~.5,.~.5,.M6,.~.M6,.~.R.~.~.R.~.R.7,.~.~.7,.~.~.R.7,.M6,.~`.split(
    `.`,
  ),
  ps = [...ds, ...ds, ...fs, ...fs],
  ms =
    `R~~R~~R~~5~~~~~~~~R~~R~~R~~R~~~~~~~~R~~R~~R~~R~~~~~~~~R~~R~~R~~8~~7~~6~~R~~~~~~~~5~~~~~~~~R~~R~~R~~R~~~~~~~~R~~R~~R~~R~~~~~~~~R~~R~~R~~R~~~~~~~~R~~R~~R~~R~~~~~~~~R~~R~~R~~R~~~~~~~~R~~R~~R~~R~~~~~~~~R~~R~~3~~8~~8~~8~~R~~R~~R~~R~~~~~~~54~~5~~R~~R~~R~~R~~R~~R~~R~~R~~~~~~~~R~~R~~R~~R~~~~~~~~`.split(
      ``,
    ),
  hs = [
    {
      id: `lies-strings`,
      name: `Lies strings`,
      steps: gs(Fa),
      levels: [1.41, 1.41, 1.41, 1.41, 0.56, 0.56, 0.56, 0.56],
      attack: 0.015,
    },
    {
      id: `stairway-recorders`,
      name: `Stairway to Heaven recorders`,
      steps: gs(Ia),
      voice: `recorder`,
      levels: [2, 2, 2, 2],
    },
    ...O.flatMap((e) => e.strings),
  ];
function gs(e) {
  return e
    .trim()
    .split(/\s+/)
    .map((e) =>
      e === `-`
        ? null
        : e === `.`
          ? []
          : e.split(`+`).map((e) => {
              let t = /^([A-G][#b]?)(-?\d)$/.exec(e);
              if (!t) throw Error(`bad strings note ${e}`);
              return r(t[1], Number(t[2]));
            }),
    );
}
function _s(e) {
  return (
    T?.strings.find((t) => t.id === e) || (e ? (hs.find((t) => t.id === e) ?? Js.get(e)) : void 0)
  );
}
var vs = [
    ...Array(7).fill(`. . . . . . . . . . . . . . . .`),
    `- - - - - - - - - - C#4 - E4 - F#4 -`,
    `- - - - . - - - - - - - C#4 - E4 -`,
    `- - - - . - - - - - - - - - - -`,
    `. - - - - - A3 B3 C#4 - B3 - A3 - A3 -`,
    `- - - - . - - - - - A3 - B3 - C#4 B3`,
    `A3 - - - - - - - . - A3 - C#4 - B3 -`,
    `A3 - B3 - A3 - - - . - B3 - A3 B3 - -`,
    `A3 - - - - - - - . - - - - - - -`,
    `. - - - - - - - - - C#4 - E4 - F#4 -`,
    `- - - - . - - - - - C#4 - E4 - F#4 -`,
    `- - - - . - C#4 - D4 - C#4 - B3 - A3 -`,
    `B3 - C#4 - - - . - - - B3 - B3 - - -`,
    `A3 - - - . - - - - - A3 - B3 - C#4 B3`,
    `A3 - - - . - - - - - B3 - C#4 - B3 -`,
    `A3 - - - . - - - - - C#4 - B3 - A3 -`,
    `- - A3 - - - - - . - - - - - - -`,
    `. . . . . . . . . . . . . . . .`,
  ].join(` `),
  ys = [
    `. . . . E4 - D4 - - - B3 - . - B3 -`,
    `D4 - C4 - - - B3 - A3 - A3 - . - A3 -`,
    `C4 - B3 - - - A3 - - - G3 - . - A3 -`,
    `F#3 - - - - - . - . - . - F#4 - F#4 -`,
    `G4 - - - - - E4 - - - . - F#4 - A4 -`,
    `G4 - - A4 G4 - E4 - . - E4 - F#4 - D4 -`,
    `. - E4 - F#4 - D4 - . - E4 - F#4 - F#4 -`,
    `. - F#4 - . - F#4 - . - F#4 - F#4 - F#4 -`,
    `G4 - - - - - E4 - - - . - F#4 - A4 -`,
    `G4 - - A4 G4 - E4 - . - E4 - F#4 - D4 -`,
    `. - E4 - F#4 - D4 - . - E4 - F#4 - F#4 -`,
    `. - F#4 - . - F#4 - . - F#4 - . - E4 -`,
  ].join(` `),
  bs = [
    { id: `stand-by-me-melody`, name: `Stand By Me melody`, steps: gs(vs) },
    {
      id: `zombie-lead`,
      name: `Zombie lead`,
      steps: gs(ys),
      drive: [0.1, 0.1, 0.1, 0.1, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2],
      topString: [null, null, null, null, 4, 4, 4, 4, 4, 4, 4, 4],
      levels: [0.31, 0.31, 0.31, 0.31, 0.6, 0.6, 0.6, 0.6, 0.6, 0.6, 0.6, 0.6],
    },
  ];
function xs(e) {
  return T?.leads.find((t) => t.id === e) || (e ? bs.find((t) => t.id === e) : void 0);
}
var Ss = [
  K(`twelve-eight`, t(`12/8 ballad`), `R ~ ~ | ~ ~ ~ | R ~ ~ | ~ ~ L`, 3, 4),
  K(`six-eight-16`, t(`6/8 ballad`), `R ~ | ~ R | ~ L`, 2, 3),
  K(`three-long`, t(`3/4 long notes`), `R ~ | ~ ~ | ~ ~`, 2, 3),
  K(`three-quarters`, t(`3/4 root on every beat`), `R ~ | R ~ | R ~`, 2, 3),
  K(`two-beat`, t(`Root on both beats`), `R ~ ~ ~ | R ~ ~ ~`, 4, 2),
  K(`habanera-bass`, t(`Habanera bass`), `R ~ ~ 5, | R ~ 5, ~`, 4, 2),
  {
    ...K(`hotel-california-bass`, `Hotel California bass`, jo.join(` `), 4, 4),
    riff: !0,
    byChord: { 'Em/C#': Mo },
  },
  { ...K(`wonderwall-bass`, `Wonderwall bass`, No.join(` `), 4, 4), riff: !0 },
  { ...K(`perfect-bass`, `Perfect bass`, Po.join(` `), 3, 4), riff: !0 },
  { ...K(`im-yours-bass`, `I'm Yours bass`, Fo.join(` `), 3, 4), riff: !0 },
  { ...K(`creep-bass`, `Creep bass`, Io.join(` `), 4, 4), riff: !0 },
  { ...K(`wish-you-were-here-bass`, `Wish You Were Here bass`, Lo.join(` `), 4, 4), riff: !0 },
  { ...K(`wake-me-up-bass`, `Wake Me Up When September Ends bass`, Ro.join(` `), 2, 4), riff: !0 },
  { ...K(`whats-up-bass`, `What's Up bass`, zo.join(` `), 4, 4), riff: !0 },
  { ...K(`whats-up-pick-bass`, `What's Up bass (intro)`, Bo.join(` `), 4, 4), riff: !0 },
  { ...K(`brown-eyed-girl-bass`, `Brown Eyed Girl bass`, Ho.join(` `), 2, 4), riff: !0 },
  {
    ...K(`brown-eyed-girl-strum-bass`, `Brown Eyed Girl bass (chorus)`, Uo.join(` `), 2, 4),
    riff: !0,
  },
  { ...K(`jolene-bass`, `Jolene bass`, Ko.join(` `), 4, 4), riff: !0 },
  { ...K(`free-fallin-bass`, `Free Fallin' bass`, Wo.join(` `), 4, 4), riff: !0 },
  { ...K(`seen-the-rain-bass`, `Have You Ever Seen the Rain bass`, Go.join(` `), 4, 4), riff: !0 },
  { ...K(`let-it-be-bass`, `Let It Be bass`, qo.join(` `), 4, 4), riff: !0 },
  { ...K(`horse-with-no-name-bass`, `A Horse with No Name bass`, Jo.join(` `), 2, 4), riff: !0 },
  { ...K(`stand-by-me-bass`, `Stand By Me bass`, Yo.join(` `), 2, 4), riff: !0 },
  {
    ...K(`sultans-of-swing-bass-2`, `Sultans of Swing bass`, s, 4, 4),
    riff: !0,
    tieAcrossBars: !0,
  },
  { ...K(`seven-nation-army-bass`, `Seven Nation Army bass`, es.join(` `), 6, 4), riff: !0 },
  {
    ...K(`seven-nation-army-strum-bass`, `Seven Nation Army bass (build)`, ts.join(` `), 6, 4),
    riff: !0,
  },
  {
    ...K(`teen-spirit-pick-bass`, `Smells Like Teen Spirit bass (verse)`, rs.join(` `), 4, 4),
    riff: !0,
  },
  { ...K(`teen-spirit-bass`, `Smells Like Teen Spirit bass`, as.join(` `), 4, 4), riff: !0 },
  { ...K(`sweet-child-bass`, `Sweet Child O' Mine bass`, os.join(` `), 4, 4), riff: !0 },
  {
    ...K(`sweet-child-chorus-bass`, `Sweet Child O' Mine bass (chorus)`, ss.join(` `), 4, 4),
    riff: !0,
  },
  { ...K(`iris-bass`, `Iris bass`, ls.join(` `), 4, 3), riff: !0 },
  { ...K(`iris-strum-bass`, `Iris bass (intro and chorus)`, ps.join(` `), 4, 4), riff: !0 },
  { ...K(`only-exception-bass`, `The Only Exception bass`, ms.join(` `), 3, 3), riff: !0 },
  {
    ...K(
      `lies-bass`,
      `Lies bass`,
      `R ~ ~ ~ R ~ R ~ ~ ~ ~ ~ ~ ~ ~ ~ `.repeat(4) + `R ~ ~ ~ ~ ~ ~ ~ R ~ ~ ~ ~ ~ ~ ~ `.repeat(4),
      4,
      4,
    ),
    riff: !0,
  },
  {
    ...K(
      `come-as-you-are-bass`,
      `Come As You Are bass`,
      [
        `8 ~ b3^ 8 b3^ 8 8 7`,
        `R 5 R R ~ 5 R A`,
        `8 ~ b3^ 8 b3^ 8 8 7`,
        `R 5 R R ~ 5 R R`,
        `R ~ R R ~ R R ~`,
        `R R R R R R R R`,
        `R ~ R R ~ R R ~`,
        `R R R R R R R R`,
        `R ~ R R ~ R R ~`,
        `R R R R R R R 5`,
        `R ~ R R ~ R R ~`,
        `R R R R R R 5 b6`,
      ].join(` | `),
      2,
      4,
    ),
    riff: !0,
  },
  {
    ...K(
      `come-as-you-are-chorus-bass`,
      `Come As You Are bass (chorus)`,
      [
        `R ~ R R ~ R R ~`,
        `R R R R R R R 5`,
        `R ~ R R ~ R R ~`,
        `R R R R R R R 5`,
        `R ~ R R ~ R R ~`,
        `R R R R R R R 5`,
        `R ~ R R ~ R R ~`,
        `R R R R R R R 5`,
        `R R R R R R R 2`,
        `R R R R R R b7, 5,`,
        `R R R R R R R 2`,
        `R R R R R R b7, 5,`,
        `R R R R R R R 2`,
        `R R R R R R b7, 5,`,
        `R R R R R R R 2`,
        `R R R R R R 2 b3`,
      ].join(` | `),
      2,
      4,
    ),
    riff: !0,
  },
  {
    ...K(
      `nothing-else-matters-intro-bass`,
      `Nothing Else Matters bass (intro)`,
      Ot((e) =>
        e === 6
          ? [, , , , , ,].fill(`~`)
          : [
              ...(e === 18
                ? `R ~ ~ ~ ~ ~ R ~ ~ ~ ~ ~ R ~ ~ ~ L ~`
                : `R ~ ~ ~ ~ ~ R ~ ~ ~ L ~`
              ).split(` `),
            ],
      ).join(` `),
      4,
      3,
    ),
    riff: !0,
  },
  {
    ...K(
      `enter-sandman-bass`,
      `Enter Sandman bass`,
      [
        `- - - - - - - -`,
        `- - - - - - - -`,
        `- - - - - - - -`,
        `- - - - - - - -`,
        `R R R b5 4 4 R R`,
        `R R R b5 4 4 R R`,
        `R R R b5 4 4 4 R`,
        `~ R 2 R 2 b3 2 R`,
        `~ R R b5 4 4 4 R`,
        `R R R b5 4 4 4 R`,
        `R R R b5 4 4 R R`,
        `~ R 2 R 2 b3 2 R`,
      ].join(` | `),
      2,
      4,
    ),
    riff: !0,
  },
  ...O.flatMap((e) => e.basses),
];
function Cs(e) {
  let t = e?.song;
  if (!t) return null;
  if (t.bass !== void 0) return t.bass;
  let n = Q(t.pattern);
  return Ts[(n ? Oo(n, `ballad`) : `ballad`) ?? `ballad`] ?? `ballad`;
}
function ws(e) {
  let t = e?.song;
  if (!t) return null;
  if (t.drumPart && Ps(t.drumPart)) return t.drumPart;
  if (t.drums || $s(e.id)) return t.drums;
  let n = Q(t.pattern),
    r = Ps(n ? Oo(n, `ballad`) : `ballad`);
  return r && ko(r, e) ? r.id : (wt.find((t) => ko(t, e))?.id ?? null);
}
var Ts = {
    'rock-8ths': `rock-lead`,
    pop: `pop-push`,
    ballad: `ballad`,
    'funk-16ths': `funk`,
    shuffle: `shuffle`,
    reggae: `reggae`,
    bossa: `bossa`,
    country: `root-fifth`,
    punk: `root-8ths`,
    'ballad-68': `six-eight`,
    waltz: `waltz`,
    'jazz-waltz': `waltz`,
    'ballad-128': `twelve-eight`,
    'rock-ballad-68': `six-eight-16`,
    'two-four': `two-beat`,
    cajon: `pop-push`,
  },
  Es = {
    A: { root: `A`, quality: `maj`, frets: [null, 0, 2, 2, 2, 0] },
    Bm: { root: `B`, quality: `min`, frets: [null, 2, 4, 4, 3, 2] },
    D: { root: `D`, quality: `maj`, frets: [null, null, 0, 2, 3, 2] },
  },
  Ds = {
    G: { root: `G`, quality: `maj`, frets: [3, 2, 0, 0, 0, 3] },
    C: { root: `C`, quality: `maj`, frets: [null, 3, 2, 0, 1, 0] },
    D: { root: `D`, quality: `maj`, frets: [null, null, 0, 2, 3, 2] },
    D7: { root: `D`, quality: `7`, frets: [null, null, 0, 2, 1, 2] },
    Em: { root: `E`, quality: `min`, frets: [0, 2, 2, 0, 0, 0] },
  },
  Z = (e, t, n) => ({ id: e, name: t, bars: n }),
  Os = {
    D5: {
      root: `D`,
      quality: `5`,
      frets: [null, 5, 0, null, 3, null],
      fingers: [null, 4, 0, null, 3, null],
    },
    'D5/E': {
      root: `D`,
      quality: `5`,
      bass: `E`,
      frets: [0, null, 0, null, 3, null],
      fingers: [0, null, 0, null, 3, null],
    },
    G5: {
      root: `G`,
      quality: `5`,
      frets: [3, null, 0, null, 3, null],
      fingers: [2, null, 0, null, 3, null],
    },
    'D5/A': {
      root: `D`,
      quality: `5`,
      bass: `A`,
      frets: [null, 0, 0, null, 3, null],
      fingers: [null, 0, 0, null, 3, null],
    },
    'D5/B': {
      root: `D`,
      quality: `5`,
      bass: `B`,
      frets: [null, 2, 0, null, 3, null],
      fingers: [null, 1, 0, null, 3, null],
    },
    Bm: {
      root: `B`,
      quality: `min`,
      frets: [null, 2, 4, 4, 3, 2],
      fingers: [null, 1, 3, 4, 2, 1],
      barre: { fret: 2, from: 1, to: 5 },
    },
    Aadd9: {
      root: `A`,
      quality: `add9`,
      frets: [null, 0, 4, 4, 2, 0],
      fingers: [null, 0, 3, 4, 1, 0],
    },
    G: { root: `G`, quality: `maj`, frets: [3, 2, 0, 0, 3, 3], fingers: [2, 1, 0, 0, 3, 4] },
  },
  ks = {
    'D5/B': Os[`D5/B`],
    G5: {
      root: `G`,
      quality: `5`,
      frets: [3, null, 0, 0, 3, null],
      fingers: [1, null, 0, 0, 2, null],
    },
    Bm: Os.Bm,
    Aadd9: Os.Aadd9,
    G: Os.G,
  },
  As = ca(
    yr([
      {
        ...Z(`rush-e`, `Rush E (Sheet Music Boss)`, [
          `E`,
          `E`,
          `E`,
          `Am`,
          `Am`,
          `Am`,
          `E Am@8`,
          `B7 E@8`,
          `Am`,
          `Am`,
          `Dm Am@4 E@8 Am@12`,
          `E Am@8`,
          `Dm`,
          `Am`,
          `E`,
          `Am`,
          `Dm`,
          `Am`,
          `Dm E@8`,
          `Am`,
        ]),
        song: {
          group: `Rush E (Sheet Music Boss)`,
          variant: t(`Picking`),
          added: `2026-10-22`,
          key: `Am`,
          bpm: 77,
          pattern: { kind: `pick`, id: `rush-e` },
          drums: null,
          bass: `root-quarters`,
          heldTops: !1,
          capo: 0,
          instrument: `acoustic`,
          voicings: {
            Am: { root: `A`, quality: `min`, frets: [null, 0, 2, 2, 1, 0] },
            E: { root: `E`, quality: `maj`, frets: [0, 2, 2, 1, 0, 0] },
            Dm: { root: `D`, quality: `min`, frets: [null, null, 0, 2, 3, 1] },
            B7: { root: `B`, quality: `7`, frets: [null, 2, 1, 2, 0, 2] },
          },
        },
      },
      {
        ...Z(
          `seen-the-rain`,
          `Have You Ever Seen the Rain (Creedence Clearwater Revival)`,
          `Am.F.C.G.C.C.C.C.C.C.G.G.C.C.F.G.C C/B.Am Am/G.F.G.C C/B.Am Am/G.F.G.C.C`.split(`.`),
        ),
        song: {
          group: `Have You Ever Seen the Rain (Creedence Clearwater Revival)`,
          variant: t(`Strum`),
          added: `2026-11-11`,
          dev: !0,
          key: `C`,
          bpm: 116,
          pattern: { kind: `strum`, id: `seen-the-rain-strum` },
          drums: null,
          drumPart: `seen-the-rain-drums`,
          bass: `seen-the-rain-bass`,
          heldTops: !1,
          capo: 0,
          instrument: `acoustic`,
          voicings: {
            C: { root: `C`, quality: `maj`, frets: [null, 3, 2, 0, 1, 0] },
            'C/B': {
              root: `C`,
              quality: `maj`,
              bass: `B`,
              frets: [null, 2, 2, 0, 1, 0],
              fingers: [null, 3, 2, 0, 1, 0],
            },
            Am: { root: `A`, quality: `min`, frets: [null, 0, 2, 2, 1, 0] },
            'Am/G': {
              root: `A`,
              quality: `min`,
              bass: `G`,
              frets: [3, 0, 2, 2, 1, 0],
              fingers: [4, 0, 2, 3, 1, 0],
            },
            F: { root: `F`, quality: `maj`, frets: [1, 3, 3, 2, 1, 1] },
            G: { root: `G`, quality: `maj`, frets: [3, 2, 0, 0, 0, 3] },
          },
        },
      },
      {
        ...Z(`free-fallin`, `Free Fallin' (Tom Petty)`, [
          `D Gsus2/D@6`,
          `Gsus2/D D@2 Asus4@6`,
          `D Gsus2/D@6`,
          `Gsus2/D D@2 Asus4@6`,
          `D Gsus2/D@6`,
          `Gsus2/D D@2 Asus4@6`,
          `D Gsus2/D@6`,
          `Gsus2/D D@2 Asus4@6`,
        ]),
        song: {
          group: `Free Fallin' (Tom Petty)`,
          variant: t(`Strum`),
          added: `2026-11-10`,
          key: `D`,
          bpm: 84,
          pattern: { kind: `strum`, id: `free-fallin-strum` },
          drums: null,
          drumPart: `free-fallin-drums`,
          bass: `free-fallin-bass`,
          heldTops: !1,
          capo: 3,
          instrument: `acoustic`,
          voicings: {
            D: {
              root: `D`,
              quality: `maj`,
              frets: [null, null, 0, 2, 3, 2],
              fingers: [null, null, 0, 1, 3, 2],
            },
            'Gsus2/D': {
              root: `G`,
              quality: `sus2`,
              bass: `D`,
              frets: [null, null, 0, 2, 3, 3],
              fingers: [null, null, 0, 1, 3, 4],
            },
            Asus4: {
              root: `A`,
              quality: `sus4`,
              frets: [null, 0, 0, 2, 3, 0],
              fingers: [null, 0, 0, 1, 3, 0],
            },
          },
        },
      },
      {
        ...Z(`jolene-pick`, `Jolene (Dolly Parton)`, [`Am`, `Am`, `Am C`, `G Am`, `G`]),
        song: {
          group: `Jolene (Dolly Parton)`,
          variant: t(`Picking`),
          added: `2026-11-09`,
          key: `Am`,
          bpm: 85,
          pattern: { kind: `pick`, id: `jolene-pick` },
          drums: null,
          bass: `jolene-bass`,
          heldTops: !1,
          capo: 4,
          instrument: `acoustic`,
          voicings: {
            Am: { root: `A`, quality: `min`, frets: [null, 0, 2, 2, 1, 0] },
            C: { root: `C`, quality: `maj`, frets: [null, 3, 2, 0, 1, 0] },
            G: { root: `G`, quality: `maj`, frets: [3, 2, 0, 0, 0, 3] },
          },
        },
      },
      {
        ...Z(`whats-up`, `What's Up (4 Non Blondes)`, [`A`, `Bm`, `D`, `A`]),
        song: {
          group: `What's Up (4 Non Blondes)`,
          variant: t(`Strum`),
          added: `2026-11-05`,
          key: `A`,
          bpm: 67,
          pattern: { kind: `strum`, id: `whats-up-strum` },
          drums: null,
          bass: `whats-up-bass`,
          heldTops: !1,
          capo: 0,
          instrument: `acoustic`,
          band: !0,
          bandFrom: 5,
          partner: `whats-up-pick`,
          voicings: Es,
        },
      },
      {
        ...Z(`whats-up-pick`, `What's Up (4 Non Blondes)`, [
          `A`,
          `Bm`,
          `D`,
          `A`,
          `A`,
          `Bm`,
          `D`,
          `A`,
        ]),
        song: {
          group: `What's Up (4 Non Blondes)`,
          variant: t(`Picking`),
          added: `2026-11-05`,
          key: `A`,
          bpm: 67,
          pattern: { kind: `pick`, id: `whats-up-pick` },
          drums: null,
          bass: `whats-up-pick-bass`,
          heldTops: !1,
          capo: 0,
          instrument: `electric`,
          preset: `crunch`,
          guitar: `lp-bridge`,
          amp: { gain: 0.4, level: 0.82 },
          delay: { mix: 0.3, timeMs: 448, feedback: 0.25 },
          band: !0,
          bandFrom: 5,
          partner: `whats-up`,
          voicings: Es,
        },
      },
      {
        ...Z(
          `autumn-leaves`,
          `Autumn Leaves (Chet Atkins)`,
          `Am.D.G.C.F#dim.B7.Em.Em.Am.D.G.C.F#dim.B7.Em Am.Em.B7.B7.Em.Em.D7.D7.G.G.F#dim B7.B7 B7/A.Em Em/D#.Em/D Em/C#.C.B7.Em Am.Em`.split(
            `.`,
          ),
        ),
        song: {
          group: `Autumn Leaves (Chet Atkins)`,
          variant: t(`Picking`),
          added: `2026-11-11`,
          key: `Em`,
          bpm: 108,
          pattern: { kind: `pick`, id: `autumn-leaves` },
          drums: null,
          bass: `long`,
          heldTops: !1,
          capo: 4,
          instrument: `acoustic`,
          reverb: { mix: 0.21, type: `hall` },
          delay: { mix: 0.22, timeMs: 280, feedback: 0.3 },
          voicings: $a,
          barVoicings: [
            ...Array(13).fill(void 0),
            { ...$a, B7: eo },
            void 0,
            void 0,
            { ...$a, B7: to },
            { ...$a, B7: to },
            ...[, , , , , ,].fill(void 0),
            { ...$a, 'F#dim': no },
            void 0,
            { ...$a, Em: ro },
          ],
        },
      },
      {
        ...Z(`brown-eyed-girl-riff`, `Brown Eyed Girl (Van Morrison)`, [
          `G`,
          `C`,
          `G`,
          `D`,
          `G`,
          `C`,
          `G`,
          `D`,
          `G`,
          `C`,
          `G`,
          `D7`,
        ]),
        song: {
          group: `Brown Eyed Girl (Van Morrison)`,
          variant: t(`Picking`),
          added: `2026-11-03`,
          dev: !0,
          key: `G`,
          bpm: 151,
          pattern: { kind: `pick`, id: `brown-eyed-girl-riff` },
          drums: null,
          bass: `brown-eyed-girl-bass`,
          heldTops: !1,
          capo: 0,
          instrument: `acoustic`,
          voicings: {
            ...Ds,
            G: {
              root: `G`,
              quality: `maj`,
              frets: [null, null, 5, 4, 3, 3],
              fingers: [null, null, 3, 2, 1, 1],
              barre: { fret: 3, from: 4, to: 5 },
            },
          },
        },
      },
      {
        ...Z(`brown-eyed-girl`, `Brown Eyed Girl (Van Morrison)`, [
          `G`,
          `C`,
          `G`,
          `D`,
          `G`,
          `C`,
          `G`,
          `D7`,
          `C`,
          `D7`,
          `G`,
          `Em`,
          `C`,
          `D7`,
          `G`,
          `D`,
        ]),
        song: {
          group: `Brown Eyed Girl (Van Morrison)`,
          variant: t(`Strum`),
          added: `2026-11-03`,
          dev: !0,
          key: `G`,
          bpm: 151,
          pattern: { kind: `strum`, id: `brown-eyed-girl-strum` },
          drums: null,
          bass: `brown-eyed-girl-strum-bass`,
          heldTops: !1,
          capo: 0,
          instrument: `acoustic`,
          voicings: Ds,
        },
      },
      {
        ...Z(`draw-you-out`, `Draw You Out (Noah Kahan)`, [`C`, `Am`, `F`, `G`]),
        song: {
          group: `Draw You Out (Noah Kahan)`,
          variant: t(`Strum`),
          added: `2026-11-03`,
          dev: !0,
          key: `C`,
          bpm: 110,
          pattern: { kind: `strum`, id: `folk` },
          drums: null,
          bass: `ballad`,
          heldTops: !1,
          capo: 0,
          instrument: `acoustic`,
          voicings: {
            C: { root: `C`, quality: `maj`, frets: [null, 3, 2, 0, 1, 0] },
            Am: { root: `A`, quality: `min`, frets: [null, 0, 2, 2, 1, 0] },
            F: { root: `F`, quality: `maj`, frets: [1, 3, 3, 2, 1, 1] },
            G: { root: `G`, quality: `maj`, frets: [3, 2, 0, 0, 0, 3] },
          },
        },
      },
      {
        ...Z(`landslide-pick`, `Landslide (Fleetwood Mac)`, [
          `C G/B@8`,
          `Am7 G/B@8`,
          `C G/B@8`,
          `Am7 G/B@8`,
          `G D/F#@8`,
          `Em`,
          `C G/B@8`,
          `Am7 D/F#@8`,
          `G D/F#@8`,
          `Em`,
          `C G/B@8`,
          `Am7 G/B@12`,
        ]),
        song: {
          group: `Landslide (Fleetwood Mac)`,
          variant: t(`Picking`),
          added: `2026-11-02`,
          key: `C`,
          bpm: 80,
          pattern: { kind: `pick`, id: `landslide-pick` },
          drums: null,
          bass: `ballad`,
          heldTops: !1,
          capo: 3,
          instrument: `acoustic`,
          voicings: {
            C: { root: `C`, quality: `maj`, frets: [null, 3, 2, 0, 1, 0] },
            'G/B': {
              root: `G`,
              quality: `maj`,
              frets: [null, 2, 0, 0, 3, 3],
              fingers: [null, 1, 0, 0, 3, 4],
            },
            Am7: { root: `A`, quality: `m7`, frets: [null, 0, 2, 0, 1, 0] },
            G: {
              root: `G`,
              quality: `maj`,
              frets: [3, null, 0, 0, 0, 3],
              fingers: [2, null, 0, 0, 0, 3],
            },
            'D/F#': {
              root: `D`,
              quality: `maj`,
              frets: [2, null, 0, 2, 3, null],
              fingers: [2, null, 0, 3, 4, null],
            },
            Em: { root: `E`, quality: `min`, frets: [0, 2, 2, 0, 0, 0] },
          },
        },
      },
      {
        ...Z(`river-flows-pick`, `River Flows in You (Yiruma)`, [
          `Em7`,
          `Cadd9`,
          `Cadd9`,
          `Em7`,
          `Cadd9`,
          `G`,
          `D`,
          `Em7`,
          `Cadd9`,
          `G`,
          `D`,
          `Em7`,
          `Cadd9`,
          `G`,
          `D`,
          `Em7`,
          `Cadd9`,
          `G`,
          `D`,
        ]),
        song: {
          group: `River Flows in You (Yiruma)`,
          variant: t(`Picking`),
          added: `2026-10-27`,
          key: `G`,
          bpm: 130,
          pattern: { kind: `pick`, id: `river-flows-pick` },
          drums: null,
          bass: `ballad`,
          heldTops: !1,
          capo: 2,
          voicings: {
            Em7: {
              root: `E`,
              quality: `m7`,
              frets: [0, 2, 2, 0, 3, 3],
              fingers: [0, 1, 2, 0, 3, 4],
            },
            Cadd9: {
              root: `C`,
              quality: `add9`,
              frets: [null, 3, 2, 0, 3, 3],
              fingers: [null, 2, 1, 0, 3, 4],
            },
            G: {
              root: `G`,
              quality: `maj`,
              frets: [3, 2, 0, 0, 3, 3],
              fingers: [2, 1, 0, 0, 3, 4],
            },
            D: { root: `D`, quality: `maj`, frets: [null, null, 0, 2, 3, 2] },
          },
        },
      },
      {
        ...Z(`lies-strum`, `Lies (Zach Bryan & Lana Del Rey)`, [
          `C Dm@4 Am@6`,
          `Am G@4 F@6`,
          `C Dm@4 Am@6`,
          `Am G@4 F@6`,
          `C G@7`,
          `Am F@7`,
          `C G@7`,
          `Am F@7`,
        ]),
        song: {
          group: `Lies (Zach Bryan & Lana Del Rey)`,
          variant: t(`Strum`),
          added: `2026-10-25`,
          key: `C`,
          bpm: 65,
          pattern: { kind: `strum`, id: `lies-strum` },
          drums: null,
          bass: `lies-bass`,
          heldTops: !1,
          capo: 0,
          strings: { part: `lies-strings`, on: !0 },
          voicings: La,
        },
      },
      {
        ...Z(
          `only-exception`,
          `The Only Exception (Paramore)`,
          `B.B.B.B.F#m11.F#m11.E.E.Badd11.Badd11.Badd11.Badd11.F#m11.F#m11.E.E.C#m11.C#m11.C#m11.C#m11.Badd11.Badd11.F#7add11.F#7add11.C#m11.C#m11.C#m11.C#m11.Badd11.Badd11.F#7add11.F#7add11`.split(
            `.`,
          ),
        ),
        song: {
          group: `The Only Exception (Paramore)`,
          variant: t(`Strum`),
          added: `2026-10-20`,
          key: `B`,
          bpm: 138,
          pattern: { kind: `pick`, id: `only-exception-strum` },
          drums: null,
          drumPart: `only-exception-drums`,
          bass: `only-exception-bass`,
          heldTops: !1,
          capo: 0,
          voicings: {
            B: {
              root: `B`,
              quality: `maj`,
              frets: [7, 9, 9, 8, 0, null],
              fingers: [1, 3, 4, 2, 0, null],
            },
            Badd11: {
              root: `B`,
              quality: `maj`,
              frets: [7, 9, 9, 8, 0, 0],
              fingers: [1, 3, 4, 2, 0, 0],
            },
            'F#m11': {
              root: `F#`,
              quality: `m7`,
              frets: [2, 4, 4, 2, 0, 0],
              fingers: [1, 3, 4, 1, 0, 0],
              barre: { fret: 2, from: 0, to: 3 },
            },
            E: {
              root: `E`,
              quality: `maj`,
              frets: [0, 2, 2, 1, 0, 0],
              fingers: [0, 2, 3, 1, 0, 0],
            },
            'C#m11': {
              root: `C#`,
              quality: `m7`,
              frets: [9, 11, 9, 11, 0, 0],
              fingers: [1, 3, 1, 4, 0, 0],
              barre: { fret: 9, from: 0, to: 2 },
            },
            'F#7add11': {
              root: `F#`,
              quality: `7`,
              frets: [2, 4, 4, 3, 0, 0],
              fingers: [1, 3, 4, 2, 0, 0],
            },
          },
        },
      },
      {
        ...Z(`iris-pick`, `Iris (Goo Goo Dolls)`, [
          `D5 D5/E@6`,
          `G5`,
          `D5/B D5/A@6`,
          `G5`,
          `D5 D5/E@6`,
          `G5`,
          `D5/B D5/A@6`,
          `G5`,
        ]),
        song: {
          group: `Iris (Goo Goo Dolls)`,
          variant: t(`Picking`),
          added: `2026-10-19`,
          key: `Bm`,
          bpm: 78,
          pattern: { kind: `pick`, id: `iris-pick` },
          drums: null,
          drumPart: `iris-verse-drums`,
          bass: `iris-bass`,
          heldTops: !1,
          capo: 0,
          voicings: Os,
        },
      },
      {
        ...Z(`iris`, `Iris (Goo Goo Dolls)`, [
          `Bm Aadd9@6 G@12`,
          `G Bm@8 Aadd9@14`,
          `Aadd9 G@4`,
          `Bm Aadd9@6 G@12`,
          `G Bm@8 Aadd9@14`,
          `Aadd9 G@4`,
          `D5/B`,
          `G5`,
          `D5/B`,
          `G5`,
        ]),
        song: {
          group: `Iris (Goo Goo Dolls)`,
          variant: t(`Strum`),
          added: `2026-10-19`,
          key: `Bm`,
          bpm: 78,
          pattern: { kind: `pick`, id: `iris-strum` },
          drums: null,
          drumPart: `iris-strum-drums`,
          bass: `iris-strum-bass`,
          heldTops: !1,
          capo: 0,
          voicings: ks,
        },
      },
      {
        ...Z(`blackbird-pick`, `Blackbird (The Beatles)`, da),
        song: {
          group: `Blackbird (The Beatles)`,
          variant: t(`Picking`),
          added: `2026-10-16`,
          key: `G`,
          bpm: 96,
          pattern: { kind: `pick`, id: `blackbird-pick` },
          drums: null,
          bass: `two-beat`,
          heldTops: !1,
          capo: 0,
          voicings: _o,
        },
      },
      {
        ...Z(`blackbird`, `Blackbird (The Beatles)`, da),
        song: {
          group: `Blackbird (The Beatles)`,
          variant: t(`Strum`),
          added: `2026-10-16`,
          key: `G`,
          bpm: 96,
          pattern: { kind: `strum`, id: `blackbird-strum` },
          drums: null,
          bass: `two-beat`,
          heldTops: !1,
          capo: 0,
          voicings: vo,
        },
      },
      {
        ...Z(`seven-nation-army-riff`, `Seven Nation Army (The White Stripes)`, [
          `E5`,
          `C5 B5`,
          `E5`,
          `C5 B5`,
          `E5 G@8`,
          `C5 B5@8`,
          `E5 G@8`,
          `C B@8`,
        ]),
        song: {
          group: `Seven Nation Army (The White Stripes)`,
          variant: t(`Picking`),
          added: `2026-11-23`,
          key: `Em`,
          bpm: 124,
          pattern: { kind: `pick`, id: `seven-nation-army-riff` },
          drums: null,
          drumPart: `seven-nation-army-drums`,
          bass: `seven-nation-army-bass`,
          heldTops: !1,
          capo: 0,
          instrument: `electric`,
          preset: `crunch`,
          guitar: `tele-neck`,
          partner: `seven-nation-army-riff-lead`,
          band: !0,
          bandFrom: 3,
          partnerOnClock: !0,
          strings: { fromBar: 9 },
          next: `seven-nation-army`,
          drumVolume: 1,
          amp: { gain: 0.01, tone: 0.58, level: 0.52 },
          eq: { low: 2, mid: 1, high: 0 },
          delay: { mix: 0, timeMs: 300, feedback: 0.2 },
          reverb: { mix: 0.035, type: `room` },
          voicings: Ma,
          rig: ja,
        },
      },
      {
        ...Z(`seven-nation-army-riff-lead`, `Seven Nation Army (The White Stripes)`, [
          `E5`,
          `C5 B5`,
          `E5`,
          `C5 B5`,
          `E5 G5@8`,
          `C5 B5@8`,
          `E5 G5@8`,
          `C5 B5@8`,
        ]),
        song: {
          group: `Seven Nation Army (The White Stripes)`,
          variant: t(`Lead`),
          hidden: !0,
          key: `Em`,
          bpm: 124,
          pattern: { kind: `pick`, id: `seven-nation-army-lead-riff` },
          drums: null,
          bass: `seven-nation-army-bass`,
          heldTops: !1,
          capo: 0,
          ...Na,
        },
      },
      {
        ...Z(`seven-nation-army-lead`, `Seven Nation Army (The White Stripes)`, [
          `G5`,
          `A5`,
          `E5 G5@8`,
          `C5 B5@8`,
          `E5 G5@8`,
          `C5 B5@8`,
          `E5 G5@8`,
          `C5 B5@8`,
          `E5 G5@8`,
          `C5 B5@8`,
        ]),
        song: {
          group: `Seven Nation Army (The White Stripes)`,
          variant: t(`Lead`),
          hidden: !0,
          key: `Em`,
          bpm: 124,
          pattern: { kind: `pick`, id: `seven-nation-army-lead` },
          drums: null,
          bass: `seven-nation-army-strum-bass`,
          heldTops: !1,
          capo: 0,
          ...Na,
        },
      },
      {
        ...Z(`seven-nation-army`, `Seven Nation Army (The White Stripes)`, [
          `G5`,
          `A5 A`,
          `E5 G@8`,
          `C5 B5@8`,
          `E5 G@8`,
          `C B@8`,
          `E5 G@8`,
          `C5 B5@8`,
          `E5 G@8`,
          `C B@8`,
        ]),
        song: {
          group: `Seven Nation Army (The White Stripes)`,
          variant: t(`Strum`),
          added: `2026-11-23`,
          key: `Em`,
          bpm: 124,
          pattern: { kind: `pick`, id: `seven-nation-army-strum` },
          drums: null,
          drumPart: `seven-nation-army-build-drums`,
          bass: `seven-nation-army-strum-bass`,
          heldTops: !1,
          capo: 0,
          instrument: `electric`,
          preset: `crunch`,
          guitar: `tele-neck`,
          partner: `seven-nation-army-lead`,
          drumVolume: 1,
          amp: { gain: 0.01, tone: 0.58, level: 0.52 },
          eq: { low: 2, mid: 1, high: 0 },
          delay: { mix: 0, timeMs: 300, feedback: 0.2 },
          reverb: { mix: 0.035, type: `room` },
          voicings: Ma,
          rig: ja,
        },
      },
      {
        ...Z(`teen-spirit-pick`, `Smells Like Teen Spirit (Nirvana)`, [
          `F5 Bb5@10`,
          `Ab5 Db5@10`,
          `F5 Bb5@10`,
          `Ab5 Db5@10`,
          `F5 Bb5@10`,
          `Ab5 Db5@10`,
          `F5 Bb5@10`,
          `Ab5 Db5@10`,
          `F5/C`,
          `F5/C`,
          `F5/C`,
          `F5/C`,
          `F5/C`,
          `F5/C`,
          `F5/C`,
          `F5/C`,
        ]),
        song: {
          group: `Smells Like Teen Spirit (Nirvana)`,
          variant: t(`Picking`),
          added: `2026-11-17`,
          key: `Fm`,
          bpm: 117,
          pattern: { kind: `pick`, id: `teen-spirit-pick` },
          drums: null,
          drumPart: `teen-spirit-drums`,
          bass: `teen-spirit-pick-bass`,
          heldTops: !1,
          capo: 0,
          instrument: `electric`,
          preset: `crunch`,
          guitar: `tele-bridge`,
          band: !0,
          next: `teen-spirit-riff`,
          strings: { fromBar: 4 },
          drumVolume: or ? 0.85 : 1,
          ...(or ? { bassVolume: 0.35 } : {}),
          vibrato: 40,
          rig: {
            record: {
              guitarTone: 1,
              extraDriveDb: [-4, -4],
              atDrive: 0.2,
              highCutHz: 2e4,
              curveDb: [
                -15.62, -6.39, -8.9, -5.43, -8.34, 0.12, -5.82, -6.85, -4.8, -2.65, -2.87, 4.85,
                8.37, 10.15, 10, 2.33, 1.02, -7.76, -7.76,
              ],
              lowFallDb: 24,
              ambience: 1,
              levelDb: 0.65 + sr + lr,
            },
            records: {
              riff: {
                guitarTone: 1,
                extraDriveDb: [0, 0],
                atDrive: 0.8,
                highCutHz: 2e4,
                curveDb: [
                  -3.7, -4.58, -3.78, -1.02, -5.49, -3.8, -9.82, -11.19, -15.27, -10.87, -9.24,
                  2.52, 4.39, 8.06, 2.36, 8.28, 5.34, 0.56, 4.39,
                ],
                space: { url: `/MyGuitar/ir/side-width.flac`, db: -10.28 },
                ambience: 1,
                levelDb: -7.07 + sr + lr,
                topDb: cr,
              },
            },
          },
          voicings: Ra,
        },
      },
      {
        ...Z(`teen-spirit-riff`, `Smells Like Teen Spirit (Nirvana)`, [
          `F5 Bb5@10`,
          `Ab5 Db5@10`,
          `F5 Bb5@10`,
          `Ab5 Db5@10`,
          `F5 Bb5@10`,
          `Ab5 Db5@10`,
          `F5 Bb5@10`,
          `Ab5 Db5@10`,
          `F5 Bb5@10`,
          `Ab5 Db5@10`,
          `F5 Bb5@10`,
          `Ab5 Db5@10`,
          `F5 F#5@6`,
          `F5 Bb5@8 A5@12 Ab5@14`,
          `F5 F#5@6`,
          `F5 Bb5@8 A5@12 Ab5@14`,
        ]),
        song: {
          group: `Smells Like Teen Spirit (Nirvana)`,
          variant: t(`Strum`),
          added: `2026-11-17`,
          key: `Fm`,
          bpm: 117,
          pattern: { kind: `pick`, id: `teen-spirit-riff` },
          drums: null,
          drumPart: `teen-spirit-chorus-drums`,
          bass: `teen-spirit-bass`,
          heldTops: !1,
          capo: 0,
          instrument: `electric`,
          preset: `classic-rock`,
          guitar: `tele-bridge`,
          band: !0,
          drumVolume: or ? 0.85 : 1,
          ...(or ? { bassVolume: 0.35 } : {}),
          vibrato: 40,
          amp: { gain: 0.8, tone: 0.45, level: 0.53 },
          rig: {
            record: {
              guitarTone: 1,
              extraDriveDb: [0, 0],
              atDrive: 0.8,
              highCutHz: 2e4,
              curveDb: [
                -3.76, -5.24, -3.2, -1.49, -5.38, -4.54, -10.26, -12.33, -16.19, -11.38, -9.41,
                2.27, 4.48, 8.01, 2.54, 8.37, 5.46, 0.75, 4.59,
              ],
              space: { url: `/MyGuitar/ir/side-width.flac`, db: -10.28 },
              ambience: 1,
              levelDb: -5.42 + sr + lr,
              topDb: cr,
            },
          },
          voicings: Ra,
          barVoicings: [...Array(12).fill(void 0), ...[, , , ,].fill({ ...Ra, ...za })],
        },
      },
      {
        ...Z(
          `sweet-child-riff`,
          `Sweet Child O' Mine (Guns N' Roses)`,
          `DDCCGGDDDDCCGGDDDDCCGGDDDDCCGGDDDDCCGGDD`.split(``),
        ),
        song: {
          group: `Sweet Child O' Mine (Guns N' Roses)`,
          variant: t(`Picking`),
          added: `2026-10-29`,
          key: `D`,
          bpm: 125,
          pattern: { kind: `pick`, id: `sweet-child-riff` },
          drums: null,
          drumPart: `sweet-child-drums`,
          bass: `sweet-child-bass`,
          heldTops: !1,
          capo: 0,
          tuning: [39, 44, 49, 54, 58, 63],
          instrument: `electric`,
          preset: `crunch`,
          guitar: `lp-neck`,
          amp: { gain: 0.45, tone: 0.5, level: 0.5 },
          reverb: { mix: 0.4, type: `room` },
          rig: {
            guitarTone: 0.85,
            post: [
              { type: `highpass`, hz: 150, q: 0.5 },
              { type: `peaking`, hz: 360, q: 1.2, db: 5.6 },
              { type: `peaking`, hz: 1100, q: 1.65, db: -2.8 },
              { type: `peaking`, hz: 2300, q: 2, db: -3.1 },
              { type: `peaking`, hz: 3830, q: 1.45, db: 2.3 },
              { type: `lowpass`, hz: 4500, q: 1 },
            ],
            record: {
              guitarTone: 0.4,
              extraDriveDb: [7, 9.5],
              atDrive: 0.45,
              highCutHz: 6500,
              curveDb: [
                8.67, 10.9, 12.16, 5.26, -2.01, -4.19, -2.99, -2.39, -5.44, -4.13, 1.15, 3.16, 5.53,
                4.97, 2.39, 2.22, 2.14, -4.44, -0.82,
              ],
              space: { url: `/MyGuitar/ir/sweet-child-space.flac`, db: -44.18 },
              ambience: 0.5,
              levelDb: -0.9,
              notes: {
                dir: `/MyGuitar/samples/songs/sweet-child-record`,
                tokens: [`4:12`, `4:14`, `3:12`, `2:15`, `3:14`, `1:15`, `1:14`, `1:12`],
                gainDb: -18,
                cents: [
                  -2.8, -5.2, -3.7, -3.3, -6.8, 3.9, 0.1, -3.6, -6.3, -3.3, 1.3, -2, -3.8, 5.3, 2.3,
                  -9.9, 1, 4.9, 11.2, -3.1, -1.7, 8.7, 2.3, -8.7, -8.2, 1.5, 13, -8.4, -1.7, 9.9,
                  1.7, 2.3, -2.8, -5.2, -3.7, -3.3, -6.8, 3.9, 0.1, -3.6, -6.3, -3.3, 1.3, -2, -3.8,
                  5.3, 2.3, -9.9, -2.8, -5.2, -3.7, -3.3, -6.8, 3.9, 0.1, -3.6, -6.3, -3.3, 1.3, -2,
                  -3.8, 5.3, 2.3, -9.9,
                ],
              },
              ringOn: { tokens: [`4:12`], db: 0, firstOfBar: !0 },
              stop: { overlapSec: -0.002, tc: 0.005 },
            },
          },
          delay: Ba,
          band: !0,
          next: `sweet-child`,
          strings: { volume: 0.15, fromBar: 17 },
          bassVolume: 0.35,
          drumVolume: 0.7,
          voicings: Va,
        },
      },
      {
        ...Z(`sweet-child`, `Sweet Child O' Mine (Guns N' Roses)`, [
          `A5`,
          `C5`,
          `D`,
          `D`,
          `A5`,
          `C5`,
          `D`,
          `D`,
          `D`,
          `D`,
          `C`,
          `C`,
          `G`,
          `G`,
          `D`,
          `D`,
        ]),
        song: {
          group: `Sweet Child O' Mine (Guns N' Roses)`,
          variant: t(`Strum`),
          added: `2026-10-29`,
          key: `D`,
          bpm: 125,
          pattern: { kind: `pick`, id: `sweet-child-strum` },
          drums: null,
          drumPart: `sweet-child-chorus-drums`,
          bass: `sweet-child-chorus-bass`,
          heldTops: !1,
          capo: 0,
          tuning: [39, 44, 49, 54, 58, 63],
          instrument: `electric`,
          preset: `crunch`,
          guitar: `lp-bridge`,
          amp: { gain: 0.3 },
          delay: Ba,
          band: !0,
          strings: { volume: 0.15 },
          bassVolume: 0.35,
          drumVolume: 0.7,
          voicings: Va,
        },
      },
      {
        ...Z(`come-as-you-are-riff`, `Come As You Are (Nirvana)`, [
          `F#m`,
          `E`,
          `F#m`,
          `E`,
          `F#sus4`,
          `A`,
          `F#sus4`,
          `A`,
          `F#sus4`,
          `A`,
          `F#sus4`,
          `A`,
        ]),
        song: {
          group: `Come As You Are (Nirvana)`,
          variant: t(`Picking`),
          added: `2026-10-16`,
          dev: !0,
          key: `F#m`,
          bpm: 120,
          pattern: { kind: `pick`, id: `come-as-you-are-riff` },
          drums: null,
          drumPart: `come-as-you-are-drums`,
          bass: `come-as-you-are-bass`,
          heldTops: !1,
          capo: 0,
          tuning: [38, 43, 48, 53, 57, 62],
          instrument: `electric`,
          preset: `clean-electric`,
          guitar: `tele-neck`,
          voicings: yo,
        },
      },
      {
        ...Z(`come-as-you-are`, `Come As You Are (Nirvana)`, [
          `F#sus4`,
          `A`,
          `F#sus4`,
          `A`,
          `F#sus4`,
          `A`,
          `F#sus4`,
          `A`,
          `Bsus4`,
          `D`,
          `Bsus4`,
          `D`,
          `Bsus4`,
          `D`,
          `Bsus4`,
          `D`,
        ]),
        song: {
          group: `Come As You Are (Nirvana)`,
          variant: t(`Strum`),
          added: `2026-10-16`,
          dev: !0,
          key: `F#m`,
          bpm: 120,
          pattern: { kind: `pick`, id: `come-as-you-are-chorus` },
          drums: null,
          drumPart: `come-as-you-are-chorus-drums`,
          bass: `come-as-you-are-chorus-bass`,
          heldTops: !1,
          capo: 0,
          tuning: [38, 43, 48, 53, 57, 62],
          instrument: `electric`,
          preset: `crunch`,
          guitar: `tele-bridge`,
          voicings: yo,
        },
      },
      {
        ...Z(`enter-sandman-intro`, `Enter Sandman (Metallica)`, fa),
        song: {
          group: `Enter Sandman (Metallica)`,
          variant: t(`Picking`),
          added: `2026-11-17`,
          key: `Em`,
          bpm: 123,
          pattern: { kind: `pick`, id: `enter-sandman-intro` },
          drums: null,
          drumPart: `enter-sandman-drums`,
          bass: `enter-sandman-bass`,
          heldTops: !1,
          capo: 0,
          instrument: `electric`,
          preset: `crunch`,
          guitar: `tele-bridge`,
          voicings: xo,
          barVoicings: [...Array(7).fill(void 0), So, void 0, void 0, void 0, So],
          band: !0,
          vibrato: 40,
          amp: { gain: 0.8, tone: 0.45, level: 0.65 },
          rig: {
            record: {
              guitarTone: 1,
              extraDriveDb: [0, 0],
              atDrive: 0.8,
              highCutHz: 2e4,
              curveDb: [
                3.72, 6.89, 7.89, -5.64, -6.82, 3, -12.76, -14, -14.05, -11.01, -8.96, -4.67, 4.35,
                3.23, 3.99, 8.93, 12.23, 14, 14,
              ],
              lowFallDb: 20,
              space: { url: `/MyGuitar/ir/side-width.flac`, db: -13.28 },
              ambience: 1,
              levelDb: -0.62,
            },
            records: {
              riff: {
                guitarTone: 1,
                extraDriveDb: [0, 0],
                atDrive: 0.8,
                highCutHz: 2e4,
                curveDb: [
                  5.3, 7.57, 5.62, -4.31, -7.64, 0.4, 2.52, -13.91, -8.04, -11.32, -4.49, 3.91,
                  0.09, 2.52, 1.23, 2.01, 0.66, -1.02, 2.75,
                ],
                space: { url: `/MyGuitar/ir/side-width.flac`, db: -10.28 },
                ambience: 1,
                levelDb: -1.27,
              },
            },
          },
        },
      },
      {
        ...Z(`good-riddance-record`, `Good Riddance (Time of Your Life) (Green Day)`, [
          `G5`,
          `Csus2 D5`,
          `G5`,
          `Csus2 D5`,
          `Em D5`,
          `C G5`,
        ]),
        song: {
          group: `Good Riddance (Time of Your Life) (Green Day)`,
          variant: t(`Picking`),
          key: `G`,
          bpm: 95,
          pattern: { kind: `pick`, id: `good-riddance-pick` },
          drums: null,
          bass: `ballad`,
          heldTops: !1,
          voicings: {
            G5: {
              root: `G`,
              quality: `5`,
              frets: [3, null, 0, 0, 3, null],
              fingers: [2, null, 0, 0, 3, null],
            },
            Csus2: {
              root: `C`,
              quality: `sus2`,
              frets: [null, 3, null, 0, 3, null],
              fingers: [null, 2, null, 0, 3, null],
            },
            D5: {
              root: `D`,
              quality: `5`,
              frets: [null, null, 0, 2, 3, null],
              fingers: [null, null, 0, 1, 3, null],
            },
            Em: { root: `E`, quality: `min`, frets: [0, null, 2, 0, 0, null] },
            C: { root: `C`, quality: `maj`, frets: [null, 3, 2, 0, 1, null] },
          },
        },
      },
      {
        ...Z(`good-riddance`, `Good Riddance (Time of Your Life) (Green Day)`, [`I`, `IV V`]),
        song: {
          group: `Good Riddance (Time of Your Life) (Green Day)`,
          variant: t(`Strum`),
          key: `G`,
          bpm: 95,
          pattern: { kind: `strum`, id: `folk-16` },
          drums: null,
          bass: `ballad`,
          heldTops: !0,
        },
      },
      {
        ...Z(`wonderwall-tab`, `Wonderwall (Oasis)`, [`Em7 G`, `Dsus4 A7sus4@7`]),
        song: {
          group: `Wonderwall (Oasis)`,
          variant: t(`Strum`),
          key: `Em`,
          bpm: 87,
          pattern: { kind: `pick`, id: `wonderwall-pick` },
          drums: null,
          bass: `wonderwall-bass`,
          heldTops: !0,
          capo: 2,
          voicings: { ...Qt, A7sus4: { root: `A`, quality: `sus4`, frets: [null, 0, 2, 2, 3, 3] } },
        },
      },
      {
        ...Z(`wonderwall`, `Wonderwall (Oasis)`, [`Em7 G`, `Dsus4 A7sus4@7`]),
        song: {
          group: `Wonderwall (Oasis)`,
          variant: t(`Strum 2`),
          key: `Em`,
          bpm: 87,
          pattern: { kind: `strum`, id: `wonderwall` },
          drums: null,
          bass: `wonderwall-bass`,
          heldTops: !0,
          capo: 2,
          voicings: Qt,
        },
      },
      {
        ...Z(`gymnopedie`, `Gymnopédie No. 1 (Satie)`, [
          `Gmaj7`,
          `Dmaj7`,
          `Gmaj7`,
          `Dmaj7`,
          `Gmaj7`,
          `Dmaj7`,
          `Gmaj7`,
          `Dmaj7`,
        ]),
        song: {
          group: `Gymnopédie No. 1 (Satie)`,
          variant: t(`Picking`),
          key: `D`,
          bpm: 66,
          pattern: { kind: `pick`, id: `gymnopedie` },
          drums: null,
          bass: `three-long`,
          heldTops: !1,
          capo: 0,
          voicings: {
            Gmaj7: {
              root: `G`,
              quality: `maj7`,
              frets: [3, null, 4, 4, 3, null],
              fingers: [2, null, 3, 4, 1, null],
            },
            Dmaj7: { root: `D`, quality: `maj7`, frets: [null, 5, 4, 2, 2, 2] },
          },
        },
      },
      {
        ...Z(`perfect`, `Perfect (Ed Sheeran)`, [`G`, `Em7`, `Csus2`, `Dsus4 D`]),
        song: {
          group: `Perfect (Ed Sheeran)`,
          variant: t(`Picking`),
          key: `G`,
          bpm: 64,
          pattern: { kind: `pick`, id: `perfect-pick` },
          drums: null,
          bass: `perfect-bass`,
          heldTops: !1,
          capo: 1,
          voicings: {
            G: {
              root: `G`,
              quality: `maj`,
              frets: [3, null, 0, 0, null, null],
              fingers: [3, null, 0, 0, null, null],
            },
            Em7: {
              root: `E`,
              quality: `m7`,
              frets: [0, null, 0, 0, null, null],
              fingers: [0, null, 0, 0, null, null],
            },
            Csus2: {
              root: `C`,
              quality: `sus2`,
              frets: [null, 3, 0, 0, null, null],
              fingers: [null, 3, 0, 0, null, null],
            },
            Dsus4: {
              root: `D`,
              quality: `sus4`,
              frets: [null, null, 0, 0, null, null],
              fingers: [null, null, 0, 0, null, null],
            },
            D: {
              root: `D`,
              quality: `maj`,
              frets: [null, 5, 4, null, null, null],
              fingers: [null, 2, 1, null, null, null],
            },
          },
        },
      },
      {
        ...Z(`perfect-drone-bass`, `Perfect (Ed Sheeran)`, [`G`, `Em`, `C`, `D`]),
        song: {
          group: `Perfect (Ed Sheeran)`,
          variant: t(`Picking 2`),
          key: `G`,
          bpm: 64,
          pattern: { kind: `pick`, id: `perfect-drone-bass` },
          drums: null,
          bass: `perfect-bass`,
          heldTops: !1,
          capo: 1,
          voicings: {
            G: { root: `G`, quality: `maj`, frets: [3, null, null, 0, 0, null] },
            Em: { root: `E`, quality: `min`, frets: [0, null, null, 0, 0, null] },
            C: { root: `C`, quality: `maj`, frets: [null, 3, null, 0, 0, null] },
            D: {
              root: `D`,
              quality: `maj`,
              frets: [null, null, 0, 2, 3, null],
              fingers: [null, null, 0, 2, 3, null],
            },
          },
        },
      },
      {
        ...Z(`canon-in-d-pick`, `Canon in D (Pachelbel)`, [
          `D A`,
          `Bm F#m`,
          `G D`,
          `G A`,
          `D A`,
          `Bm F#m`,
          `G D`,
          `G A`,
        ]),
        song: {
          group: `Canon in D (Pachelbel)`,
          variant: t(`Picking`),
          key: `D`,
          bpm: 100,
          pattern: { kind: `pick`, id: `canon-in-d` },
          drums: null,
          bass: `two-feel`,
          heldTops: !1,
          capo: 0,
          voicings: Da,
        },
      },
      {
        ...Z(`canon-in-d`, `Canon in D (Pachelbel)`, [
          `D A`,
          `Bm F#m`,
          `G D`,
          `G A`,
          `D A`,
          `Bm F#m`,
          `G D`,
          `G A`,
        ]),
        song: {
          group: `Canon in D (Pachelbel)`,
          variant: t(`Strum`),
          key: `D`,
          bpm: 100,
          pattern: { kind: `strum`, id: `canon-in-d-strum` },
          drums: null,
          bass: `two-feel`,
          heldTops: !1,
          capo: 0,
          voicings: { ...Da, D: { root: `D`, quality: `maj`, frets: [null, null, 0, 2, 3, 2] } },
        },
      },
      {
        ...Z(`hallelujah-pick`, `Hallelujah (Jeff Buckley)`, [`G`, `Em7`, `G`, `Em7`]),
        song: {
          group: `Hallelujah (Jeff Buckley)`,
          variant: t(`Picking`),
          key: `G`,
          bpm: 66,
          pattern: { kind: `pick`, id: `hallelujah-pick` },
          drums: null,
          bass: `six-eight`,
          heldTops: !1,
          capo: 5,
          voicings: {
            G: { root: `G`, quality: `maj`, frets: [3, 2, 0, 0, 3, 3] },
            Em7: { root: `E`, quality: `m7`, frets: [0, 2, 2, 0, 3, 3] },
          },
        },
      },
      {
        ...Z(`hallelujah`, `Hallelujah (Jeff Buckley)`, [
          `I`,
          `vi`,
          `I`,
          `vi`,
          `IV`,
          `V`,
          `I`,
          `V`,
        ]),
        song: {
          group: `Hallelujah (Jeff Buckley)`,
          variant: t(`Strum`),
          key: `G`,
          bpm: 66,
          pattern: { kind: `strum`, id: `hallelujah-strum` },
          drums: null,
          bass: `six-eight`,
          heldTops: !1,
          capo: 5,
        },
      },
      {
        ...Z(`im-yours-solo`, `I'm Yours (Jason Mraz)`, [`C`, `C`, `G`, `G`, `Am`, `Am`, `F`, `F`]),
        song: {
          group: `I'm Yours (Jason Mraz)`,
          variant: t(`Picking`),
          key: `C`,
          bpm: 160,
          pattern: { kind: `pick`, id: `im-yours-solo` },
          drums: null,
          bass: `im-yours-bass`,
          heldTops: !1,
          capo: 0,
          tuning: [39, 44, 49, 54, 58, 63],
          voicings: {
            C: { root: `C`, quality: `maj`, frets: [null, 3, 2, 0, 1, 0] },
            G: {
              root: `G`,
              quality: `maj`,
              frets: [3, 2, 0, 0, 0, 3],
              fingers: [2, 1, 0, 0, 0, 4],
            },
            Am: { root: `A`, quality: `min`, frets: [null, 0, 2, 2, 1, 0] },
            F: {
              root: `F`,
              quality: `maj`,
              frets: [null, null, 3, 2, 1, 1],
              fingers: [null, null, 3, 2, 1, 1],
              barre: { fret: 1, from: 4, to: 5 },
            },
          },
        },
      },
      {
        ...Z(`im-yours-solo-chuck`, `I'm Yours (Jason Mraz)`, [
          `C`,
          `C`,
          `G`,
          `G`,
          `Am`,
          `Am`,
          `F`,
          `F`,
        ]),
        song: {
          group: `I'm Yours (Jason Mraz)`,
          variant: t(`Picking 2`),
          key: `C`,
          bpm: 160,
          pattern: { kind: `pick`, id: `im-yours-solo-chuck` },
          drums: null,
          bass: `im-yours-bass`,
          heldTops: !1,
          capo: 0,
          tuning: [39, 44, 49, 54, 58, 63],
          voicings: {
            C: { root: `C`, quality: `maj`, frets: [null, 3, 2, 0, 1, 0] },
            G: {
              root: `G`,
              quality: `maj`,
              frets: [3, 2, 0, 0, 0, 3],
              fingers: [2, 1, 0, 0, 0, 4],
            },
            Am: { root: `A`, quality: `min`, frets: [null, 0, 2, 2, 1, 0] },
            F: {
              root: `F`,
              quality: `maj`,
              frets: [null, null, 3, 2, 1, 1],
              fingers: [null, null, 3, 2, 1, 1],
              barre: { fret: 1, from: 4, to: 5 },
            },
          },
        },
      },
      {
        ...Z(`im-yours`, `I'm Yours (Jason Mraz)`, [`I`, `I`, `V`, `V`, `vi`, `vi`, `IV`, `IV`]),
        song: {
          group: `I'm Yours (Jason Mraz)`,
          variant: t(`Strum`),
          key: `G`,
          bpm: 150,
          pattern: { kind: `strum`, id: `im-yours-strum` },
          drums: null,
          bass: `im-yours-bass`,
          heldTops: !1,
          capo: 4,
        },
      },
      {
        ...Z(`im-yours-book`, `I'm Yours (Jason Mraz)`, [
          `I`,
          `I`,
          `V`,
          `V`,
          `vi`,
          `vi`,
          `IV`,
          `IV`,
        ]),
        song: {
          group: `I'm Yours (Jason Mraz)`,
          variant: t(`Strum 2`),
          hidden: !0,
          key: `G`,
          bpm: 150,
          pattern: { kind: `strum`, id: `im-yours-book` },
          drums: null,
          bass: `im-yours-bass`,
          heldTops: !1,
          capo: 4,
        },
      },
      {
        ...Z(`hotel-california-riff`, `Hotel California (Eagles)`, [
          `Em`,
          `B7`,
          `Dsus2/A`,
          `A7/C#`,
          `C`,
          `G`,
          `Am7`,
          `B7`,
        ]),
        song: {
          group: `Hotel California (Eagles)`,
          variant: t(`Picking`),
          key: `Em`,
          bpm: 74,
          pattern: { kind: `pick`, id: `hotel-california-riff` },
          drums: null,
          bass: `hotel-california-bass`,
          heldTops: !1,
          capo: 7,
          voicings: {
            Em: { root: `E`, quality: `min`, frets: [0, 2, 2, 0, 0, 0] },
            B7: { root: `B`, quality: `7`, frets: [null, 2, 1, 2, 0, 2] },
            'Dsus2/A': {
              root: `D`,
              quality: `sus2`,
              frets: [null, 0, 0, 2, 3, 0],
              fingers: [null, 0, 0, 1, 3, 0],
            },
            'A7/C#': { root: `A`, quality: `7`, frets: [null, 4, 2, 0, 0, 0] },
            C: { root: `C`, quality: `maj`, frets: [null, 3, 2, 0, 1, 0] },
            G: { root: `G`, quality: `maj`, frets: [3, 2, 0, 0, 0, 3] },
            Am7: { root: `A`, quality: `m7`, frets: [null, 0, 2, 0, 1, 0] },
          },
        },
      },
      {
        ...Z(`hotel-california`, `Hotel California (Eagles)`, [
          `Em`,
          `B7`,
          `Dsus2`,
          `Em/C#`,
          `C`,
          `G`,
          `Am7`,
          `B7`,
        ]),
        song: {
          group: `Hotel California (Eagles)`,
          variant: t(`Strum`),
          key: `Em`,
          bpm: 73,
          pattern: { kind: `strum`, id: `hotel-california-strum` },
          drums: null,
          bass: `hotel-california-bass`,
          heldTops: !1,
          capo: 7,
          voicings: {
            Em: { root: `E`, quality: `min`, frets: [0, 2, 2, 0, 0, 0] },
            B7: { root: `B`, quality: `7`, frets: [null, 2, 1, 2, 0, 2] },
            Dsus2: { root: `D`, quality: `sus2`, frets: [null, null, 0, 2, 3, 0] },
            'Em/C#': { root: `E`, quality: `min`, frets: [null, 4, 2, 0, 0, 0] },
            C: { root: `C`, quality: `maj`, frets: [null, 3, 2, 0, 1, 0] },
            G: { root: `G`, quality: `maj`, frets: [3, 2, 0, 0, 0, 3] },
            Am7: { root: `A`, quality: `m7`, frets: [null, 0, 2, 0, 1, 0] },
          },
        },
      },
      {
        ...Z(`ode-to-joy-pick`, `Ode to Joy (Beethoven)`, [
          `D`,
          `A7`,
          `D`,
          `D A`,
          `D`,
          `A7`,
          `D`,
          `A D`,
          `A D`,
          `A D`,
          `A F#7`,
          `Bm A`,
          `D`,
          `A7`,
          `D`,
          `A D`,
        ]),
        song: {
          group: `Ode to Joy (Beethoven)`,
          variant: t(`Picking`),
          key: `D`,
          bpm: 120,
          pattern: { kind: `pick`, id: `ode-to-joy` },
          drums: null,
          bass: `root-quarters`,
          heldTops: !1,
          capo: 0,
          voicings: {
            ...oo,
            'F#7': {
              root: `F#`,
              quality: `7`,
              frets: [2, 1, null, null, null, 0],
              fingers: [2, 1, null, null, null, 0],
            },
          },
        },
      },
      {
        ...Z(`ode-to-joy`, `Ode to Joy (Beethoven)`, [
          `D`,
          `A7`,
          `D`,
          `D A`,
          `D`,
          `A7`,
          `D`,
          `A D`,
          `A D`,
          `A D`,
          `A F#7`,
          `Bm A`,
          `D`,
          `A7`,
          `D`,
          `A D`,
        ]),
        song: {
          group: `Ode to Joy (Beethoven)`,
          variant: t(`Strum`),
          key: `D`,
          bpm: 120,
          pattern: { kind: `strum`, id: `ode-to-joy-strum` },
          drums: null,
          bass: `root-quarters`,
          heldTops: !1,
          capo: 0,
          voicings: oo,
        },
      },
      {
        ...Z(`knockin`, `Knockin' on Heaven's Door (Bob Dylan)`, [`G D`, `Am`, `G D`, `Cadd9`]),
        song: {
          group: `Knockin' on Heaven's Door (Bob Dylan)`,
          variant: t(`Strum`),
          key: `G`,
          bpm: 66,
          pattern: { kind: `strum`, id: `knockin-strum` },
          drums: null,
          bass: `ballad`,
          heldTops: !1,
          voicings: {
            G: { root: `G`, quality: `maj`, frets: [3, 2, 0, 0, 3, 3] },
            D: { root: `D`, quality: `maj`, frets: [null, null, 0, 2, 3, 2] },
            Am: { root: `A`, quality: `min`, frets: [null, 0, 2, 2, 1, 0] },
            Cadd9: { root: `C`, quality: `add9`, frets: [null, 3, 2, 0, 3, 3] },
          },
        },
      },
      {
        ...Z(`knockin-record`, `Knockin' on Heaven's Door (Bob Dylan)`, [`G D`, `Am`, `G D`, `C`]),
        song: {
          group: `Knockin' on Heaven's Door (Bob Dylan)`,
          variant: t(`Strum 2`),
          key: `G`,
          bpm: 69,
          pattern: { kind: `strum`, id: `knockin-record` },
          drums: null,
          bass: `ballad`,
          heldTops: !1,
          voicings: {
            G: {
              root: `G`,
              quality: `maj`,
              frets: [3, null, 0, 0, 0, 3],
              fingers: [2, null, 0, 0, 0, 3],
            },
            D: { root: `D`, quality: `maj`, frets: [null, null, 0, 2, 3, 2] },
            Am: { root: `A`, quality: `min`, frets: [null, 0, 2, 2, 1, 0] },
            C: { root: `C`, quality: `maj`, frets: [null, 3, 2, 0, 1, 0] },
          },
        },
      },
      {
        ...Z(`fur-elise`, `Für Elise (Beethoven)`, [`Am`, `Am`, `E`, `Am`, `Am`, `Am`, `E`, `Am`]),
        song: {
          group: `Für Elise (Beethoven)`,
          variant: t(`Picking`),
          key: `Am`,
          bpm: 126,
          pattern: { kind: `pick`, id: `fur-elise` },
          drums: null,
          bass: `three-long`,
          heldTops: !1,
          capo: 0,
          voicings: {
            Am: { root: `A`, quality: `min`, frets: [5, 7, 7, 5, 5, 5] },
            E: { root: `E`, quality: `maj`, frets: [0, 7, 6, 9, 9, 7] },
          },
        },
      },
      {
        ...Z(`cant-help-falling-pick`, `Can't Help Falling in Love (Elvis Presley)`, [
          `C Em`,
          `Am Am/G`,
          `F C`,
          `G7`,
          `F G`,
          `Am Dm`,
          `C G`,
          `C`,
        ]),
        song: {
          group: `Can't Help Falling in Love (Elvis Presley)`,
          variant: t(`Picking`),
          key: `C`,
          bpm: 67,
          pattern: { kind: `pick`, id: `cant-help-falling-pick` },
          drums: null,
          bass: `twelve-eight`,
          heldTops: !1,
          capo: 2,
          voicings: ma,
        },
      },
      {
        ...Z(`cant-help-falling`, `Can't Help Falling in Love (Elvis Presley)`, [
          `C Em`,
          `Am Am/G`,
          `F C`,
          `G7`,
          `F G`,
          `Am Dm`,
          `C G`,
          `C`,
        ]),
        song: {
          group: `Can't Help Falling in Love (Elvis Presley)`,
          variant: t(`Strum`),
          key: `C`,
          bpm: 67,
          pattern: { kind: `strum`, id: `cant-help-falling-strum` },
          drums: null,
          bass: `twelve-eight`,
          heldTops: !1,
          capo: 2,
          voicings: ma,
        },
      },
      {
        ...Z(`let-her-go-intro`, `Let Her Go (Passenger)`, [
          `Fmaj7 G@12`,
          `Am G`,
          `Fmaj7 G@12`,
          `Am G@12`,
        ]),
        song: {
          group: `Let Her Go (Passenger)`,
          variant: t(`Picking`),
          key: `C`,
          bpm: 73,
          pattern: { kind: `pick`, id: `let-her-go-intro` },
          drums: null,
          bass: `ballad`,
          heldTops: !1,
          capo: 7,
          voicings: {
            ...ha,
            G: {
              root: `G`,
              quality: `maj`,
              frets: [3, null, 0, 0, 0, 3],
              fingers: [2, null, 0, 0, 0, 3],
            },
          },
        },
      },
      {
        ...Z(`let-her-go`, `Let Her Go (Passenger)`, [`Am Fmaj7`, `G Em`, `Am Fmaj7`, `G`]),
        song: {
          group: `Let Her Go (Passenger)`,
          variant: t(`Strum`),
          key: `C`,
          bpm: 75,
          pattern: { kind: `strum`, id: `let-her-go-strum` },
          drums: null,
          bass: `ballad`,
          heldTops: !1,
          capo: 7,
          voicings: {
            ...ha,
            Fmaj7: {
              root: `F`,
              quality: `maj7`,
              frets: [1, null, 3, 2, 1, 0],
              fingers: [null, null, 3, 2, 1, 0],
            },
          },
        },
      },
      {
        ...Z(`morning-mood`, `Morning Mood (Grieg)`, [`E`, `E`, `E C#m@6`, `E`]),
        song: {
          group: `Morning Mood (Grieg)`,
          variant: t(`Picking`),
          key: `E`,
          bpm: 90,
          pattern: { kind: `pick`, id: `morning-mood` },
          drums: null,
          bass: `three-long`,
          heldTops: !1,
          capo: 0,
          voicings: {
            E: { root: `E`, quality: `maj`, frets: [null, 7, 9, 9, 9, 7] },
            'C#m': { root: `C#`, quality: `min`, frets: [9, 11, 11, 9, 9, 9] },
          },
        },
      },
      {
        ...Z(`creep-intro`, `Creep (Radiohead)`, [
          `G`,
          `G`,
          `B`,
          `Bsus4 B@6`,
          `C`,
          `Csus4 C@6`,
          `Cm`,
          `Cm`,
        ]),
        song: {
          group: `Creep (Radiohead)`,
          variant: t(`Picking`),
          key: `G`,
          bpm: 92,
          pattern: { kind: `pick`, id: `creep-intro` },
          drums: null,
          bass: `creep-bass`,
          heldTops: !1,
          capo: 0,
          voicings: {
            ...ga,
            Bsus4: {
              root: `B`,
              quality: `sus4`,
              frets: [7, 9, 9, 9, 7, 7],
              fingers: [1, 3, 4, 4, 1, 1],
            },
            Csus4: {
              root: `C`,
              quality: `sus4`,
              frets: [8, 10, 10, 10, 8, 8],
              fingers: [1, 3, 4, 4, 1, 1],
            },
          },
        },
      },
      {
        ...Z(`creep`, `Creep (Radiohead)`, [`G`, `G`, `B`, `B`, `C`, `C`, `Cm`, `Cm`]),
        song: {
          group: `Creep (Radiohead)`,
          variant: t(`Strum`),
          key: `G`,
          bpm: 92,
          pattern: { kind: `strum`, id: `creep-strum` },
          drums: null,
          bass: `creep-bass`,
          heldTops: !1,
          capo: 0,
          voicings: ga,
        },
      },
      {
        ...Z(`moonlight-sonata`, `Moonlight Sonata (Beethoven)`, [
          `Bm`,
          `Bm/A`,
          `G C/E`,
          `F#7`,
          `Bm`,
          `F#7/A#`,
          `Bm Em`,
          `D/A A7`,
        ]),
        song: {
          group: `Moonlight Sonata (Beethoven)`,
          variant: t(`Picking`),
          key: `Bm`,
          bpm: 54,
          pattern: { kind: `pick`, id: `moonlight-sonata` },
          drums: null,
          bass: `long`,
          heldTops: !1,
          capo: 2,
          voicings: {
            Bm: { root: `B`, quality: `min`, frets: [null, 2, 4, 4, 3, 2] },
            'Bm/A': {
              root: `B`,
              quality: `min`,
              frets: [null, 0, 4, 4, 3, null],
              fingers: [null, 0, 3, 4, 2, null],
            },
            G: { root: `G`, quality: `maj`, frets: [3, null, 5, 4, 3, null] },
            'C/E': { root: `C`, quality: `maj`, frets: [0, null, 5, 5, 5, null] },
            'F#7': { root: `F#`, quality: `7`, frets: [2, null, 4, 3, 5, null] },
            'F#7/A#': {
              root: `F#`,
              quality: `7`,
              frets: [6, 9, null, 6, 7, 0],
              fingers: [1, 4, null, 1, 2, 0],
            },
            Em: { root: `E`, quality: `min`, frets: [0, null, 5, 4, 5, 3] },
            'D/A': { root: `D`, quality: `maj`, frets: [null, 0, 4, 2, 3, 2] },
            A7: {
              root: `A`,
              quality: `7`,
              frets: [null, 0, 5, 2, 2, 0],
              fingers: [null, 0, 3, 1, 1, 0],
            },
          },
        },
      },
      {
        ...Z(`riptide`, `Riptide (Vance Joy)`, [`Am G`, `C`]),
        song: {
          group: `Riptide (Vance Joy)`,
          variant: t(`Strum`),
          key: `C`,
          bpm: 102,
          pattern: { kind: `strum`, id: `riptide-strum` },
          drums: null,
          drumPart: `riptide-drums`,
          bass: `pop-push`,
          heldTops: !1,
          capo: 1,
          voicings: {
            Am: { root: `A`, quality: `min`, frets: [null, 0, 2, 2, 1, 0] },
            G: {
              root: `G`,
              quality: `maj`,
              frets: [3, 2, 0, 0, 0, 3],
              fingers: [3, 2, 0, 0, 0, 4],
            },
            C: { root: `C`, quality: `maj`, frets: [null, 3, 2, 0, 1, 0] },
          },
        },
      },
      {
        ...Z(`greensleeves-pick`, `Greensleeves (traditional)`, [
          `Am C@6`,
          `G`,
          `Am F@6`,
          `E`,
          `Am C@6`,
          `G`,
          `Am E@6`,
          `Am`,
        ]),
        song: {
          group: `Greensleeves (traditional)`,
          variant: t(`Picking`),
          key: `Am`,
          bpm: 69,
          pattern: { kind: `pick`, id: `greensleeves` },
          drums: null,
          bass: `six-eight-16`,
          heldTops: !1,
          capo: 0,
          voicings: {
            Am: { root: `A`, quality: `min`, frets: [null, 0, 2, 2, 1, 0] },
            C: { root: `C`, quality: `maj`, frets: [null, 3, 2, 0, 1, 0] },
            G: { root: `G`, quality: `maj`, frets: [3, 2, 0, 0, 0, 3] },
            F: { root: `F`, quality: `maj`, frets: [1, 3, 3, 2, null, null] },
            E: { root: `E`, quality: `maj`, frets: [0, 2, 2, 1, null, null] },
          },
        },
      },
      {
        ...Z(`greensleeves`, `Greensleeves (traditional)`, [
          `Am C`,
          `G`,
          `Am F`,
          `E`,
          `Am C`,
          `G`,
          `Am E`,
          `Am`,
        ]),
        song: {
          group: `Greensleeves (traditional)`,
          variant: t(`Strum`),
          key: `Am`,
          bpm: 46,
          pattern: { kind: `strum`, id: `greensleeves-strum` },
          drums: null,
          bass: `six-eight`,
          heldTops: !1,
          capo: 0,
          voicings: {
            Am: { root: `A`, quality: `min`, frets: [null, 0, 2, 2, 1, 0] },
            C: { root: `C`, quality: `maj`, frets: [null, 3, 2, 0, 1, 0] },
            G: { root: `G`, quality: `maj`, frets: [3, 2, 0, 0, 0, 3] },
            F: { root: `F`, quality: `maj`, frets: [1, 3, 3, 2, 1, 1] },
            E: { root: `E`, quality: `maj`, frets: [0, 2, 2, 1, 0, 0] },
          },
        },
      },
      {
        ...Z(`wish-you-were-here-intro`, `Wish You Were Here (Pink Floyd)`, [
          `Em7`,
          `G`,
          `Em7`,
          `G`,
        ]),
        song: {
          group: `Wish You Were Here (Pink Floyd)`,
          variant: t(`Picking`),
          key: `G`,
          bpm: 60,
          pattern: { kind: `pick`, id: `wish-you-were-here-intro` },
          drums: null,
          bass: `ballad`,
          heldTops: !1,
          capo: 0,
          voicings: {
            Em7: { root: `E`, quality: `m7`, frets: [0, 2, 2, 0, 3, 3] },
            G: { root: `G`, quality: `maj`, frets: [3, 2, 0, 0, 3, 3] },
          },
        },
      },
      {
        ...Z(`wish-you-were-here`, `Wish You Were Here (Pink Floyd)`, [
          `C/G`,
          `D/F#`,
          `Am`,
          `G`,
          `D/F#`,
          `C/G`,
          `Am`,
          `G`,
        ]),
        song: {
          group: `Wish You Were Here (Pink Floyd)`,
          variant: t(`Strum`),
          key: `G`,
          bpm: 60,
          pattern: { kind: `strum`, id: `wish-you-were-here-strum` },
          drums: null,
          bass: `wish-you-were-here-bass`,
          heldTops: !1,
          capo: 0,
          voicings: {
            'C/G': {
              root: `C`,
              quality: `maj`,
              frets: [3, 3, 2, 0, 1, 0],
              fingers: [4, 3, 2, 0, 1, 0],
            },
            'D/F#': { root: `D`, quality: `maj`, frets: [2, 0, 0, 2, 3, 2] },
            Am: { root: `A`, quality: `min`, frets: [null, 0, 2, 2, 1, 0] },
            G: { root: `G`, quality: `maj`, frets: [3, 2, 0, 0, 3, 3] },
          },
        },
      },
      {
        ...Z(`country-roads-pick`, `Take Me Home, Country Roads (John Denver)`, [
          `A`,
          `A`,
          `F#m`,
          `F#m`,
          `E`,
          `E`,
          `D`,
          `A`,
        ]),
        song: {
          group: `Take Me Home, Country Roads (John Denver)`,
          variant: t(`Picking`),
          key: `A`,
          bpm: 164,
          pattern: { kind: `pick`, id: `country-roads-pick` },
          drums: null,
          bass: `two-feel`,
          heldTops: !1,
          capo: 0,
          voicings: {
            A: { root: `A`, quality: `maj`, frets: [null, 0, 2, 2, 2, 0] },
            'F#m': { root: `F#`, quality: `min`, frets: [2, 4, 4, 2, 2, 2] },
            E: { root: `E`, quality: `maj`, frets: [0, 2, 2, 1, 0, 0] },
            D: { root: `D`, quality: `maj`, frets: [null, null, 0, 2, 3, 2] },
          },
        },
      },
      {
        ...Z(`country-roads`, `Take Me Home, Country Roads (John Denver)`, [
          `G`,
          `G`,
          `Em`,
          `Em`,
          `D`,
          `D`,
          `C`,
          `G`,
        ]),
        song: {
          group: `Take Me Home, Country Roads (John Denver)`,
          variant: t(`Strum`),
          key: `G`,
          bpm: 164,
          pattern: { kind: `strum`, id: `country-roads-strum` },
          drums: null,
          bass: `two-feel`,
          heldTops: !1,
          capo: 2,
          voicings: {
            G: {
              root: `G`,
              quality: `maj`,
              frets: [3, 2, 0, 0, 0, 3],
              fingers: [3, 2, 0, 0, 0, 4],
            },
            Em: { root: `E`, quality: `min`, frets: [0, 2, 2, 0, 0, 0] },
            D: { root: `D`, quality: `maj`, frets: [null, null, 0, 2, 3, 2] },
            C: { root: `C`, quality: `maj`, frets: [null, 3, 2, 0, 1, 0] },
          },
        },
      },
      {
        ...Z(`habanera`, `Habanera (Bizet)`, [`Dm`, `Dm`, `Dm`, `Gm`, `Gm`, `Gm`, `A7`, `Dm`]),
        song: {
          group: `Habanera (Bizet)`,
          variant: t(`Picking`),
          key: `Dm`,
          bpm: 72,
          pattern: { kind: `pick`, id: `habanera` },
          drums: null,
          bass: `habanera-bass`,
          heldTops: !1,
          capo: 0,
          tuning: [38, 45, 50, 55, 59, 64],
          voicings: {
            Dm: { root: `D`, quality: `min`, frets: [0, 0, 0, 2, 3, 1] },
            Gm: { root: `G`, quality: `min`, frets: [0, 1, 0, 0, 3, 3] },
            A7: { root: `A`, quality: `7`, frets: [0, 0, 2, 0, 2, 0] },
          },
        },
      },
      {
        ...Z(`rising-sun-pick`, `House of the Rising Sun (The Animals)`, [
          `Am`,
          `C`,
          `D`,
          `F`,
          `Am`,
          `C`,
          `E`,
          `E`,
        ]),
        song: {
          group: `House of the Rising Sun (The Animals)`,
          variant: t(`Picking`),
          key: `Am`,
          bpm: 116,
          pattern: { kind: `pick`, id: `rising-sun-pick` },
          drums: null,
          bass: `six-eight-16`,
          heldTops: !1,
          capo: 0,
          instrument: `electric`,
          preset: `clean-electric`,
          guitar: `tele-bridge`,
          voicings: _a,
        },
      },
      {
        ...Z(`rising-sun`, `House of the Rising Sun (The Animals)`, [
          `Am`,
          `C`,
          `D`,
          `F`,
          `Am`,
          `C`,
          `E`,
          `E`,
        ]),
        song: {
          group: `House of the Rising Sun (The Animals)`,
          variant: t(`Strum`),
          key: `Am`,
          bpm: 116,
          pattern: { kind: `strum`, id: `rising-sun-strum` },
          drums: null,
          bass: `six-eight-16`,
          heldTops: !1,
          capo: 0,
          instrument: `electric`,
          preset: `clean-electric`,
          guitar: `tele-bridge`,
          voicings: _a,
        },
      },
      {
        ...Z(`swan-lake`, `Swan Lake (Tchaikovsky)`, [
          `Bm Em`,
          `Bm`,
          `Bm G#dim7`,
          `Bm`,
          `Bm G#dim7`,
          `Bm`,
          `F#7 G#dim7`,
          `Bm`,
        ]),
        song: {
          group: `Swan Lake (Tchaikovsky)`,
          variant: t(`Picking`),
          key: `Bm`,
          bpm: 66,
          pattern: { kind: `pick`, id: `swan-lake` },
          drums: null,
          bass: `long`,
          heldTops: !1,
          capo: 0,
          voicings: {
            Bm: { root: `B`, quality: `min`, frets: [null, 2, 4, 4, 3, 2] },
            Em: {
              root: `E`,
              quality: `min`,
              frets: [0, 2, 2, 0, 0, 0],
              fingers: [0, 1, 2, 0, 0, 0],
            },
            'F#7': { root: `F#`, quality: `7`, frets: [2, 4, 2, 3, 2, 2] },
            'G#dim7': { root: `G#`, quality: `min`, frets: [4, null, 3, 4, 3, null] },
          },
        },
      },
      {
        ...Z(`shallow-intro`, `Shallow (Lady Gaga and Bradley Cooper)`, [
          `Em7 D/F#`,
          `G5`,
          `Cadd9`,
          `G5 D@6`,
        ]),
        song: {
          group: `Shallow (Lady Gaga and Bradley Cooper)`,
          variant: t(`Picking`),
          key: `G`,
          bpm: 96,
          pattern: { kind: `pick`, id: `shallow-intro` },
          drums: null,
          bass: `ballad`,
          heldTops: !1,
          capo: 0,
          voicings: {
            ...va,
            'D/F#': {
              root: `D`,
              quality: `maj`,
              frets: [2, null, 0, 2, 3, null],
              fingers: [1, null, 0, 2, 3, null],
            },
            G5: {
              root: `G`,
              quality: `5`,
              frets: [3, null, 0, 0, 3, 3],
              fingers: [2, null, 0, 0, 3, 4],
            },
            Cadd9: { root: `C`, quality: `add9`, frets: [null, 3, 2, 0, 3, 0] },
            D: {
              root: `D`,
              quality: `maj`,
              frets: [null, null, 0, 2, 3, 0],
              fingers: [null, null, 0, 1, 3, 0],
            },
          },
        },
      },
      {
        ...Z(`shallow`, `Shallow (Lady Gaga and Bradley Cooper)`, [
          `Em7 D/F#@10 G@14`,
          `G`,
          `C`,
          `G D@6`,
        ]),
        song: {
          group: `Shallow (Lady Gaga and Bradley Cooper)`,
          variant: t(`Strum`),
          key: `G`,
          bpm: 96,
          pattern: { kind: `strum`, id: `shallow-strum` },
          drums: null,
          bass: `ballad`,
          heldTops: !1,
          capo: 0,
          voicings: va,
        },
      },
      {
        ...Z(`mountain-king`, `In the Hall of the Mountain King (Grieg)`, [`Bm`, `Bm`, `Bm`, `D`]),
        song: {
          group: `In the Hall of the Mountain King (Grieg)`,
          variant: t(`Picking`),
          key: `Bm`,
          bpm: 120,
          pattern: { kind: `pick`, id: `mountain-king` },
          drums: null,
          bass: `root-quarters`,
          heldTops: !1,
          capo: 0,
          voicings: {
            Bm: {
              root: `B`,
              quality: `min`,
              frets: [null, 2, 4, 4, 3, 2],
              fingers: [null, 1, 4, 4, 3, 2],
              barre: { fret: 4, from: 2, to: 3 },
            },
            D: {
              root: `D`,
              quality: `maj`,
              frets: [null, 5, null, 2, 3, 2],
              fingers: [null, 3, null, 1, 2, 1],
              barre: { fret: 2, from: 3, to: 5 },
            },
          },
        },
      },
      {
        ...Z(`stairway-intro`, `Stairway to Heaven (Led Zeppelin)`, [
          `Am E+/G#`,
          `C/G D/F#`,
          `Fmaj7`,
          `G/B Am@2`,
        ]),
        song: {
          group: `Stairway to Heaven (Led Zeppelin)`,
          variant: t(`Picking`),
          key: `Am`,
          bpm: 71,
          pattern: { kind: `pick`, id: `stairway-intro` },
          drums: null,
          bass: `long`,
          heldTops: !1,
          capo: 0,
          strings: { part: `stairway-recorders` },
          voicings: {
            Am: { root: `A`, quality: `min`, frets: [null, null, 7, 5, 5, 5] },
            'E+/G#': {
              root: `E`,
              quality: `maj`,
              frets: [null, null, 6, 5, 5, 7],
              fingers: [null, null, 2, 1, 1, 3],
              barre: { fret: 5, from: 3, to: 4 },
            },
            'C/G': { root: `C`, quality: `maj`, frets: [null, null, 5, 5, 5, 8] },
            'D/F#': { root: `D`, quality: `maj`, frets: [null, null, 4, 2, 3, 2] },
            Fmaj7: { root: `F`, quality: `maj7`, frets: [null, null, 3, 2, 1, 0] },
            'G/B': { root: `G`, quality: `maj`, frets: [null, 2, null, 0, 0, null] },
          },
        },
      },
      {
        ...Z(`stairway`, `Stairway to Heaven (Led Zeppelin)`, [`Am7 Dsus4@14`, `D`]),
        song: {
          group: `Stairway to Heaven (Led Zeppelin)`,
          variant: t(`Strum`),
          key: `Am`,
          bpm: 77,
          pattern: { kind: `strum`, id: `stairway-strum` },
          drums: null,
          bass: `long`,
          heldTops: !1,
          capo: 0,
          voicings: {
            Am7: { root: `A`, quality: `m7`, frets: [null, 0, 2, 0, 1, 3] },
            Dsus4: {
              root: `D`,
              quality: `sus4`,
              frets: [null, null, 0, 0, 3, 0],
              fingers: [null, null, 0, 0, 3, 0],
            },
            D: { root: `D`, quality: `maj`, frets: [null, null, 0, 2, 3, 2] },
          },
        },
      },
      {
        ...Z(`thinking-out-loud-pick`, `Thinking Out Loud (Ed Sheeran)`, [`D5 D/F#@6`, `G5 A5@6`]),
        song: {
          group: `Thinking Out Loud (Ed Sheeran)`,
          variant: t(`Picking`),
          key: `D`,
          bpm: 79,
          pattern: { kind: `pick`, id: `thinking-out-loud-pick` },
          drums: null,
          bass: `pop-push`,
          heldTops: !1,
          capo: 0,
          voicings: {
            D5: {
              root: `D`,
              quality: `5`,
              frets: [null, null, 0, 2, 3, null],
              fingers: [null, null, 0, 2, 3, null],
            },
            'D/F#': { root: `D`, quality: `maj`, frets: [2, null, 0, 2, 3, null] },
            G5: { root: `G`, quality: `5`, frets: [3, null, 0, 0, null, null] },
            A5: { root: `A`, quality: `5`, frets: [null, 0, 2, 2, null, null] },
          },
        },
      },
      {
        ...Z(`thinking-out-loud`, `Thinking Out Loud (Ed Sheeran)`, [`D D/F#@6`, `G A@6`]),
        song: {
          group: `Thinking Out Loud (Ed Sheeran)`,
          variant: t(`Strum`),
          key: `D`,
          bpm: 79,
          pattern: { kind: `strum`, id: `thinking-out-loud-strum` },
          drums: null,
          bass: `pop-push`,
          heldTops: !1,
          capo: 0,
          voicings: {
            D: { root: `D`, quality: `maj`, frets: [null, null, 0, 2, 3, 2] },
            'D/F#': { root: `D`, quality: `maj`, frets: [2, null, 0, 2, 3, null] },
            G: { root: `G`, quality: `maj`, frets: [3, 2, 0, 0, 3, 3] },
            A: { root: `A`, quality: `maj`, frets: [null, 0, 2, 2, 2, 0] },
          },
        },
      },
      {
        ...Z(`vivaldi-spring`, `Spring (Vivaldi)`, [`E`, `E`, `E B`, `E`, `E`, `E B`, `E`, `E`]),
        song: {
          group: `Spring (Vivaldi)`,
          variant: t(`Picking`),
          key: `E`,
          bpm: 100,
          pattern: { kind: `pick`, id: `vivaldi-spring` },
          drums: null,
          bass: `root-quarters`,
          heldTops: !1,
          capo: 0,
          voicings: {
            E: { root: `E`, quality: `maj`, frets: [0, 2, 2, 1, 0, 0] },
            B: { root: `B`, quality: `maj`, frets: [null, 2, 4, 4, 4, 2] },
          },
        },
      },
      {
        ...Z(`nothing-else-matters-intro`, `Nothing Else Matters (Metallica)`, En(Tn)),
        song: {
          group: `Nothing Else Matters (Metallica)`,
          variant: t(`Picking`),
          key: `Em`,
          bpm: 71,
          pattern: { kind: `pick`, id: `nothing-else-matters-intro` },
          drums: null,
          drumPart: `nothing-else-matters-intro-drums`,
          bass: `nothing-else-matters-intro-bass`,
          heldTops: !1,
          capo: 0,
          voicings: {
            Em: {
              root: `E`,
              quality: `min`,
              frets: [0, 2, 2, 0, 0, 0],
              fingers: [0, 1, 2, 0, 0, 0],
            },
            Am: {
              root: `A`,
              quality: `min`,
              frets: [null, 0, null, 5, 5, 0],
              fingers: [null, 0, null, 3, 4, 0],
            },
            C: { root: `C`, quality: `maj`, frets: [null, 3, 5, 5, 5, 0] },
            Dadd9: { root: `D`, quality: `add9`, frets: [null, 5, null, 7, 7, 0] },
            D: { root: `D`, quality: `maj`, frets: [null, 5, 7, 7, 7, null] },
            G: {
              root: `G`,
              quality: `maj`,
              frets: [3, null, 5, 4, 3, null],
              fingers: [1, null, 3, 2, 1, null],
            },
            B7: {
              root: `B`,
              quality: `7`,
              frets: [null, 2, 4, 2, 4, null],
              fingers: [null, 1, 3, 1, 4, null],
            },
          },
        },
      },
      {
        ...Z(`nothing-else-matters`, `Nothing Else Matters (Metallica)`, [
          `Em`,
          `D Cadd9@6`,
          `Em`,
          `D Cadd9@6`,
          `Em`,
          `D Cadd9@6`,
          `G5 B7sus4@6`,
          `Em`,
        ]),
        song: {
          group: `Nothing Else Matters (Metallica)`,
          variant: t(`Strum`),
          key: `Em`,
          bpm: 71,
          pattern: { kind: `strum`, id: `nothing-else-matters-strum` },
          drums: null,
          bass: `six-eight-16`,
          heldTops: !1,
          capo: 0,
          voicings: {
            Em: { root: `E`, quality: `min`, frets: [0, 2, 2, 0, 0, 0] },
            D: { root: `D`, quality: `maj`, frets: [null, null, 0, 2, 3, 2] },
            Cadd9: { root: `C`, quality: `add9`, frets: [null, 3, 2, 0, 3, 3] },
            G5: {
              root: `G`,
              quality: `5`,
              frets: [3, null, 0, 0, 3, 3],
              fingers: [2, null, 0, 0, 3, 4],
            },
            B7sus4: {
              root: `B`,
              quality: `sus4`,
              frets: [null, 2, null, 2, 0, 0],
              fingers: [null, 2, null, 3, 0, 0],
            },
          },
        },
      },
      {
        ...Z(`bach-toccata`, `Toccata and Fugue in D minor (Bach)`, [
          `Dm`,
          `Dm`,
          `Dm`,
          `Dm`,
          `Dm`,
          `Dm A7@10`,
          `A7`,
          `D`,
        ]),
        song: {
          group: `Toccata and Fugue in D minor (Bach)`,
          variant: t(`Picking`),
          key: `Dm`,
          bpm: 112,
          pattern: { kind: `pick`, id: `bach-toccata` },
          drums: null,
          bass: `long`,
          heldTops: !1,
          capo: 0,
          tuning: [38, 45, 50, 55, 59, 64],
          voicings: {
            Dm: { root: `D`, quality: `min`, frets: [0, 0, 0, 2, 3, 1] },
            A7: { root: `A`, quality: `7`, frets: [0, 4, 5, 3, 5, null] },
            D: { root: `D`, quality: `maj`, frets: [0, 5, 4, 2, 3, null] },
          },
        },
      },
      {
        ...Z(`photograph-riff`, `Photograph (Ed Sheeran)`, [
          `E`,
          `E`,
          `C#m`,
          `C#m`,
          `Bsus4`,
          `Bsus4`,
          `Asus2`,
          `Asus2`,
        ]),
        song: {
          group: `Photograph (Ed Sheeran)`,
          variant: t(`Picking`),
          key: `E`,
          bpm: 108,
          pattern: { kind: `pick`, id: `photograph-riff` },
          drums: null,
          bass: `pop-push`,
          heldTops: !1,
          capo: 0,
          voicings: {
            ...ya,
            E: {
              root: `E`,
              quality: `maj`,
              frets: [null, null, 2, 1, 0, 0],
              fingers: [null, null, 2, 1, 0, 0],
            },
          },
        },
      },
      {
        ...Z(`photograph`, `Photograph (Ed Sheeran)`, [
          `E`,
          `E`,
          `C#m`,
          `C#m`,
          `Bsus4`,
          `Bsus4`,
          `Asus2`,
          `Asus2`,
        ]),
        song: {
          group: `Photograph (Ed Sheeran)`,
          variant: t(`Strum`),
          key: `E`,
          bpm: 108,
          pattern: { kind: `strum`, id: `photograph-strum` },
          drums: null,
          bass: `pop-push`,
          heldTops: !1,
          capo: 0,
          voicings: ya,
        },
      },
      {
        ...Z(`eine-kleine-nachtmusik`, `Eine kleine Nachtmusik (Mozart)`, [
          `G`,
          `G`,
          `D7`,
          `D7`,
          `G`,
          `D7`,
          `G`,
          `D7`,
        ]),
        song: {
          group: `Eine kleine Nachtmusik (Mozart)`,
          variant: t(`Picking`),
          key: `G`,
          bpm: 136,
          pattern: { kind: `pick`, id: `eine-kleine-nachtmusik` },
          drums: null,
          bass: `root-quarters`,
          heldTops: !1,
          capo: 0,
          voicings: {
            G: { root: `G`, quality: `maj`, frets: [null, 10, 9, 7, 8, 7] },
            D7: {
              root: `D`,
              quality: `7`,
              frets: [null, 5, 7, 5, 7, 5],
              fingers: [null, 1, 2, 1, 3, 1],
            },
          },
        },
      },
      {
        ...Z(`tears-in-heaven-pick`, `Tears in Heaven (Eric Clapton)`, [
          `A E/G#`,
          `F#m F#m/E`,
          `D/F# E7sus4`,
          `A`,
        ]),
        song: {
          group: `Tears in Heaven (Eric Clapton)`,
          variant: t(`Picking`),
          key: `A`,
          bpm: 77,
          pattern: { kind: `pick`, id: `tears-in-heaven-pick` },
          drums: null,
          bass: `ballad`,
          heldTops: !1,
          capo: 0,
          voicings: {
            ...ba,
            'F#m': {
              root: `F#`,
              quality: `min`,
              frets: [2, null, null, 2, 2, null],
              fingers: [1, null, null, 2, 3, null],
            },
            'F#m/E': {
              root: `F#`,
              quality: `m7`,
              frets: [0, null, null, 2, 2, null],
              fingers: [null, null, null, 2, 3, null],
            },
          },
        },
      },
      {
        ...Z(`tears-in-heaven`, `Tears in Heaven (Eric Clapton)`, [
          `A E/G#`,
          `F#m F#m/E`,
          `D/F# E7`,
          `A`,
        ]),
        song: {
          group: `Tears in Heaven (Eric Clapton)`,
          variant: t(`Strum`),
          key: `A`,
          bpm: 77,
          pattern: { kind: `strum`, id: `tears-in-heaven-strum` },
          drums: null,
          bass: `ballad`,
          heldTops: !1,
          capo: 0,
          voicings: ba,
        },
      },
      {
        ...Z(`dont-look-back-pick`, `Don't Look Back in Anger (Oasis)`, [
          `C G`,
          `Am E`,
          `F G`,
          `C G@12`,
        ]),
        song: {
          group: `Don't Look Back in Anger (Oasis)`,
          variant: t(`Picking`),
          key: `C`,
          bpm: 82,
          pattern: { kind: `pick`, id: `dont-look-back-pick` },
          drums: null,
          bass: `rock-lead`,
          heldTops: !1,
          capo: 0,
          voicings: xa,
        },
      },
      {
        ...Z(`dont-look-back`, `Don't Look Back in Anger (Oasis)`, [
          `C G`,
          `Am E`,
          `F G`,
          `C G@12`,
        ]),
        song: {
          group: `Don't Look Back in Anger (Oasis)`,
          variant: t(`Strum`),
          key: `C`,
          bpm: 82,
          pattern: { kind: `strum`, id: `dont-look-back-strum` },
          drums: null,
          bass: `rock-lead`,
          heldTops: !1,
          capo: 0,
          voicings: xa,
        },
      },
      {
        ...Z(`rondo-alla-turca`, `Rondo alla Turca (Mozart)`, [
          `Am`,
          `Am`,
          `Am`,
          `Am`,
          `Em`,
          `Em`,
          `Em B@6`,
          `Em E@4`,
        ]),
        song: {
          group: `Rondo alla Turca (Mozart)`,
          variant: t(`Picking`),
          key: `Am`,
          bpm: 120,
          pattern: { kind: `pick`, id: `rondo-alla-turca` },
          drums: null,
          bass: `two-beat`,
          heldTops: !1,
          capo: 0,
          voicings: {
            Am: { root: `A`, quality: `min`, frets: [null, 0, 2, 2, 1, 0] },
            Em: {
              root: `E`,
              quality: `min`,
              frets: [0, 2, 2, 0, 0, 0],
              fingers: [0, 1, 2, 0, 0, 0],
            },
            B: {
              root: `B`,
              quality: `maj`,
              frets: [null, 2, null, null, 4, 2],
              fingers: [null, 1, null, null, 4, 1],
              barre: { fret: 2, from: 1, to: 5 },
            },
            E: { root: `E`, quality: `maj`, frets: [0, 2, 2, 1, 0, 0] },
          },
        },
      },
      {
        ...Z(`hey-there-delilah-pick`, `Hey There Delilah (Plain White T's)`, [
          `D5`,
          `F#m`,
          `D5`,
          `F#m`,
          `Bm`,
          `G A`,
          `Bm`,
          `A`,
        ]),
        song: {
          group: `Hey There Delilah (Plain White T's)`,
          variant: t(`Picking`),
          key: `D`,
          bpm: 104,
          pattern: { kind: `pick`, id: `hey-there-delilah-pick` },
          drums: null,
          bass: `root-quarters`,
          heldTops: !1,
          capo: 0,
          voicings: {
            D5: { root: `D`, quality: `5`, frets: [null, null, 0, 2, 3, null] },
            'F#m': { root: `F#`, quality: `min`, frets: [null, null, 4, 2, 2, null] },
            Bm: { root: `B`, quality: `min`, frets: [null, 2, null, 4, 3, null] },
            G: { root: `G`, quality: `maj`, frets: [3, null, null, 4, 3, null] },
            A: { root: `A`, quality: `maj`, frets: [null, 0, null, 2, 2, null] },
          },
        },
      },
      {
        ...Z(`hey-there-delilah`, `Hey There Delilah (Plain White T's)`, [
          `D`,
          `F#m`,
          `D`,
          `F#m`,
          `Bm`,
          `G A`,
          `Bm`,
          `A`,
        ]),
        song: {
          group: `Hey There Delilah (Plain White T's)`,
          variant: t(`Strum`),
          key: `D`,
          bpm: 104,
          pattern: { kind: `strum`, id: `hey-there-delilah-strum` },
          drums: null,
          bass: `root-quarters`,
          heldTops: !1,
          capo: 0,
          voicings: {
            D: { root: `D`, quality: `maj`, frets: [null, null, 0, 2, 3, 2] },
            'F#m': { root: `F#`, quality: `min`, frets: [2, 4, 4, 2, 2, 2] },
            Bm: { root: `B`, quality: `min`, frets: [null, 2, 4, 4, 3, 2] },
            G: { root: `G`, quality: `maj`, frets: [3, 2, 0, 0, 3, 3] },
            A: { root: `A`, quality: `maj`, frets: [null, 0, 2, 2, 2, 0] },
          },
        },
      },
      {
        ...Z(`bach-cello-prelude`, `Cello Suite No. 1 Prelude (Bach)`, [`G`, `C`, `D7`, `G`]),
        song: {
          group: `Cello Suite No. 1 Prelude (Bach)`,
          variant: t(`Picking`),
          key: `G`,
          bpm: 72,
          pattern: { kind: `pick`, id: `bach-cello-prelude` },
          drums: null,
          bass: `long`,
          heldTops: !1,
          capo: 0,
          voicings: {
            G: { root: `G`, quality: `maj`, frets: [3, 2, 0, 0, 0, 3] },
            C: { root: `C`, quality: `maj`, frets: [null, 3, 2, 0, 1, 0] },
            D7: { root: `D`, quality: `7`, frets: [null, null, 0, 2, 1, 2] },
          },
        },
      },
      {
        ...Z(`love-yourself-pick`, `Love Yourself (Justin Bieber)`, [
          `E B/D#`,
          `C#m`,
          `F#m E`,
          `B/D#`,
        ]),
        song: {
          group: `Love Yourself (Justin Bieber)`,
          variant: t(`Picking`),
          key: `E`,
          bpm: 100,
          pattern: { kind: `pick`, id: `love-yourself-pick` },
          drums: null,
          bass: `pop-push`,
          heldTops: !1,
          capo: 0,
          voicings: {
            E: { root: `E`, quality: `maj`, frets: [0, 7, null, null, 9, null] },
            'B/D#': { root: `B`, quality: `maj`, frets: [null, 6, null, null, 7, null] },
            'C#m': { root: `C#`, quality: `min`, frets: [null, 4, null, null, 5, null] },
            'F#m': { root: `F#`, quality: `min`, frets: [null, 9, null, null, 10, null] },
          },
        },
      },
      {
        ...Z(`love-yourself`, `Love Yourself (Justin Bieber)`, [`E B/D#`, `C#m`, `F#m E`, `B/D#`]),
        song: {
          group: `Love Yourself (Justin Bieber)`,
          variant: t(`Strum`),
          key: `E`,
          bpm: 100,
          pattern: { kind: `strum`, id: `love-yourself-strum` },
          drums: null,
          bass: `pop-push`,
          heldTops: !1,
          capo: 0,
          voicings: {
            E: { root: `E`, quality: `maj`, frets: [0, 2, 2, 1, 0, 0] },
            'B/D#': { root: `B`, quality: `maj`, frets: [null, 6, 4, 4, 4, null] },
            'C#m': { root: `C#`, quality: `min`, frets: [null, 4, 6, 6, 5, 4] },
            'F#m': { root: `F#`, quality: `min`, frets: [2, 4, 4, 2, 2, 2] },
          },
        },
      },
      {
        ...Z(`wake-me-up-pick`, `Wake Me Up When September Ends (Green Day)`, [
          `G5`,
          `G5/F#`,
          `Em7`,
          `G5/D`,
          `C`,
          `Cm`,
          `G`,
          `G`,
        ]),
        song: {
          group: `Wake Me Up When September Ends (Green Day)`,
          variant: t(`Picking`),
          key: `G`,
          bpm: 105,
          pattern: { kind: `pick`, id: `wake-me-up-pick` },
          drums: null,
          bass: `wake-me-up-bass`,
          heldTops: !1,
          capo: 0,
          voicings: Sa,
        },
      },
      {
        ...Z(`wake-me-up`, `Wake Me Up When September Ends (Green Day)`, [
          `G5`,
          `G5/F#`,
          `Em7`,
          `G5/D`,
          `C`,
          `Cm`,
          `G`,
          `G`,
        ]),
        song: {
          group: `Wake Me Up When September Ends (Green Day)`,
          variant: t(`Strum`),
          key: `G`,
          bpm: 105,
          pattern: { kind: `strum`, id: `wake-me-up-strum` },
          drums: null,
          bass: `wake-me-up-bass`,
          heldTops: !1,
          capo: 0,
          voicings: Sa,
        },
      },
      {
        ...Z(`yellow-pick`, `Yellow (Coldplay)`, [`B`, `B`, `F#6`, `F#6`, `Emaj7`, `Emaj7`]),
        song: {
          group: `Yellow (Coldplay)`,
          variant: t(`Picking`),
          key: `B`,
          bpm: 87,
          pattern: { kind: `pick`, id: `yellow-pick` },
          drums: null,
          bass: `root-8ths`,
          heldTops: !1,
          capo: 0,
          tuning: [40, 45, 47, 55, 59, 63],
          voicings: Ca,
        },
      },
      {
        ...Z(`yellow`, `Yellow (Coldplay)`, [`B`, `B`, `F#6`, `F#6`, `Emaj7`, `Emaj7`]),
        song: {
          group: `Yellow (Coldplay)`,
          variant: t(`Strum`),
          key: `B`,
          bpm: 87,
          pattern: { kind: `strum`, id: `yellow-strum` },
          drums: null,
          bass: `root-8ths`,
          heldTops: !1,
          capo: 0,
          tuning: [40, 45, 47, 55, 59, 63],
          voicings: Ca,
        },
      },
      {
        ...Z(`minuet-in-g-pick`, `Minuet in G (Petzold)`, [
          `G`,
          `G/B`,
          `C`,
          `G/B`,
          `Am`,
          `G`,
          `D G@4`,
          `D`,
        ]),
        song: {
          group: `Minuet in G (Petzold)`,
          variant: t(`Picking`),
          key: `G`,
          bpm: 120,
          pattern: { kind: `pick`, id: `minuet-in-g` },
          drums: null,
          bass: `three-quarters`,
          heldTops: !1,
          capo: 0,
          voicings: mo,
        },
      },
      {
        ...Z(`minuet-in-g`, `Minuet in G (Petzold)`, [
          `G`,
          `G/B`,
          `C`,
          `G/B`,
          `Am`,
          `G`,
          `D G@4`,
          `D`,
        ]),
        song: {
          group: `Minuet in G (Petzold)`,
          variant: t(`Strum`),
          key: `G`,
          bpm: 120,
          pattern: { kind: `strum`, id: `minuet-in-g-strum` },
          drums: null,
          bass: `three-quarters`,
          heldTops: !1,
          capo: 0,
          voicings: mo,
        },
      },
      {
        ...Z(`sultans-of-swing-solo`, `Sultans of Swing (Dire Straits)`, [
          `Dm/A C/G@10 Bb/F@14`,
          `Bb/F F/A@12`,
          `F/A C/G@2 C@12`,
          `C`,
          `Dm/A C/G@10 Bb/F@14`,
          `Bb/F F/A@12`,
          `F/A C/G@2 C@15`,
          `C`,
          `Dm`,
          `Bb`,
          `C`,
          `C`,
          `Dm`,
          `Bb`,
          `C`,
          `C`,
          `Dm`,
          `Bb`,
          `C`,
          `C`,
        ]),
        song: {
          group: `Sultans of Swing (Dire Straits)`,
          variant: t(`Picking`),
          added: `2026-11-29`,
          key: `Dm`,
          bpm: 149,
          pattern: { kind: `pick`, id: `sultans-of-swing-solo` },
          drums: null,
          drumPart: `sultans-of-swing-drums-2`,
          bass: `sultans-of-swing-bass-2`,
          heldTops: !1,
          capo: 0,
          instrument: `electric`,
          preset: `crunch`,
          guitar: `tele-neck`,
          amp: { gain: 0 },
          eq: { low: 0, mid: 0, high: 1 },
          band: !0,
          reverb: { mix: 0.38, type: `hall` },
          delay: { mix: 0.25, timeMs: 125, feedback: 0.45 },
          voicings: so,
          barVoicings: [
            void 0,
            void 0,
            void 0,
            void 0,
            void 0,
            void 0,
            { ...so, C: co },
            { C: co },
            void 0,
            void 0,
            void 0,
            void 0,
            void 0,
            {
              Bb: {
                root: `Bb`,
                quality: `maj`,
                frets: [null, null, 8, 7, 6, null],
                fingers: [null, null, 3, 2, 1, null],
              },
            },
            {
              C: {
                root: `C`,
                quality: `maj`,
                frets: [null, null, null, 9, 8, 8],
                fingers: [null, null, null, 2, 1, 1],
                barre: { fret: 8, from: 4, to: 5 },
              },
            },
            {
              C: {
                root: `C`,
                quality: `maj`,
                frets: [null, null, null, 9, 8, 8],
                fingers: [null, null, null, 2, 1, 1],
                barre: { fret: 8, from: 4, to: 5 },
              },
            },
          ],
        },
      },
      {
        ...Z(`jingle-bells-pick`, `Jingle Bells (Christmas)`, [
          `G`,
          `G`,
          `C G`,
          `A7 D7`,
          `G`,
          `G`,
          `C G`,
          `D7 G`,
        ]),
        song: {
          group: `Jingle Bells (Christmas)`,
          variant: t(`Picking`),
          added: `2026-11-29`,
          key: `G`,
          bpm: 100,
          pattern: { kind: `pick`, id: `jingle-bells` },
          drums: null,
          bass: `root-quarters`,
          heldTops: !1,
          capo: 0,
          voicings: uo,
          band: !0,
          instrument: `electric`,
          preset: `crunch`,
          guitar: `tele-neck`,
          amp: { gain: 0.01 },
          eq: { low: 0, mid: 0, high: 1 },
        },
      },
      {
        ...Z(`jingle-bells`, `Jingle Bells (Christmas)`, [
          `G`,
          `G`,
          `C G`,
          `A7 D7`,
          `G`,
          `G`,
          `C G`,
          `D7 G`,
        ]),
        song: {
          group: `Jingle Bells (Christmas)`,
          variant: t(`Strum`),
          added: `2026-11-29`,
          key: `G`,
          bpm: 100,
          pattern: { kind: `strum`, id: `jingle-bells-strum` },
          drums: null,
          bass: `root-quarters`,
          heldTops: !1,
          capo: 0,
          voicings: lo,
          band: !0,
          instrument: `electric`,
          preset: `crunch`,
          guitar: `tele-neck`,
          amp: { gain: 0.01 },
          eq: { low: 0, mid: 0, high: 1 },
        },
      },
      {
        ...Z(`silent-night-pick`, `Silent Night (Christmas)`, [
          ...`G G G G D D7 G G C C G G C C G G D D7 G G G D7 G G`.split(` `),
        ]),
        song: {
          group: `Silent Night (Christmas)`,
          variant: t(`Picking`),
          added: `2026-11-29`,
          key: `G`,
          bpm: 80,
          pattern: { kind: `pick`, id: `silent-night` },
          drums: null,
          bass: `three-quarters`,
          heldTops: !1,
          capo: 0,
          voicings: { ...uo, D: { root: `D`, quality: `maj`, frets: [null, null, 0, 2, 3, 2] } },
          barVoicings: [
            ...Array(16).fill(void 0),
            ...[, , , ,].fill({ ...lo, ...fo }),
            { ...lo, ...po },
          ],
        },
      },
      {
        ...Z(`silent-night`, `Silent Night (Christmas)`, [
          ...`G G G G D7 D7 G G C C G G C C G G D7 D7 G G G D7 G G`.split(` `),
        ]),
        song: {
          group: `Silent Night (Christmas)`,
          variant: t(`Strum`),
          added: `2026-11-29`,
          key: `G`,
          bpm: 80,
          pattern: { kind: `strum`, id: `silent-night-strum` },
          drums: null,
          bass: `three-quarters`,
          heldTops: !1,
          capo: 0,
          voicings: lo,
        },
      },
      {
        ...Z(`sweet-home-alabama-riff`, `Sweet Home Alabama (Lynyrd Skynyrd)`, [`D Csus2`, `G`]),
        song: {
          group: `Sweet Home Alabama (Lynyrd Skynyrd)`,
          variant: t(`Picking`),
          key: `D`,
          bpm: 98,
          pattern: { kind: `pick`, id: `sweet-home-alabama-riff` },
          drums: `rock-8ths`,
          bass: `rock-lead`,
          heldTops: !1,
          capo: 0,
          instrument: `electric`,
          preset: `crunch`,
          guitar: `tele-bridge`,
          amp: { gain: 0 },
          voicings: {
            D: { root: `D`, quality: `maj`, frets: [null, null, 0, 2, 3, 2] },
            Csus2: { root: `C`, quality: `sus2`, frets: [null, 3, 0, 0, 3, 3] },
            G: { root: `G`, quality: `maj`, frets: [3, 2, 0, 0, 3, 3] },
          },
        },
      },
      {
        ...Z(`sweet-home-alabama`, `Sweet Home Alabama (Lynyrd Skynyrd)`, [`D Cadd9`, `G`]),
        song: {
          group: `Sweet Home Alabama (Lynyrd Skynyrd)`,
          variant: t(`Strum`),
          key: `D`,
          bpm: 98,
          pattern: { kind: `strum`, id: `sweet-home-alabama-strum` },
          drums: `rock-8ths`,
          bass: `rock-lead`,
          heldTops: !1,
          capo: 0,
          instrument: `electric`,
          preset: `crunch`,
          guitar: `tele-bridge`,
          amp: { gain: 0 },
          voicings: {
            D: { root: `D`, quality: `maj`, frets: [null, null, 0, 2, 3, 2] },
            Cadd9: { root: `C`, quality: `add9`, frets: [null, 3, 2, 0, 3, 3] },
            G: { root: `G`, quality: `maj`, frets: [3, 2, 0, 0, 3, 3] },
          },
        },
      },
      {
        ...Z(`bach-bourree`, `Bourrée in E minor (Bach)`, [
          `Em B7`,
          `Em D7@12`,
          `G Bm`,
          `G Em`,
          `Em B7`,
          `Em D7@12`,
          `G D`,
          `G B7@14`,
        ]),
        song: {
          group: `Bourrée in E minor (Bach)`,
          variant: t(`Picking`),
          key: `Em`,
          bpm: 120,
          pattern: { kind: `pick`, id: `bach-bourree` },
          drums: null,
          bass: `long`,
          heldTops: !1,
          capo: 0,
          voicings: {
            Em: { root: `E`, quality: `min`, frets: [0, 2, 2, 0, 0, 0] },
            B7: { root: `B`, quality: `7`, frets: [null, 2, 1, 2, 0, 2] },
            D7: { root: `D`, quality: `7`, frets: [null, null, 0, 2, 1, 2] },
            G: { root: `G`, quality: `maj`, frets: [3, 2, 0, 0, 0, 3] },
            Bm: { root: `B`, quality: `min`, frets: [null, 2, 4, 4, 3, 2] },
            D: { root: `D`, quality: `maj`, frets: [null, 5, 4, 2, 3, 2] },
          },
        },
      },
      {
        ...Z(`zombie-pick`, `Zombie (The Cranberries)`, [`Em`, `C5`, `G`, `Dadd9/F#`]),
        song: {
          group: `Zombie (The Cranberries)`,
          variant: t(`Picking`),
          key: `Em`,
          bpm: 83,
          pattern: { kind: `pick`, id: `zombie-pick` },
          drums: null,
          bass: `root-8ths`,
          heldTops: !1,
          capo: 0,
          lead: { part: `zombie-lead`, guitar: `tele-neck` },
          voicings: {
            Em: {
              root: `E`,
              quality: `min`,
              frets: [0, 2, 2, 0, 0, 0],
              fingers: [0, 1, 2, 0, 0, 0],
            },
            C5: { root: `C`, quality: `5`, frets: [null, 3, 5, 0, null, null] },
            G: { root: `G`, quality: `maj`, frets: [3, 2, 0, 0, null, null] },
            'Dadd9/F#': { root: `D`, quality: `add9`, frets: [2, 0, 0, 0, 3, 0] },
          },
        },
      },
      {
        ...Z(`zombie`, `Zombie (The Cranberries)`, [`Em`, `Cmaj7`, `G6`, `Dadd9/F#`]),
        song: {
          group: `Zombie (The Cranberries)`,
          variant: t(`Strum`),
          key: `Em`,
          bpm: 83,
          pattern: { kind: `strum`, id: `zombie-strum` },
          drums: null,
          bass: `root-8ths`,
          heldTops: !1,
          capo: 0,
          voicings: {
            Em: {
              root: `E`,
              quality: `min`,
              frets: [0, 2, 2, 0, 0, 0],
              fingers: [0, 1, 2, 0, 0, 0],
            },
            Cmaj7: { root: `C`, quality: `maj7`, frets: [null, 3, 2, 0, 0, 0] },
            G6: {
              root: `G`,
              quality: `maj`,
              frets: [3, 2, 0, 0, 0, 0],
              fingers: [3, 2, 0, 0, 0, 0],
            },
            'Dadd9/F#': { root: `D`, quality: `add9`, frets: [2, 0, 0, 0, 3, 0] },
          },
        },
      },
      {
        ...Z(`dust-in-the-wind-pick`, `Dust in the Wind (Kansas)`, [
          `C G/B`,
          `Am`,
          `G Dm7`,
          `Am G/B@14`,
        ]),
        song: {
          group: `Dust in the Wind (Kansas)`,
          variant: t(`Picking`),
          key: `C`,
          bpm: 94,
          pattern: { kind: `pick`, id: `dust-in-the-wind-pick` },
          drums: null,
          bass: `long`,
          heldTops: !1,
          capo: 0,
          voicings: wa,
        },
      },
      {
        ...Z(`dust-in-the-wind`, `Dust in the Wind (Kansas)`, [
          `C G/B`,
          `Am`,
          `G Dm7`,
          `Am G/B@14`,
        ]),
        song: {
          group: `Dust in the Wind (Kansas)`,
          variant: t(`Strum`),
          key: `C`,
          bpm: 94,
          pattern: { kind: `strum`, id: `dust-in-the-wind-strum` },
          drums: null,
          bass: `long`,
          heldTops: !1,
          capo: 0,
          voicings: wa,
        },
      },
      {
        ...Z(`here-comes-the-sun-riff`, `Here Comes the Sun (The Beatles)`, [
          `D`,
          `D G@14`,
          `G`,
          `A7`,
        ]),
        song: {
          group: `Here Comes the Sun (The Beatles)`,
          variant: t(`Picking`),
          key: `D`,
          bpm: 129,
          pattern: { kind: `pick`, id: `here-comes-the-sun-riff` },
          drums: null,
          bass: `pop-push`,
          heldTops: !1,
          capo: 7,
          voicings: Ta,
        },
      },
      {
        ...Z(`here-comes-the-sun`, `Here Comes the Sun (The Beatles)`, [`D`, `D G@14`, `G`, `A7`]),
        song: {
          group: `Here Comes the Sun (The Beatles)`,
          variant: t(`Strum`),
          key: `D`,
          bpm: 129,
          pattern: { kind: `strum`, id: `here-comes-the-sun-strum` },
          drums: null,
          bass: `pop-push`,
          heldTops: !1,
          capo: 7,
          voicings: Ta,
        },
      },
      {
        ...Z(`let-it-be-pick`, `Let It Be (The Beatles)`, [
          `C G`,
          `Am Fmaj7`,
          `C G`,
          `F C`,
          `Am G`,
          `F C`,
          `C G`,
          `F C`,
        ]),
        song: {
          group: `Let It Be (The Beatles)`,
          variant: t(`Picking`),
          key: `C`,
          bpm: 72,
          pattern: { kind: `pick`, id: `let-it-be-pick` },
          drums: null,
          bass: `let-it-be-bass`,
          heldTops: !1,
          capo: 0,
          voicings: Ea,
        },
      },
      {
        ...Z(`let-it-be`, `Let It Be (The Beatles)`, [
          `C G`,
          `Am Fmaj7`,
          `C G`,
          `F C`,
          `Am G`,
          `F C`,
          `C G`,
          `F C`,
        ]),
        song: {
          group: `Let It Be (The Beatles)`,
          variant: t(`Strum`),
          key: `C`,
          bpm: 72,
          pattern: { kind: `strum`, id: `let-it-be-strum` },
          drums: null,
          bass: `let-it-be-bass`,
          heldTops: !1,
          capo: 0,
          voicings: Ea,
        },
      },
      {
        ...Z(`lagrima`, `Lágrima (Tárrega)`, [
          `E`,
          `B7`,
          `E`,
          `B7`,
          `C#m F#m@8`,
          `E F#m7@4`,
          `E B7@8`,
          `E`,
        ]),
        song: {
          group: `Lágrima (Tárrega)`,
          variant: t(`Picking`),
          key: `E`,
          bpm: 60,
          pattern: { kind: `pick`, id: `lagrima` },
          drums: null,
          bass: `three-long`,
          heldTops: !1,
          capo: 0,
          voicings: {
            E: { root: `E`, quality: `maj`, frets: [0, 2, 2, 1, 0, 0] },
            B7: { root: `B`, quality: `7`, frets: [null, 2, 1, 2, 0, 2] },
            'C#m': { root: `C#`, quality: `min`, frets: [null, 4, 6, 6, 5, 4] },
            'F#m': { root: `F#`, quality: `min`, frets: [2, 4, 4, 2, 2, 2] },
            'F#m7': { root: `F#`, quality: `m7`, frets: [2, 4, 2, 2, 2, 2] },
          },
        },
      },
      {
        ...Z(
          `romanza`,
          `Romanza (anonymous)`,
          `Em.Em.Em.Em.Em.Em.Am.Am.B7.B7.Em.Em.B7.B7/D#.Em.Em.E.E.B7/A.B7/A.B7.B7.E.E.E.E.A.A.B7.B7.E.E`.split(
            `.`,
          ),
        ),
        song: {
          group: `Romanza (anonymous)`,
          variant: t(`Picking`),
          added: `2026-11-09`,
          dev: !0,
          key: `Em`,
          bpm: 72,
          pattern: { kind: `pick`, id: `romanza` },
          drums: null,
          bass: `three-long`,
          heldTops: !1,
          capo: 0,
          voicings: Ha,
          barVoicings: [
            ...Array(12).fill(void 0),
            { ...Ha, B7: Ua },
            void 0,
            void 0,
            void 0,
            ...[, , , , , ,].fill(void 0),
            ...[, ,].fill({ ...Ha, E: Ga }),
            ...[, ,].fill({ ...Ha, E: Ka }),
            void 0,
            void 0,
            { ...Ha, B7: Wa },
            { ...Ha, B7: Wa },
          ],
        },
      },
      {
        ...Z(`passacaglia`, `Passacaglia (Handel)`, [
          `Em Am`,
          `D G`,
          `C F#dim`,
          `B7 Em`,
          `Em Am`,
          `D G`,
          `C F#dim`,
          `B7 Em`,
          `Em Am`,
          `D G`,
          `C F#dim`,
          `B7 Em`,
        ]),
        song: {
          group: `Passacaglia (Handel)`,
          variant: t(`Picking`),
          added: `2026-11-19`,
          key: `Em`,
          bpm: 66,
          pattern: { kind: `pick`, id: `passacaglia` },
          drums: null,
          bass: `long`,
          heldTops: !1,
          capo: 3,
          instrument: `acoustic`,
          delay: { mix: 0.16, timeMs: 280, feedback: 0.3 },
          voicings: qa,
          barVoicings: [
            void 0,
            void 0,
            { ...qa, C: Xa },
            { ...qa, B7: Ja },
            ...[, , , , ,].fill(void 0),
            { ...qa, D: Qa },
            { ...qa, 'F#dim': Za },
            { ...qa, B7: Ya },
          ],
        },
      },
      {
        ...Z(`fast-car-riff`, `Fast Car (Tracy Chapman)`, [`Cmaj7 G5@6`, `Em Dadd4@6`]),
        song: {
          group: `Fast Car (Tracy Chapman)`,
          variant: t(`Picking`),
          key: `G`,
          bpm: 104,
          pattern: { kind: `pick`, id: `fast-car-riff` },
          drums: null,
          bass: `ballad`,
          heldTops: !1,
          capo: 2,
          voicings: io,
        },
      },
      {
        ...Z(`fast-car`, `Fast Car (Tracy Chapman)`, [`Cmaj7 G5@6`, `Em Dadd4@6`]),
        song: {
          group: `Fast Car (Tracy Chapman)`,
          variant: t(`Strum`),
          key: `G`,
          bpm: 104,
          pattern: { kind: `strum`, id: `fast-car-strum` },
          drums: null,
          bass: `ballad`,
          heldTops: !1,
          capo: 2,
          voicings: io,
        },
      },
      {
        ...Z(`horse-with-no-name`, `A Horse with No Name (America)`, [`Em`, `D6add9/F#`]),
        song: {
          group: `A Horse with No Name (America)`,
          variant: t(`Strum`),
          key: `Em`,
          bpm: 124,
          pattern: { kind: `strum`, id: `horse-with-no-name-strum` },
          drums: null,
          bass: `horse-with-no-name-bass`,
          heldTops: !1,
          capo: 0,
          voicings: ao,
        },
      },
      {
        ...Z(`stand-by-me-riff`, `Stand By Me (Ben E. King)`, [
          `A`,
          `A`,
          `F#m`,
          `F#m`,
          `D`,
          `E`,
          `A`,
          `A`,
        ]),
        song: {
          group: `Stand By Me (Ben E. King)`,
          variant: t(`Picking`),
          key: `A`,
          bpm: 118,
          pattern: { kind: `pick`, id: `stand-by-me-riff` },
          drums: null,
          bass: `stand-by-me-bass`,
          heldTops: !1,
          capo: 0,
          voicings: ho,
          lead: { part: `stand-by-me-melody` },
        },
      },
      {
        ...Z(`stand-by-me`, `Stand By Me (Ben E. King)`, [
          `G`,
          `G`,
          `Em`,
          `Em`,
          `C`,
          `D`,
          `G`,
          `G`,
        ]),
        song: {
          group: `Stand By Me (Ben E. King)`,
          variant: t(`Strum`),
          key: `G`,
          bpm: 118,
          pattern: { kind: `strum`, id: `stand-by-me-strum` },
          drums: null,
          bass: `stand-by-me-bass`,
          heldTops: !1,
          capo: 2,
          voicings: go,
        },
      },
      {
        ...Z(`stand-by-me-a`, `Stand By Me (Ben E. King)`, [
          `A`,
          `A`,
          `F#m`,
          `F#m`,
          `D`,
          `E`,
          `A`,
          `A`,
        ]),
        song: {
          group: `Stand By Me (Ben E. King)`,
          variant: t(`Strum 2`),
          key: `A`,
          bpm: 118,
          pattern: { kind: `strum`, id: `stand-by-me-strum` },
          drums: null,
          bass: `stand-by-me-bass`,
          heldTops: !1,
          capo: 0,
          voicings: ho,
        },
      },
      ...O.flatMap((e) => e.progressions),
    ]),
  );
function js(e, t) {
  return t ? e : e.filter((e) => !e.song?.dev);
}
function Ms(e) {
  return [...e].sort((e, t) => (t.song?.added ?? ``).localeCompare(e.song?.added ?? ``));
}
var Ns = js(Ms(As), !1);
function Ps(e) {
  return (
    T?.drums.find((t) => t.id === e) ||
    (e ? (wt.find((t) => t.id === e) ?? At.find((t) => t.id === e) ?? qs.get(e)) : void 0)
  );
}
function Fs(e) {
  return !!e && At.some((t) => t.id === e);
}
function Is(e) {
  return (
    T?.strums.find((t) => t.id === e) ||
    (e
      ? (Zt.find((t) => t.id === e) ??
        Xt.find((t) => t.id === e) ??
        Yt.find((t) => t.id === e) ??
        Ws.get(e))
      : void 0)
  );
}
function Ls(e) {
  return (
    T?.picks.find((t) => t.id === e) ||
    (e ? (Gt.find((t) => t.id === e) ?? pa.find((t) => t.id === e) ?? Gs.get(e)) : void 0)
  );
}
function Rs(e) {
  return (
    T?.basses.find((t) => t.id === e) ||
    (e ? (Ao.find((t) => t.id === e) ?? Ss.find((t) => t.id === e) ?? Ks.get(e)) : void 0)
  );
}
function zs(e) {
  return (
    T?.progressions.find((t) => t.id === e) ||
    (e ? (Ns.find((t) => t.id === e) ?? $.get(e)) : void 0)
  );
}
function Bs(e) {
  return Is(e) ? { kind: `strum`, id: e } : Ls(e) ? { kind: `pick`, id: e } : null;
}
function Q(e) {
  if (e) return e.kind === `strum` ? Is(e.id) : Ls(e.id);
}
function Vs(e, t) {
  if (!e?.song || !t?.song) return !1;
  let n = Q(e.song.pattern),
    r = Q(t.song.pattern);
  if (!n || !r) return !1;
  let i = (n.beatsPerBar * 60) / e.song.bpm,
    a = (r.beatsPerBar * 60) / t.song.bpm;
  return Math.abs(i - a) <= 0.1 * Math.max(i, a);
}
function Hs(e, t) {
  let n = e?.song?.group;
  if (!n) return [];
  let r = [];
  for (let i of Ns) {
    let a = i.song;
    i !== e &&
      a?.group === n &&
      a.instrument &&
      a.instrument !== t &&
      (r.some((e) => e.instrument === a.instrument && e.guitar === a.guitar) ||
        r.push({ instrument: a.instrument, guitar: a.guitar }));
  }
  return r;
}
function Us(e) {
  if (!e?.song) return !1;
  let t = e.song.group;
  return Ns.some((n) => {
    let r = n.song?.pattern;
    return !r || r.kind !== `pick` || (n !== e && (!t || n.song?.group !== t))
      ? !1
      : !!Ls(r.id)?.sections?.some((e) => (e.octave ?? 0) > 0);
  });
}
var $ = new Map(),
  Ws = new Map(),
  Gs = new Map(),
  Ks = new Map(),
  qs = new Map(),
  Js = new Map(),
  Ys = new Map(),
  Xs = new Map(),
  Zs = new Set();
function Qs(e) {
  $.delete(e);
  for (let t of Xs.get(e) ?? []) $.delete(t);
  Xs.delete(e);
  for (let t of Ys.get(e) ?? [])
    (Ws.delete(t), Gs.delete(t), Ks.delete(t), qs.delete(t), Js.delete(t));
  Ys.delete(e);
}
function $s(e) {
  return !!e && ($.has(e) || (e.startsWith(`user:`) && !!T?.progressions.some((t) => t.id === e)));
}
function ec(e) {
  (Qs(e.progression.id), $.set(e.progression.id, e.progression));
  for (let t of e.extra ?? []) $.set(t.id, t);
  e.extra?.length &&
    Xs.set(
      e.progression.id,
      e.extra.map((e) => e.id),
    );
  for (let t of e.strums) Ws.set(t.id, t);
  for (let t of rt(
    e.picks,
    [e.progression, ...(e.extra ?? [])].map((e) => e.song),
  ))
    Gs.set(t.id, t);
  for (let t of e.basses ?? []) Ks.set(t.id, t);
  for (let t of e.drums ?? []) qs.set(t.id, t);
  for (let t of e.strings ?? []) Js.set(t.id, t);
  Ys.set(
    e.progression.id,
    [...e.strums, ...e.picks, ...(e.basses ?? []), ...(e.drums ?? []), ...(e.strings ?? [])].map(
      (e) => e.id,
    ),
  );
  for (let e of Zs) e();
}
function tc(e) {
  if ($.has(e)) {
    Qs(e);
    for (let e of Zs) e();
  }
}
function nc(e) {
  return (Zs.add(e), () => Zs.delete(e));
}
function rc() {
  return { strums: Ws.values(), picks: Gs.values(), basses: Ks.values(), drums: qs.values() };
}
var ic = () => {},
  ac = new Promise((e) => (ic = e));
function oc() {
  ic();
}
function sc(e, t, n, r, i) {
  return A(e, t, n, j, [], r, i);
}
export {
  dt as $,
  Hs as A,
  Cs as B,
  Q as C,
  Oo as D,
  oc as E,
  _t as F,
  xt as G,
  Us as H,
  T as I,
  ac as J,
  gt as K,
  tc as L,
  Co as M,
  Ls as N,
  ht as O,
  zs as P,
  ut as Q,
  ec as R,
  ko as S,
  xs as T,
  _s as U,
  ws as V,
  Is as W,
  Vs as X,
  sc as Y,
  ot as Z,
  Ht as _,
  a as _t,
  Xt as a,
  oe as at,
  Ps as b,
  ai as c,
  ge as ct,
  bt as d,
  Pe as dt,
  h as et,
  Ss as f,
  ue as ft,
  Zt as g,
  b as gt,
  Yt as h,
  ie as ht,
  wt as i,
  se as it,
  gs as j,
  nc as k,
  Ns as l,
  p as lt,
  pa as m,
  ae as mt,
  Ts as n,
  he as nt,
  Vt as o,
  m as ot,
  At as p,
  Ne as pt,
  rc as q,
  Ao as r,
  me as rt,
  Gt as s,
  ce as st,
  si as t,
  v as tt,
  M as u,
  de as ut,
  Rs as v,
  i as vt,
  Fs as w,
  To as x,
  pt as y,
  St as z,
};
