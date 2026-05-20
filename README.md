# Loop Rush

Loop Rush is a lightweight HTML5 canvas daily challenge game designed for playable surfaces.

## Run

Open `index.html` in a browser. No build step or dependencies are required.

## Controls

- Tap or press Space to jump.
- Hold to float.
- Double tap or press left/right to reverse direction.
- Press M or use the SFX button to toggle sound.

## Current Features

- Deterministic daily seed.
- Local best score storage.
- 12 loop rule modifiers.
- Ghost replay for the saved best run.
- Near-miss, combo, perfect-loop, gold-gem, and rule bonuses.
- Boss loops every fifth loop.
- Daily missions generated from the daily seed.
- Cosmetic core/trail unlocks based on best score.
- Theme shifts across arcade, city, crystal, signal, and orbit looks.
- Daily league, local rank estimate, and streak tracking.
- Challenge code shown in share text and share card.
- Skill badges such as Gold Hunter, Boss Breaker, and Near Miss Master.
- Mini power-ups: Shield, Magnet, Slow Ring, and Split x2.
- Death cam path replay after a crash.
- Adaptive difficulty based on recent runs.
- Layered WebAudio music that grows with loops.
- WebAudio sound effects and mobile vibration.
- Shareable game-over result text.
- Generated daily share card canvas.
- Responsive canvas layout for desktop and mobile.
- PWA manifest and static asset config for packaging checks.

## Playables Readiness

- Single-page static bundle.
- No external runtime dependencies.
- No network requests required during play.
- Touch-first controls with keyboard fallback.
- YouTube Playables SDK hooks are intentionally isolated as a later integration step, because publisher access and final SDK requirements depend on the active Playables onboarding flow.
