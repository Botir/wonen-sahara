# Woven Sahara

[![A ginger cat on a flying carpet over a Moroccan souk](thumb.jpg)](https://claude.ai/artifact/V3VWumvKWBSHimTuggVNuP)

A cat, a flying carpet, and a Morocco that weaves itself from silk ahead of you. When you crash, your flight becomes a rug.

**[Play it in the browser](https://claude.ai/artifact/V3VWumvKWBSHimTuggVNuP)**

Built with Claude Opus 5.6 in Claude Code. The prompts, the process and what broke on the way are in [PROMPTS.md](PROMPTS.md).

## Controls

Move the mouse, drag a finger, or use the arrow keys. Collect the golden yarn, mind the towers.

## Run it locally

There is nothing to install or build.

```sh
git clone https://github.com/Botir/wonen-sahara.git
cd wonen-sahara
python3 -m http.server 8000
```

Then open http://localhost:8000. You need a browser with WebGL2.

## How it is made

Plain JavaScript and raw WebGL2: no engine, no libraries, about 110 KB of code. The models, textures and music are all generated in code. The only outside request is for two Google Fonts.

| File | What it does |
|---|---|
| `game.js` | game loop, flight, camera, world, rendering |
| `shaders.js` | GLSL shaders |
| `shapes.js` | geometry for the buildings, plants, animals and props |
| `rug.js` | cloth simulation and the rug pattern |
| `sound.js` | the score and sound effects, played live with Web Audio |

If you change the terrain, note that `cen`, `land`, `dune` and `crag` exist in both GLSL and JavaScript. They have to stay identical, or objects will not sit on the ground.
