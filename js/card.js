var scene = document.getElementById('scene');
var burst = document.getElementById('burst');
var words = document.getElementById('words');
var snow = document.getElementById('snow');
var button = document.getElementById('replay');
var mute = document.getElementById('mute');
var greeting = 'یلداتون مبارک!';
var timers = [];

function makeLeaves() {
  var colors = ['#d9541e', '#e8892b', '#c8102e', '#f3b23a', '#a8441a'];
  for (var i = 0; i < 18; i++) {
    var leaf = document.createElement('i');
    leaf.className = 'leaf';
    leaf.style.left = (Math.random() * 100) + 'vw';
    leaf.style.width = leaf.style.height = (9 + Math.random() * 8) + 'px';
    leaf.style.background = colors[i % colors.length];
    leaf.style.animationDuration = (9 + Math.random() * 9) + 's';
    leaf.style.animationDelay = (-Math.random() * 18) + 's';
    snow.appendChild(leaf);
  }
}

function makeSnow() {
  for (var i = 0; i < 40; i++) {
    var flake = document.createElement('i');
    flake.style.left = (Math.random() * 100) + 'vw';
    flake.style.width = flake.style.height = (2 + Math.random() * 4) + 'px';
    flake.style.animationDuration = (7 + Math.random() * 8) + 's';
    flake.style.animationDelay = (-Math.random() * 15) + 's';
    snow.appendChild(flake);
  }
}

function throwSeeds() {
  burst.innerHTML = '';
  var colors = ['#c8102e', '#e23b4e', '#f3d48a', '#fff3c4'];

  for (var i = 0; i < 22; i++) {
    var seed = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    seed.setAttribute('cx', 180);
    seed.setAttribute('cy', 102);
    seed.setAttribute('r', 1.2 + Math.random() * 2.3);
    seed.setAttribute('fill', colors[i % colors.length]);
    seed.setAttribute('class', 'seed');
    seed.style.setProperty('--dx', (Math.random() * 110 - 55) + 'px');
    seed.style.setProperty('--dy', (-30 - Math.random() * 70) + 'px');
    seed.style.animationDelay = (0.2 + Math.random() * 0.4) + 's';
    burst.appendChild(seed);
  }
}

function typeGreeting() {
  for (var i = 1; i <= greeting.length; i++) {
    timers.push(setTimeout(function (n) {
      words.textContent = greeting.slice(0, n);
    }, 500 + i * 110, i));
  }
}

function play() {
  timers.forEach(clearTimeout);
  timers = [];
  words.textContent = '';
  scene.classList.remove('riding', 'arrived', 'open');
  document.body.classList.remove('done');
  void scene.getBoundingClientRect();

  scene.classList.add('riding');
  playGallop(3);

  timers.push(setTimeout(function () {
    scene.classList.add('arrived');
  }, 3000));

  timers.push(setTimeout(function () {
    scene.classList.add('open');
    document.body.classList.add('done');
    throwSeeds();
    typeGreeting();
    playChime();
  }, 3700));

  timers.push(setTimeout(sayYalda, 4300));
}

button.addEventListener('click', function () {
  startAudio();
  playMusic();
  play();
  button.textContent = 'دوباره';
});

mute.addEventListener('click', function () {
  var on = toggleSound();
  mute.textContent = on ? '🔊' : '🔇';
  mute.setAttribute('aria-label', on ? 'قطع صدا' : 'پخش صدا');
});

makeSnow();
makeLeaves();
