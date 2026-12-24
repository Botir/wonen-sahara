# Prompts and process

Someone on X asked how this was made, so here it is.

Built in Claude Code with Claude Opus 5.6. I didn't write the code. I played it and said what to change.

## The prompts

Shortened and cleaned up, but this is what I asked for.

1. **The idea.** "Let's make a game, but with a different idea. The graphics should be wow, but light and optimized. An endless loop." It came back with ideas and I picked Woven.
2. **The prototype.** "Woven is a great idea, start the prototype."
3. **The look.** "Make it realistic, more professional. Music and sounds like in films. Set it in Morocco."
4. **The big one.** "Optimize it. Better physics. Not only desert, add bazaars and buildings. New objects the further you fly. Nicer sun rays. Realistic butterflies. The cat should react to movement."
5. **The cut.** "The butterflies get in the way. Remove them."

## The loop

1. I ask for a change in plain words.
2. Claude writes the code, runs the game in a headless browser, takes screenshots and looks at them.
3. I play it and say what feels wrong.
4. Repeat.

## What went wrong

- After the physics rewrite the cat disappeared. One speed value was undefined on the first frame, and that broke every number after it.
- The cat leaned the wrong way in turns. One flipped sign.
- The butterflies looked good and made the game worse. They covered the screen, so they were removed completely.
- In the bazaar the "whoosh" sound fired for every stall and every person. Now only things you can crash into make it.

## What I would copy for another game

- Start with a small prototype, and only then ask for realism.
- Say what feels wrong, not how to fix it.
- Let it look at its own screenshots.
- Delete things, even the pretty ones.
