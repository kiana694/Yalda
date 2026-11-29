var audio = null;
var noise = null;
var voiceFile = null;
var music = null;
var soundOn = true;

function startAudio() {
  if (!audio) {
    var AudioEngine = window.AudioContext || window.webkitAudioContext;
    if (!AudioEngine) return;
    audio = new AudioEngine();

    noise = audio.createBuffer(1, audio.sampleRate / 10, audio.sampleRate);
    var data = noise.getChannelData(0);
    for (var i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;

    voiceFile = new Audio('assets/audio/voice.mp3');
    voiceFile.load();

    music = new Audio('assets/audio/music.mp3');
    music.loop = true;
    music.volume = 0.4;
  }
  if (audio.state === 'suspended') audio.resume();

  if ('speechSynthesis' in window) speechSynthesis.speak(new SpeechSynthesisUtterance(''));
}

function note(freq, start, length, type, volume) {
  var osc = audio.createOscillator();
  var gain = audio.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0, start);
  gain.gain.linearRampToValueAtTime(volume, start + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + length);
  osc.connect(gain).connect(audio.destination);
  osc.start(start);
  osc.stop(start + length);
}

function hoof(start, volume) {
  note(110, start, 0.12, 'sine', 0.5 * volume);

  var click = audio.createBufferSource();
  var filter = audio.createBiquadFilter();
  var gain = audio.createGain();
  click.buffer = noise;
  filter.type = 'lowpass';
  filter.frequency.value = 900;
  gain.gain.setValueAtTime(0.35 * volume, start);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.06);
  click.connect(filter).connect(gain).connect(audio.destination);
  click.start(start);
  click.stop(start + 0.08);
}

function playGallop(seconds) {
  if (!audio || !soundOn) return;
  var now = audio.currentTime;
  for (var t = 0; t < seconds; t += 0.35) {
    var volume = 0.25 + 0.75 * (t / seconds);
    hoof(now + t, volume);
    hoof(now + t + 0.08, volume * 0.8);
    hoof(now + t + 0.17, volume);
  }
}

function playChime() {
  if (!audio || !soundOn) return;
  var now = audio.currentTime;
  [1047, 1319, 1568, 2093].forEach(function (freq, i) {
    note(freq, now + i * 0.09, 1.2, 'sine', 0.18);
    note(freq * 2, now + i * 0.09, 0.4, 'triangle', 0.04);
  });
  for (var i = 0; i < 8; i++) {
    note(2500 + Math.random() * 2000, now + 0.4 + i * 0.08, 0.25, 'sine', 0.05);
  }
}

function playMusic() {
  if (!music || !soundOn) return;
  music.currentTime = 0;
  music.play().catch(function () {});
}

function sayYalda() {
  if (!soundOn) return;

  if (music) {
    music.volume = 0.12;
    setTimeout(function () { music.volume = 0.4; }, 2500);
  }

  if (voiceFile) {
    voiceFile.currentTime = 0;
    voiceFile.play().catch(speak);
  } else {
    speak();
  }
}

function speak() {
  if (!('speechSynthesis' in window)) return;
  var words = new SpeechSynthesisUtterance('یلداتون مبارک');
  var persian = speechSynthesis.getVoices().filter(function (v) {
    return v.lang.indexOf('fa') === 0;
  })[0];

  if (persian) {
    words.voice = persian;
    words.lang = persian.lang;
  } else {
    words.text = 'Yaldatoon mobarak!';
    words.lang = 'en-US';
  }
  words.rate = 0.9;
  words.pitch = 1.1;
  speechSynthesis.cancel();
  speechSynthesis.speak(words);
}

function toggleSound() {
  soundOn = !soundOn;
  if (!soundOn) {
    if ('speechSynthesis' in window) speechSynthesis.cancel();
    if (voiceFile) voiceFile.pause();
    if (music) music.pause();
  } else if (music && music.currentTime > 0) {
    music.play().catch(function () {});
  }
  return soundOn;
}

if ('speechSynthesis' in window) speechSynthesis.getVoices();
