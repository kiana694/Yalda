var scene = document.getElementById('scene');
var burst = document.getElementById('burst');
var words = document.getElementById('words');
var snow = document.getElementById('snow');
var button = document.getElementById('replay');
var mute = document.getElementById('mute');
var greeting = 'یلداتون مبارک!';
var timers = [];

var leafShapes = [
  {
    body: 'M50 82 C46 78 40 76 33 78 L35 72 L22 70 L26 66 L10 56 L18 54 L12 42 L24 44 L22 36 L34 46 L32 30 L38 34 L40 18 L46 24 L50 4 L54 24 L60 18 L62 34 L68 30 L66 46 L78 36 L76 44 L88 42 L82 54 L90 56 L74 66 L78 70 L65 72 L67 78 C60 76 54 78 50 82 Z',
    veins: 'M50 82 L50 10 M50 70 L16 54 M50 70 L84 54 M50 62 L27 38 M50 62 L73 38 M50 50 L41 22 M50 50 L59 22',
    stem: 'M50 81 Q49 90 46 98'
  },
  {
    body: 'M50 90 C44 86 40 88 36 82 C30 84 26 78 30 72 C22 72 20 64 27 60 C20 56 22 48 30 48 C24 42 28 34 35 36 C32 28 38 22 43 26 C42 16 48 10 50 6 C52 10 58 16 57 26 C62 22 68 28 65 36 C72 34 76 42 70 48 C78 48 80 56 73 60 C80 64 78 72 70 72 C74 78 70 84 64 82 C60 88 56 86 50 90 Z',
    veins: 'M50 90 L50 10 M50 78 L34 78 M50 78 L66 78 M50 64 L28 62 M50 64 L72 62 M50 50 L31 44 M50 50 L69 44 M50 36 L40 28 M50 36 L60 28',
    stem: 'M50 89 Q50 94 48 99'
  },
  {
    body: 'M50 90 C30 76 22 52 30 32 C35 20 43 12 50 4 C57 12 65 20 70 32 C78 52 70 76 50 90 Z',
    veins: 'M50 90 L50 8 M50 78 L34 70 M50 78 L66 70 M50 64 L29 54 M50 64 L71 54 M50 50 L30 38 M50 50 L70 38 M50 36 L36 24 M50 36 L64 24',
    stem: 'M50 89 Q51 94 49 99'
  }
];

var ns = 'http://www.w3.org/2000/svg';
var falling = [];
var landedCount = 0;
var maxLanded = Math.round(Math.min(70, window.innerWidth / 11));

function makeLeaf() {
  var shape = leafShapes[Math.floor(Math.random() * leafShapes.length)];
  var grad = 'leafGrad' + (1 + Math.floor(Math.random() * 5));
  var size = 22 + Math.random() * 22;

  var leaf = document.createElementNS(ns, 'svg');
  leaf.setAttribute('viewBox', '0 0 100 100');
  leaf.setAttribute('width', size);
  leaf.setAttribute('height', size);
  leaf.setAttribute('class', 'leaf');
  leaf.innerHTML =
    '<path d="' + shape.stem + '" stroke="#5a2c10" stroke-width="2.4" fill="none" stroke-linecap="round"/>' +
    '<path d="' + shape.body + '" fill="url(#' + grad + ')" stroke="rgba(60,20,5,0.55)" stroke-width="1.2" stroke-linejoin="round"/>' +
    '<path d="' + shape.veins + '" stroke="rgba(255,226,160,0.5)" stroke-width="1.1" fill="none" stroke-linecap="round"/>';
  snow.appendChild(leaf);

  return {
    el: leaf,
    size: size,
    x: Math.random() * window.innerWidth,
    y: -size,
    speed: 35 + Math.random() * 40,
    sway: 20 + Math.random() * 45,
    swaySpeed: 0.8 + Math.random() * 1.2,
    phase: Math.random() * 6.28,
    spin: (Math.random() - 0.5) * 140,
    flipSpeed: 1.5 + Math.random() * 2.5,
    angle: Math.random() * 360,
    rest: Math.random() * 34
  };
}

function landLeaf(leaf, x) {
  var tilt = 55 + Math.random() * 20;
  var maxX = window.innerWidth - leaf.size;
  x = Math.max(0, Math.min(x, maxX));
  leaf.el.style.top = 'auto';
  leaf.el.style.left = (x / window.innerWidth * 100) + '%';
  leaf.el.style.bottom = Math.max(0, leaf.rest - leaf.size * 0.1) + 'px';
  leaf.el.style.transform = 'perspective(400px) rotateX(' + tilt + 'deg) rotate(' + leaf.angle + 'deg)';
  landedCount++;
}

function dropLeaves() {
  var last = performance.now();
  var spawnTimer = 0;

  function frame(now) {
    var dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    var ground = window.innerHeight;

    spawnTimer -= dt;
    if (spawnTimer <= 0 && landedCount + falling.length < maxLanded && falling.length < 14) {
      falling.push(makeLeaf());
      spawnTimer = 0.5 + Math.random() * 0.9;
    }

    falling = falling.filter(function (leaf) {
      var t = now / 1000;
      leaf.y += leaf.speed * dt;
      leaf.angle += leaf.spin * dt;
      var x = leaf.x + Math.sin(t * leaf.swaySpeed + leaf.phase) * leaf.sway;

      if (leaf.y >= ground - leaf.rest - leaf.size) {
        landLeaf(leaf, x);
        return false;
      }
      var flip = Math.cos(t * leaf.flipSpeed + leaf.phase) * 70;
      leaf.el.style.transform = 'translate(' + x + 'px,' + leaf.y + 'px) perspective(400px) rotateX(' + flip + 'deg) rotate(' + leaf.angle + 'deg)';
      return true;
    });

    if (falling.length || landedCount < maxLanded) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

function makeLeaves() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    for (var i = 0; i < 40; i++) {
      var leaf = makeLeaf();
      landLeaf(leaf, leaf.x);
    }
    return;
  }
  dropLeaves();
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
