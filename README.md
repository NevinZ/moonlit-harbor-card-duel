# Moonlit Harbor — Tide & Trump

[![make.fun · best-card-game-20261218-0000](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![rank](https://make.fun/badge/best-card-game-20261218-0000/NevinZ/moonlit-harbor-card-duel/rank.svg)](https://make.fun/bounty/best-card-game-20261218-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![reward](https://make.fun/badge/best-card-game-20261218-0000/NevinZ/moonlit-harbor-card-duel/reward.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)

A 1v1 lane card duel against the Harbor Keeper, played on a moonlit harbor
under a rotating tide. Built for the [make.fun](https://make.fun) best card
game bounty. Pure HTML/CSS/JS — no build step, no external assets, no network.

![Battle](screenshots/2-battle.jpg)

## The game

- **Four suits, ranks 1–9** — Tide, Moon, Ember and Gale units with lantern-oil
  costs, attack/health, and common/rare/epic/legend rarity frames, plus six
  spells: heal, shield, draw, tidal surge, signal flare and tailwind.
- **Three lanes** — Pier (units mend), Reef (winner draws) and Lighthouse
  (harbor strikes +1). Units clash lane-by-lane; an unopposed unit sails
  through and damages the rival harbor. Both harbors start at 30 life.
- **The rotating tide** — every round the tide crowns one suit as trump
  (+1 attack), then rotates. Planning a round ahead is the whole game.
- **Lantern oil** — energy grows each round and refills; hands of five,
  deck/discard counts, reshuffles, and a seven-card hand limit.
- **A thinking opponent** — the Harbor Keeper scores every legal play
  (winning trades, blocking open lanes, spell timing, lethal pressure) and
  telegraphs its intent each round.
- **Presentation** — animated moon, sweeping lighthouse beam, twinkling
  stars, drifting waves, damage floaters, card hover/land/shake animations,
  and WebAudio sound effects with a mute toggle. All art is inline SVG/CSS.

## How to play

1. Click a card in your hand, then click a lane to moor it there.
   Spells: click once to select, click again to cast.
2. Press **End Turn** — your units clash lane-by-lane, then the Keeper plays.
3. Reduce the Keeper's harbor to 0 life before yours goes dark.

Keyboard: `1`–`7` select a card, `Q`/`W`/`E` choose a lane, `Enter` ends the
turn (or casts a selected spell), `R` restarts, `M` mutes.

URL options: `?seed=12345` for a deterministic shuffle, `?demo=1` to watch
both sides auto-play, and `?screen=title|battle|battle2|win|loss` deep links.

## Run it

- Just open `game/index.html` in any modern browser, or
- `node main.ts` (Node 22+) to assemble the make.fun output bundle —
  it copies `game/` and `screenshots/` into `MAKEFUN_OUTPUT_DIR`
  (default `/output`) and writes `dossier.json`.

## License

MIT — see [LICENSE](LICENSE).
