# Loop Rush Playables Checklist

## Done

- Static entry point: `index.html`
- Core assets: `styles.css`, `game.js`, `manifest.webmanifest`
- No install-time or runtime package dependency
- Touch, pointer, and keyboard input support
- Local best score persistence
- Share text fallback through Web Share API or clipboard
- Generated share-card canvas for viral result posts
- Ghost replay stored per daily seed
- Daily missions and cosmetic unlocks stored locally
- Daily league, streak, badges, season collection, and adaptive difficulty stored locally
- Death cam and mini power-up systems run without external assets
- Audio unlocks from user gesture through WebAudio
- Responsive canvas sizing for portrait and landscape

## Before Submission

- Add the official YouTube Playables SDK bridge when platform access is granted.
- Map SDK pause/resume events to the game loop if required.
- Replace local score storage with platform leaderboard APIs if available.
- Run the final asset-size and loading-time checks against the latest Playables requirements.
- Test on low-end Android hardware for sustained frame rate.
