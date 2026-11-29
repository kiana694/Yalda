# Yalda

کارت پستال تبریک یلدا — a Yalda Night greeting card.

In the style of a Shahnameh miniature, a hero rides in on Rakhsh, unrolls a scroll and the panel above reads «شب یلدا مبارک».
Plain HTML, CSS and JavaScript, no build step. Pushing to `main` deploys it to GitHub Pages.

Live: https://kiana694.github.io/Yalda/

## Structure

```
index.html            the page and the SVG scene
css/style.css         background, scene colors and animations
js/card.js            the story: ride, stop, unroll the scroll, snow, leaves
js/sound.js           hoofbeats, chime, voice and optional music
assets/images/        moon, stars and fruits backgrounds
assets/audio/         voice.mp3 (ElevenLabs), optional music.mp3
```

## Run locally

Open `index.html` in a browser, or serve the folder:

```
python3 -m http.server 8000
```

Voice: ElevenLabs.
