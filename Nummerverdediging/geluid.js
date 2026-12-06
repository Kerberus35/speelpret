"use strict";

const gameAudio = (() => {
  let context;
  let output;
  let noise;
  let enabled = true;

  function unlock() {
    if (!enabled) return;
    if (!context) {
      const Audio = window.AudioContext || window.webkitAudioContext;
      if (!Audio) return;
      context = new Audio();
      output = context.createGain();
      output.gain.value = .4;
      output.connect(context.destination);

      const samples = Math.ceil(context.sampleRate * .6);
      noise = context.createBuffer(1, samples, context.sampleRate);
      const channel = noise.getChannelData(0);
      for (let i = 0; i < samples; i++) channel[i] = Math.random() * 2 - 1;
    }
    if (context.state === "suspended") return context.resume().catch(() => {});
  }

  function envelope(source, start, duration, volume) {
    const gain = context.createGain();
    gain.gain.setValueAtTime(.001, start);
    gain.gain.exponentialRampToValueAtTime(volume, start + .012);
    gain.gain.exponentialRampToValueAtTime(.001, start + duration);
    source.connect(gain);
    gain.connect(output);
  }

  function tone(start, duration, from, to, volume, type = "sine") {
    const oscillator = context.createOscillator();
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(from, start);
    oscillator.frequency.exponentialRampToValueAtTime(to, start + duration);
    envelope(oscillator, start, duration, volume);
    oscillator.start(start);
    oscillator.stop(start + duration);
  }

  function rush(start, duration, from, to, volume, type = "lowpass") {
    const source = context.createBufferSource();
    source.buffer = noise;
    const filter = context.createBiquadFilter();
    filter.type = type;
    filter.frequency.setValueAtTime(from, start);
    filter.frequency.exponentialRampToValueAtTime(to, start + duration);
    source.connect(filter);
    envelope(filter, start, duration, volume);
    source.start(start);
    source.stop(start + duration);
  }

  const effects = {
    radar(time) {
      tone(time, .14, 760, 570, .14);
      tone(time + .13, .18, 1230, 980, .10);
    },
    alarm(time) {
      tone(time, .12, 405, 590, .17, "triangle");
      tone(time + .16, .15, 515, 760, .17, "triangle");
    },
    wrong(time) {
      tone(time, .10, 290, 255, .13, "triangle");
      tone(time + .10, .15, 215, 165, .12, "triangle");
    },
    launch(time) {
      rush(time, .48, 390, 1950, .44);
      rush(time + .045, .43, 2100, 620, .26, "bandpass");
      tone(time, .23, 100, 235, .09, "triangle");
    },
    explosion(time) {
      rush(time, .37, 2200, 220, .46);
      tone(time, .30, 125, 50, .23, "triangle");
    },
    impact(time) {
      rush(time, .48, 1100, 100, .44);
      tone(time, .40, 100, 34, .27, "triangle");
    },
  };

  function play(effect) {
    if (!enabled || !context) return;
    const draw = () => {
      if (enabled && context.state === "running") effects[effect](context.currentTime + .015);
    };
    if (context.state === "running") draw();
    else if (context.state === "suspended") context.resume().then(draw).catch(() => {});
  }

  function setEnabled(value) {
    enabled = value;
    if (output) output.gain.value = value ? .4 : 0;
    if (value) unlock();
  }

  return { unlock, play, setEnabled };
})();
