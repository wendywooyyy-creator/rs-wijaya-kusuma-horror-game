# WARD 204: Dim Your Torch or They Learn Your Light · 14 Rooms, 3 Keys, 2 Adaptive Ghosts

[![make.fun](https://make.fun/badge/best-horror-game-20261220-1600.svg)](https://make.fun/bounty/best-horror-game-20261220-1600)
[![rank](https://make.fun/badge/best-horror-game-20261220-1600/wendywooyyy-creator/rs-wijaya-kusuma-horror-game/rank.svg)](https://make.fun/bounty/best-horror-game-20261220-1600/leaderboard)
[![reward](https://make.fun/badge/best-horror-game-20261220-1600/wendywooyyy-creator/rs-wijaya-kusuma-horror-game/reward.svg)](https://make.fun/bounty/best-horror-game-20261220-1600)

A single-file first-person horror game for the make.fun bounty:
https://make.fun/bounty/best-horror-game-20261220-1600

## Story

This hospital closed in 1998, after the night Ward 204 never answered
the nurse call. You wake in the lobby with a dim torch. Three keys are
locked in three wings — Jasmine Ward in the northwest, the ER in the
northeast, and Ward 204 in the southeast — and something still hops
through the corridors while a woman's laughter hangs from the ceiling.
Take all three keys, then run to the red **EXIT** door at the north
end of the central corridor. Do not let them touch you.

## The game

- **World**: a two-wing hospital labyrinth with L/T/zig-zag corridors,
  dead ends, and shortcut loops. 14 named rooms — Lobby, Jasmine Ward,
  Pharmacy, Nurses Room, X-Ray Room, Inpatient Ward, Restroom, Storage,
  Morgue, ER, Operating Room, Isolation Room, Ward 204, and Records
  Room — each with a wall sign by its door.
- **Doors** in every room open and close (E), swing on hinges, and
  their collision follows the swing.
- **Procedural props**: patient beds, gurneys, wheelchairs, medicine
  and records cabinets, nurse desks, IV stands, operating tables,
  morgue tables, curtains, and rubble blocking some corridor sections.
- **Pocong**: an original photorealistic sprite that ambushes from the
  front, side, or behind, hops in fast pursuit with BFS pathfinding,
  and sometimes leaps sideways or behind the player. A closed door
  stops it — it bangs on the door for a few seconds (the door shakes,
  banging sounds) then vanishes to ambush again. Its touch costs
  35 health.
- **Kuntilanak**: an original photorealistic sprite that flies across
  corridors, stalks from above, dives to attack, and sometimes appears
  right in front of your face laughing (jumpscare, screen shake). Her
  attack costs 20 health and drains the torch battery.
- **Escalation**: both ghosts grow more aggressive with every key
  collected. A deterministic seeded event stream schedules quiet
  pauses, faint sounds, passing shadows, whispers, and jumpscares.
- **Player**: 100 health, a torch battery that drains and flickers
  when dying, sprint stamina, 5 medkits (+40 health), slow health
  recovery when ghosts are far, and 2 seconds of invulnerability
  after a hit.
- **Visuals**: raw single-file WebGL2, procedural canvas textures
  (dirty tiles, peeling paint, stains, cracked floors), dark fog, a
  per-fragment torch spotlight that follows the camera with flicker,
  flickering room lights, vignette, film grain, and a red vignette
  at low health.
- **Audio**: fully synthesized WebAudio — low drone, slow dissonance,
  sparse piano/gong, wind, wet-tile footsteps, water drips, door
  hinges and banging, lamp hum, heartbeat when a ghost is near, pocong
  growls and hops, kuntilanak formant laughter, whispers, and swoops.
  Ghost positions use HRTF PannerNodes. Music starts when ENTER is
  clicked; M mutes.
- **No network**: no CDN, external fonts, or libraries. All code,
  textures, and sound are made inside the file itself.

## Controls

| Key | Action |
| --- | --- |
| W A S D | Move |
| Mouse | Look around (pointer lock; drag as fallback) |
| Shift | Run (limited stamina) |
| E | Open/close doors, take keys, use medkits, open the EXIT door |
| F | Torch bright / dim / off |
| P / Esc | Pause |
| M | Mute |
| R | Restart |

The HUD shows health, battery, and stamina bars; key icons 0/3;
objective text; interaction prompts; a crosshair; and a compass
pointing to the objective. Vitals show heart BPM, noise, torch
exposure, and sanity.

## Structure

```
game/index.html   The whole game: WebGL2, textures, audio, ghost AI (one file)
main.ts           Deterministic packaging + dossier.json for make.fun
screenshots/      Four staged screenshots (?shot=pocong/kunti/key/exit)
vendor/           Official make.fun dossier builder
LICENSE           MIT license
```

Deterministic screenshot staging is available via `?shot=pocong`,
`?shot=kunti`, `?shot=key`, and `?shot=exit`: straight into play
mode with the HUD shown, torch at full brightness, and the camera
posed on that scene.

## License

MIT — see `LICENSE`. The pocong and kuntilanak sprites are original
works made for this entry.

## 21 Dec update — light is risk
- Three-level torch (F): bright draws ghosts faster, dim is faint,
  off hides the player but sanity falls.
- Adaptive ghosts learn player habits (runner, light lover, hider,
  door slammer) and the HUD shows what they have learned.
- Vitals HUD: heart BPM, noise meter, torch exposure, sanity,
  battery, stamina, health, keys.
