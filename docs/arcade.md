# Arcade NBA Jam: codes in the program ROM

Tournament Edition: see [arcade_te.md](arcade_te.md); for its home versions, [te_consoles.md](te_consoles.md).

What the arcade program (`nbajam`, MAME set) holds for secret characters and matchup codes. The program is
`uj12` (low byte) and `ug12` (high byte) interleaved, mapped at `FF800000` (TMS34010 bit addresses).
Disassembled with MAME 0.282's debugger. The tank game reward and the copyright message were checked in MAME
0.282 with a Lua script driving the inputs and reading RAM.

Contents: [Secret characters: nothing new](#secret-characters-nothing-new) · [The tank game's reward (rev 3)](#the-tank-games-reward-rev-3) · [Match-up codes (rev 3.01)](#match-up-codes-rev-301) · [Other input checks](#other-input-checks) · [Hidden copyright message](#hidden-copyright-message) · [Hidden stats menu (rev 3.01)](#hidden-stats-menu-rev-301) · [Unused rating labels](#unused-rating-labels) · [Unused graphics](#unused-graphics) · [Title screen and attract mode](#title-screen-and-attract-mode) · [Operator-menu leftovers](#operator-menu-leftovers) · [Sound board](#sound-board) · [Code and image coverage](#code-and-image-coverage)

## Secret characters: nothing new

The initials and birthday table at `FF963740` (rev 3.01) has 13 entries, 5 words each: three letters
(A = 0, `_` = 26), month and day. Revisions 1.00, 2.00 and 3.01 have the same 13, and both prototypes
(1.01 and 2.00) have no table. All 13 are already published:

| Initials | Birthday | Initials | Birthday |
|----------|----------|----------|----------|
| `TWG` | Dec 7 | `GNP` | Oct 8 |
| `RJR` | Jan 17 | `JRN` | Jun 18 |
| `JMC` | Aug 5 | `SNO` | Jan 3 |
| `SAL` | Feb 1 | `HOW` | Jul 15 |
| `SL_` | Jun 24 | `WIL` | Jan 1 |
| `MJT` | Mar 22 | `TON` | Jul 3 |
| `JWH` | Sep 20 | | |

A second table at `FF97F300` (23 entries of 9 words: initials, month, day, games, wins, streak, teams-beaten
mask) is the set of **preset records** the game writes into its CMOS when it's set up. Entering one of them at
the initials and birthday screens opens that record instead of a new one. Ten belong to the secret characters
above (same initials and birthday); the other 13 are plain records:

| Initials | Birthday | Record | Streak | Teams beaten |
|----------|----------|--------|--------|--------------|
| `MDP` | Jan 13 | 8–12 | 1 | 2 |
| `DOZ` | Dec 31 | 9–7 | 1 | 2 |
| `JCV` | Jun 27 | 4–5 | 2 | 1 |
| `JMS` | Feb 22 | 6–10 | 1 | 3 |
| `JFL` | Apr 16 | 7–8 | 1 | 2 |
| `GET` | Oct 19 | 9–11 | 2 | 6 |
| `TJC` | Oct 12 | 9–6 | 4 | 1 |
| `CMM` | Jul 2 | 5–6 | 1 | 3 |
| `WMN` | Nov 11 | 8–7 | 4 | 6 |
| `DIE` | Feb 23 | 2–10 | 1 | 2 |
| `EJB` | Feb 23 | 8–11 | 2 | 6 |
| `CRL` | Jan 1 | 5–0 | 5 | 5 |
| `SAN` | Jan 1 | 5–0 | 2 | 5 |

All 13 checked in MAME on rev 3.01 from a freshly set-up CMOS: each opens its record (every one shows a last match of
Chicago over Detroit, 137–86). Rev 1.00 and Tournament Edition rev 4.0 3/23 have the same 23, and every other revision of both
games has a 23-entry table in the same format (on TE rev 4.0 3/23, MDP and the seven that aren't TE secret characters, JCV, GET, TJC, DIE, EJB, CRL
and SAN, were checked: each opens its record). On a real cabinet a record is only there until the operator clears the CMOS or the
player overwrites it.

<p align="center">
  <img src="images/arcade_preset_record.png" alt="The stats screen after entering MDP, January 13: rank 14, 8 wins and 12 losses" width="400">
</p>

## The tank game's reward (rev 3)

The secret tank game starts from the matchup screen (`FF83D190`) when P1 Down and all three buttons on both
sides are held (`IN0` mask `0x7072`), once per game (`@10E5260`). Your tank has 7 hits of health
(`@10F0E60`), and P1 Shoot fires.

- **If you lose**, it prints "YOU ARE DEAD!" (`FF8E8F30`) and the game goes on to the tip-off.
- **If you survive** until the tank game ends (about a minute), it prints **"ALL PLAYERS POWERUP!"**
  (`FF8E20B0`), sets all four players' power-up level to 8 (`@10F1250`–`@10F1280`) and sets `@10F1290`.

Checked in MAME: holding the code started the tank game. With no input the tank died and "YOU ARE DEAD!" came
up. With its health held at 7 every frame, the tank game ended after about a minute with "ALL PLAYERS
POWERUP!", and RAM showed `@10F1290` = 1 and all four power-up levels at 8.

It also stores `EAEA` in the big-head flags (`@10E59C0`). At tip-off (`FF858EE0`) that value turns on
powerup intercept and big heads for all four players. A power-up level of 8 is powerup defense (see
[Match-up codes](#match-up-codes-rev-301)), and `@10F1290` is the shot percentage display. Checked in MAME: at
tip-off the screen shows BIG HEAD ON, POWERUP INT and POWERUP DEF for every player, and "SHOT % DISPLAY
ACTIVATED - (LEARNING MODE 2)". (The earlier test didn't clear the tip-off help box, so no messages came up.)

Rev 1.00 printed "YOU SURVIVED!" / "YOUR DEAD!" instead and has none of this, so the reward came in a later
revision. I couldn't find it documented.

<p align="center">
  <img src="images/arcade_tank_reward_tipoff.png" alt="Tip-off after the tank reward: shot % display, and big head, powerup intercept and powerup defense for all four players" width="400">
</p>

## Match-up codes (rev 3.01)

While the Tonight's Match-Up screen is up (`@10F83C0` = 1), a process (`FF907000`) counts each player's new
presses of any button into their power-up level (`@10F1250` + 16 × player). Other processes check the counts
and the stick, and when the tip-off help boxes are gone (`@10E4920` = 0), print the results. All checked in
MAME on rev 3.01.

| Code | Input | Check | Message |
|------|-------|-------|---------|
| Powerup defense | exactly 8 presses | `FF908FD0`; used in play at `FF884520` | POWERUP DEF |
| Powerup intercept | 5+ presses, then hold Down + all three buttons at tip-off | `FF8592F0`: input `0x72`, level ≥ 5 | POWERUP INT |
| Big heads | hold Up + Turbo + Pass at tip-off | `FF859440`: input `0x61` | BIG HEAD ON |
| Shot % display | 15+ presses, with the stick turned through all four directions (any order) | `FF906A80` | SHOT % DISPLAY ACTIVATED - (LEARNING MODE 2) |
| All computer assistance off | exactly 10 presses, with a human on each team | `FF908380`, used at `FF887880` | ALL COMPUTER ASSISTANCE TURNED OFF! |

- **Intercept needs presses.** The 1993 FAQ (v1.17) gives intercept as the hold alone. That leaves the count
  at 0, and nothing happens. The press that starts the hold counts, so 3 presses and the hold (4 in all) fail
  and 4 presses and the hold work. The FAQ's "7 taps then hold" combo
  gives intercept and defense (8 presses in all, as the press that starts the hold counts).
- **No offense power-up.** The FAQ's "Powerup Offense" (21 presses) has no check in the program: the counts it
  tests are 8, 10 and 15 or more.
- **Assistance off with one human.** The flag is set by any player's 10 presses, but the message and the effect
  both need humans on both teams.
- Big heads and intercept toggle (`XOR`), so on a machine with big heads set on, the code turns them off.
  `@10E59C0`/`@10E59D0` hold the big-head and intercept bits, one per player.

**Defense in play.** The only place the game reads power-up level 8 is `FF884560`, deep in the ball-contact routine
`FF883940`: there a level-8 player gets a 70% roll (`FF82DEF0` with 700/1000) that skips `FF8747D0`. With MAME
breakpoints over about 11 minutes of scripted play, the routine ran thousands of times, but the branch that reaches the
check (`FF884490`) never did, so its effect wasn't seen.

**Older revisions.** Rev 2.00 (2/10/93) has the same checks without assistance off (no string, no code), and its
shot % message lacks "- (LEARNING MODE 2)". Rev 1.00 (2/1/93) counts presses (`@10F1130`) and checks only two:
exactly 8 presses (defense, `FF8FBBB0`, also read in play at `FF87A6A0`) and Up + Turbo + Pass at tip-off (big
heads, `FF850900`). It prints no messages. Checked in MAME (`nbajamr2`, `nbajamr1`): on rev 2.00 defense, intercept,
big heads and shot % all set their flags and show their messages; on rev 1.00 defense and big heads set theirs, and
the intercept hold does nothing. This agrees with the FAQ, which says assistance off needs version 3.0.

**Prototypes.** Prototypes 1.01 (1/23/93) and 2.00 (1/24/93) have only the big-heads check (and the first step of the
hidden menu code): no press counter, no tank game, no copyright screen. Big heads checked in MAME on 1.01 (`nbajamp1`).
They also have an operator head-size setting ("SMALLEST SIZE: 1" to "LARGEST SIZE: 5") that the releases replace with
the big-head adjustment.

## Other input checks

Every read of the input ports (`@1600000h`-`@1600030h`) and of the per-player switch words (`@10E5350h` + 16 ×
player) in rev 3.01 was listed, with the test that follows. Apart from the codes on this page they are coin and
start handling, the operator test screens (holding both Starts leaves the switch test) and ordinary play. TE rev 4.0
3/23 (`@10E62E0h`) gives the same result. So there are no other button codes in either game.

**DIP switches.** The switch word (`@1600030h`) is read in two places: the bill-validator check at power-on (raw bit
6) and `FF9BD000h`, which inverts it and reverses the bits of each byte. Each caller of that routine tests one
setting, and they cover only the settings the operator menu names: test switch, power-up test, show/skip video,
validator, 2 or 4 players, coin counters, country, coinage and coinage source. The menu itself (`FF9BB6B0h`) labels
the other three switches (raw `0x04`, `0x08`, `0x10`) "UNUSED", and nothing else reads them. TE rev 4.0 3/23 has
the same callers without the video check, so four switches are unused there. These match MAME's names.

A read tap in MAME on rev 3.01 finds two more reads, neither one a setting. The input interrupt (`FF826BB0h`) copies
`@1600000h`-`@160003Fh` into its current/previous/newly-pressed tables at `@10755B0h`, `@1075570h` and `@10755F0h`,
so the switch word rides along in the upper half of each, but nothing reads that half. `FF837370h` reads a bit field
starting at `@1600029h` that only overlaps the switch word. The operator's switch screen also reads the whole word
(`FF9BAFC0h` stores it, `FF9BB450h` redraws when it changes). Tested: each of the three switches on from power-on,
gives screens identical pixel for pixel to the default run from the same NVRAM, and flicking each on for 30 frames
during attract mode (`0x04` also for 3, 8 and 900 frames) does nothing either. Runs have to start from the same
NVRAM: on fresh NVRAM the board stops on "CMOS INVALID -- FACTORY SETTINGS RESTORED", and comparing against such a
run first looked like the switches gave a free credit.

## Hidden copyright message

If you also hold **P1 Right, P2 Right, P2 Shoot and P2 Turbo** (MAME's names; `IN0` mask `0x5808`) as the
tank game starts (`FF8E1F10`), the tank game is replaced by a screen that plays sound `$109` and shows four lines
(`FF8F51B0`). They're stored encrypted: each byte has a key subtracted, starting at 2 and growing by `$25`.

```
NBA-JAM
COPYRIGHT-1993
MIDWAY-MANUFACTURING-COMPANY
ALL-RIGHTS-RESERVED
```

Checked in MAME: the message stays up over the tank scenery for a few seconds, then the game goes on to the
tip-off with no reward. It's likely a hidden ownership mark against bootleg copies.

<p align="center">
  <img src="images/arcade_all_players_powerup.png" alt="ALL PLAYERS POWERUP! at the end of the tank game" width="400">
  <img src="images/arcade_copyright.png" alt="The hidden copyright message over the tank game" width="400">
</p>

## Hidden stats menu (rev 3.01)

Rev 3.01 has the same hidden operator menu as [Tournament Edition](arcade_te.md#secret-midway-menu), with
the same two codes:

1. In attract mode, after any button press, hold Up and all three buttons on both P1 and P2 (`IN0` `0x7171`),
   then switch to holding only both Downs (`0x0202`) until a 53-frame timer runs out (`FF9995B0`). The
   credits start (process `FF9D40A0`).
2. During the credits, press P1 Turbo ×2, P2 Shoot ×3, P2 Pass ×2, P1 Shoot, P1 Pass, P2 Turbo ×2
   (sequence at `FF9217E0`).

After the credits, it shows "NBA JAM REV 3.01 4/07/93" and the `JAM INFO` page (jams from the left, right
and center). Button presses step through an audit page, the score and team stats, and the records table,
then return to attract mode. Revisions 1.00 and 2.00 don't have it.

Checked in MAME: both codes entered as above brought up the menu and all its pages.

<p align="center">
  <img src="images/arcade_jam_info.png" alt="All five pages of the hidden menu in rev 3.01: JAM INFO, audits, score stats, team counts and the records table" width="806">
</p>

## Unused rating labels

Every revision (p1, p2, r1, r2 and 3.01) has text for a player rating that the game never shows. In rev 3.01 it
follows the strings for the "New Player Stats" screen between games: "RATING:" at `FF935A60`, the homophobic slur
"FAG BOY" at `FF935AA0`, then a four-pointer table at `FF935AE0` to ALL STAR, ROOKIE, SUPERSTAR and BENCH WARMER. The
slur isn't in the table; it's a string of its own. No code in any revision points to the strings or the table (the
disassembly's one apparent reference, `FF935930`, is string bytes read as an instruction). Tournament Edition's
prototype still has the same block ([arcade_te.md](arcade_te.md#match-up-codes)); rev 1.00 and later don't, and
neither does NBA Hangtime. Read from the code only: with nothing pointing to it, there's no way to make the game
print it.

## Unused graphics

`tools/arcade_gfx.py` decodes the arcade images. The program ROM (uj12/ug12, bit address `FF800000`) holds 18-byte
image headers: width, height, x and y anchor (words), a bit offset into the graphics chips (from `02000000`; the 16
chips form four 2 MB banks of ug/uj/ug/uj bytes), a control word (bits 12-14 bits per pixel, 0 meaning 8; bit 7 a skip
byte at the start of each row) and a palette pointer (a word count, then 15-bit colours). The format was worked out by
logging the blitter's registers in MAME (`01A80010` command, `01A80020`/`30` offset, `01A80060`/`70` size) and finding
the same values in the program ROM. The scan finds 3,557 headers in rev 3.01.

The images are drawn through header pointers, through lists of them, or (for backgrounds) through records that hold
the graphics offset directly. The largest images with none of these (nothing points to the header, and the graphics
offset appears only in the header itself) are six headers together at `FFA4CB30`-`FFA4CE00`: four pictures, the hoop
being three pieces. None was drawn in 36,000 frames (10 minutes) of attract mode in MAME, with every blitter offset
logged. The rest are below.

- **NBA Jam Session logo** (`FFA4CB30`, 307 × 196), already published.
- **Front-on hoop** (`FFA4CBC0` shot clock, `FFA4CC50` backboard, `FFA4CCE0` MIDWAY stand), already published.
  Put together by their anchors they make one 88 × 177 hoop.
- **NBA Jam trophy** (`FFA4CD70`, 136 × 201). Tournament Edition rev 4.0 has the same picture with its header pointed
  to (`FFAB85B0`): it is the trophy in TE's grand champion ending ([arcade_te.md](arcade_te.md#grand-champion-ending)).
- **Chicago Bulls logo** (`FFA4CE00`, 185 × 183). Its palette is also in a list of palettes at `FF9FB850`; the image
  itself is never pointed to.

<p align="center">
  <img src="images/arcade_unused_graphics.png" alt="The NBA Jam Session logo, the front-on hoop, the trophy and the Chicago Bulls logo" width="740">
</p>

**The rest of 3.01's unreferenced headers.** 383 of its 3,557 headers have no pointer. 267 of those have no pointer in
any revision either (the prototypes, 1.00 and 2.00, matched by graphics offset and size), and 214 are of a usable size
(not the 3 × 2 markers, at least 40 pixels). Eight of those have their graphics offset in another record (two
scorer's-table pictures, two pairs of small CREDIT and FREE PLAY captions, two glass strips). That leaves 206 reached by
nothing in the program. Code could still reach one by adding to another header's address, but it would have to read
the header: in the coverage runs below (random play, save-state, test-menu and attract runs, 25 in all, with a MAME
read tap on the program ROM) none of the 206 headers was read and none of their graphics was drawn. What they are:

- **99 player frames** in the default kit (`FFAE9C80`-`FFB25440`), in gaps in the animation scripts: the script at
  `FF8B9D70` steps from `FFAE9B60` straight to `FFAE9FE0`, skipping the three frames between them.
- **57 vertical name labels** (`FFAA8AB0`-`FFAAAA30`, LOHAUS, IUZZOLINO, McHALE, LAIMBEER and so on), one for each of
  the 57 side-on player heads that the attract mode's head screen (`FF912810h`, list `FF95A3C0`) draws, in the same
  order.
- The six pictures above.
- **Labels and captions:** "WINNERS STAY ON AT HALF PRICE!", "CHALLENGE ACCEPTED!" (the Hangtime games use both
  ideas), a release copy of the prototypes' "CREDIT LOW", "MAX", "Mc LEARN", a "?", and PRESS START, INSERT COIN,
  FREE PLAY and LOS ANGELES in forms the game doesn't draw.
- **Other pictures:** a man in a white shirt and dark trousers, crouching (`FFA2C840`, 37 × 83); eleven frames of one
  player's head turning (`FFA4D9D0`-`FFA4DF70`); nine 23 × 78 backboard pieces; a 65 × 36 scoreboard with two 888 displays; and
  font characters (a return arrow, a pound sign, closing quotes).

<p align="center">
  <img src="images/jam_unused_more.png" alt="Unused NBA Jam images: a crouching man in a white shirt, WINNERS STAY ON AT HALF PRICE!, CHALLENGE ACCEPTED!, CREDIT LOW, seven of the eleven head frames, three skipped player frames, four of the 57 vertical name labels, Mc LEARN and MAX" width="740">
</p>

The scorer's-table ads (Recycle, Midway, MK II, NBA Jam Session, Tortorice's Pizzeria, Cheer-Accident, Jon Hey Band
and others) all come up. `FF845460` picks a random 0-7 for the left boards and indexes two lists of eight header
pointers (`FF8458F0`, `FF8459F0`), then a random 0-6 for the right boards and two lists of seven (`FF845AF0`,
`FF845BD0`). The random routine (`FF82DE00`) multiplies a 32-bit random number by n + 1 and keeps the high word, so it
returns 0 to n and every entry can be picked. MAME's debugger (`-debug -debugger none`, then `dasm` from Lua) gave the
listing.

**The prototypes' images.** The two prototypes in MAME (nbajamp1 and nbajamp2) have a 512 KB program, mapped at
`FFC00000`, and their own graphics chips, not the releases' (nbajamp2's set has only the program chips; its
headers fit nbajamp1's graphics). Decoded and compared pixel for pixel
(palette included), they point to 45 images that no release (1.00, 2.00, 3.01) points to. All but two have a release
counterpart of the same size or shape: 27 team-select portraits in earlier edits of the same players' photos (paler,
cropped differently), the numerals 25-31 and the letters K and L in an older shading, the floor reflections of two
scorer's-table ads (101 × 15) and five 3 × 1 pieces. The other two are a 36 × 19 "CREDIT LOW" label and an 89 × 182
NBA logo (`FFDC3C10`, `FFDE4220` in the prototypes):

- The NBA logo is the one that sweeps across the attract-mode demo game (`FFCFE6D0h`, `FFD07950h`); the releases
  sweep a different-sized logo. Seen in MAME on nbajamp1, along with one of the floor reflections.
- "CREDIT LOW" is drawn by a process (`FFCE7AF0h`) that follows a player for 900 frames, the same shape as NBA
  Hangtime's CPU label ([hangtime.md](hangtime.md#maximum-hangtime)). It's started every 110 frames during play
  (`FFCEA050h`) for a player whose record holds 9 at offset `60h` (`10E01B0h` for player 1, `130h` apart),
  unless it's the fourth quarter or later with a minute or less left (`@10F3120h` 3 or more, clock `@10F30F0h` at
  most `60000h`), in which case the value becomes `Ah` instead. The code only ever stores 0, `DACh` (when a player
  buys in), `Ch` (when a game goes to overtime) and `Ah` there, and adds one only to values below 6, so 9 never
  comes up and the label can't appear in play. Writing 9 there in MAME draws it over player 1:

  <img src="images/jam_proto_credit_low.png" alt="CREDIT LOW over player 1's head at tip-off in the nbajamp1 prototype, forced in MAME" width="400">

**Between the releases** (pixel-for-pixel comparison of the images each points to): 2.00 drops 42 of 1.00's images
and adds 48. Most are redrawn player heads and the numerals 21-31 in a new colour; 2.00 also adds the BIRTH
MONTH, BIRTH DATE, INITIALS and STATS title bars and a small NBA JAM logo. 3.01 drops 15 and adds 21: more redrawn
player heads and new player 1 and 2 arrows.

## On fire

All three arcade games keep one streak for the whole court: the last scorer and a count. The same player scoring
again adds one; anyone else resets it to 1, except that while a player is on fire a teammate's basket leaves the
count alone (it only becomes the new last scorer). At 3 the player catches fire on the next frame. A basket by the
other team puts it out, and so does a new game, but not a new quarter. Dunks and three-pointers count the same as any
basket, and points from a goaltending call don't run the streak code (read from the code).

- **NBA Jam rev 3.01.** Streak update `FF881DA0`-`FF882010`, ignition `FF87A010`-`FF87A720`; fire player
  `@10E9A30`, last scorer `@10E9AA0`, count `@10E9AB0`. The count keeps climbing while on fire, and the 10th basket
  in a row (the 7th on fire) puts it out. Prototype 1.01 has no cap, which is what the attract-mode tip in every
  revision says ("He remains hot until the other team scores"); the cap first appears in prototype 2.00 (read from
  the code).
- **Tournament Edition (all revisions).** Ignition sets the count to 4 (`FF89B540`) and the cap is 8, so fire lasts
  4 baskets; the attract tip becomes "for several shots, or until the other team scores". The code is also written
  so that a player's second fire needs 4 baskets (a per-player mask at `@10EAD70`, tested at `FF8A3710` and
  `FF89ADE0`), but the ignition code ORs the player's bit into a register and never stores it (`FF89B500`-`B530`).
  The only write to the mask is the clear at game start (`FF856A00`), so every fire takes 3. Prototype 2.00 has the
  mask at `@10EAD60` and the Nani Edition at `@10F22B0`, with the same missing store.
- **NBA Hangtime L1.3.** Fire is a bitmask (`@1136D60`), count 4 at ignition, cap 8, and a teammate's basket never
  adds to the count (`FF90FF50`). Team fire counts only alley-oops and double dunks (team count `@1136E10`, the plays
  in audits `63h` and `64h`, `FF90FA10`-`FF90FB80`): three by one team before the other team scores set both
  players' bits and show TEAM FIRE! with a counter from 25. The counter steps down every 3 × 22, 20, 17, 15 or 12
  frames (table `FF9D4BB0`, by GAME TIMER SPEED), only while the team on fire has the ball (`@1136F00`,
  process `FF9E2330`-`FF9E2820`), and team fire ends when the other team scores or, from the code, when the counter
  runs out (`FF9E27D0`). This differs from the Super Nintendo version (see [hangtime.md](hangtime.md)), where any
  three baskets in a row bring "The team is on fire". Every Hangtime and Maximum Hangtime set has the cap of 8.

Read from the code, not checked: fire stops the turbo meter draining (`FF85E1F0`, `FF860DD0`, `FF88F400`), exempts
the player from goaltending calls (`FF884340`), uses the dunk-range table of the best dunkers (`FF894420`), and swaps
the ball for the flaming one (`FF87A850`, seen in MAME).

Checked in MAME (random play, sometimes nudging a count of 1 to 2 so that a natural third basket lit it): ignition at
3 and the other team's basket ending it in all three games; the teammate rule; the caps (with 9, 7 and 7 forced, the
fire player's next basket put it out); 30 Tournament Edition ignitions with nothing but 0 ever written to `@10EAD70`,
and a second fire for the same player after 3; Hangtime team fire with every basket forced to count as an alley-oop,
the counter stepping every 51 frames (GAME TIMER SPEED 3) only while the team on fire had the ball. The counter
running out was not seen.

## Computer assistance (catch-up)

All three arcade games help the team that is behind, mostly through the shot roll. After every basket `FF8876D0`
(rev 3.01) writes each player's deficit, the points the player's team is behind (negative when ahead), to the player
object (`+440h`; list at `@10E5910`, scores `@10F10C0`/`@10F10D0`). A human's value is cleared only when both teams
have a human and either the match-up code (`@10F12A0`, "ALL COMPUTER ASSISTANCE TURNED OFF!") or the COMPUTER
ASSISTANCE adjustment (`1Bh`) is set (`FF887880`). Computer players always keep it, and a lone human against the
computer always gets help. The adjustment, new in 3.01, is factory ENABLED, with the help text "COMPUTER KEEPS GAME
CLOSE. THIS RESULTS IN MORE EXCITEMENT AND FROM OUR TESTS, HIGHER EARNINGS!" (`FFB7F6E0`). Checked in MAME: one human
against the computer, all four carry the deficit; two humans with the code, `0, d, 0, -d`; two humans without it,
all four.

**Shots.** The jump-shot chance (out of 1,000, against a 0-999 roll) gets 20 added per point of deficit, with a floor
of 50 and no cap (`FF867510`): trailing by 10 adds 20 percentage points, leading by 10 takes 20 away. For a team that
is tied or ahead, an 8% roll then sets the chance to 50 (`FF8675C0`). With 4.0 or less on the game clock
(`FF867670`-`FF867B90`):

| Quarter | Score (shooter's team) | Chance |
|---------|------------------------|--------|
| 4th / OT | tied | set to 5% |
| 4th / OT | behind 1-3, shot would tie | at least 80% |
| 4th / OT | behind 1-3, otherwise | at least 38% (human), 10% (computer) |
| 4th / OT | behind 4+ | at least 30% |
| 4th / OT | ahead 5+ | at least 30%; 12% from 2.0 on the clock |
| 1st-3rd | behind | at least 10-12% |

The human test reads player 1's bit by mistake (`CLR A14` at `FF867A90`), so a computer shooter also gets 38% when
player 1 is human. With assistance off, a human's deficit reads 0, so in the last 4 seconds of the 4th every human
shot is set to 5% whatever the score. Dunks (`FF868670`, 89%) and some layups (60%, `FF8688C0`) ignore the deficit,
except that a team that is tied or ahead has a 10% roll that drops a dunk to 25%. Checked in MAME with the deficit,
quarter and clock written to RAM: 189 of 189 shots matched, and the shot % display shows the result (35% from long
range trailing by 15, 05% leading by 15).

Read from the code, not checked: a trailing defender gets up to 30 extra points on a 0-99 ball-contact roll (table
`FF886A80`: 0 4 7 10 12 15 19 20 20 20 20 20 22 25 27 30), and a defender whose team trails by 5 or more is called for
goaltending only on a faster ball (`FF8843B0`, `38000h` against `28000h`).

**Computer players.** Their AI tables are indexed by deficit plus a skill value (`+460h`), clamped to ±15: shove
chance 1-50% (`FF84C790`), wait between decisions 90 to 1 frames (`FF84F750`). At the end of each quarter
(`FF84FE00`) the skill moves by -5 (ahead 8+) to +7 (behind 15+) (table `FF850400`), down to a floor set by quarter
and DRONE DIFFICULTY (`0Dh`). Checked in MAME: the skill changed only at 0:00. Difficulty 4-5 also switches to a
second AI copy (`FF852xxx`-`FF857xxx`) that updates the skill every game minute (read from the code).

**Tournament Edition (4.0 3/23).** The same code and constants (`FF8AA4xx`, shots `FF885BC0`), except that the roll
for a team that is tied or ahead is 5.5% and sets the chance to 15%, and dunks are 87% (45% on the roll). Goaltending
thresholds `30000h`/`20000h`. The help text becomes "WHEN ENABLED, COMPUTER KEEPS GAME CLOSE. HOWEVER, EXPERIENCED
ARCADE PLAYERS PREFER GAMES OF PURE SKILL. LOCATIONS MAY VARY.", the factory setting is DISABLED (read from the
ROM), and Tournament Mode turns assistance off. The shot bonus was checked in MAME (20 a point, 83 of 83 shots).

**NBA Hangtime (L1.3).** `FF917410`, flag `@1136BE0`, adjustment `1Ch` (factory ENABLED). 14 a point (`FF8EDA90`;
checked, 77 of 77 shots); the roll for a team that is tied or ahead is 5.5% and sets the chance to 35%; dunks 85%
(65% on the roll); the steal bonus tops out at 19; the human-test mistake is fixed (`FF8EDF50`); the computer skill
updates every game minute, and an all-computer team is capped at its floor + 8.

## Shoving (rev 3.01)

A shove is Turbo + Pass / Steal without the ball. The input handler (`FF860D10`) needs bit 13 of the input word and
at least 10 in the turbo meter (`*A13(130h)` → `40h`), takes 8 off it, and starts move `29h`. Its animation calls
`FF88E430`:

- **Reach.** The nearest opponent within 50 units (`310h`/`330h`) and within a quarter turn of the shover's facing
  (`300h`/`320h` against `3D0h`, 128 units to the turn). With `@10E5340` set for the shover, a teammate in front
  can be shoved too.
- **Moves that resist.** A target in move `13h`, `14h`, `31h` or `32h`, or with bit 15 of `180h` set, is only shoved
  on a 20% roll (`FF82DEF0`, 200 out of 1,000). The rest are always shoved.
- **Height.** No shove if the target is more than `54h` higher than the shover (`B0h` of the object is smaller the
  higher a player is).
- **No ratings.** Nothing in the routine reads a player rating.
- **Effect.** The target is thrown along the shover's facing and up (`FFFD1C00`, or `FFFDFA00` one time in eight),
  with `400h` = 1. If he had the ball it comes loose and the shover gets a steal (stat 9, `FF97A6E0`). A second 7 of
  turbo is spent (or the rest, under 10).

Checked in MAME with random play against the computer: of 73 shoves that passed the 20% roll, 66 put the target in
the fall (move `2Ch`; a screenshot 40 frames on showed him on the floor) within 70 frames; the other 7 stumbled (`2Dh`, `2Eh`) or kept going.

The computer decides to shove in `FF84BCF0`: when an opponent is within 50 units and in front, it compares a random number (`FF850A60`
with `63h`, not read) against a table (`FF84C790`) indexed by deficit + skill (clamped to ±15). The table runs from 1 (ahead
by 15) to 50 (behind by 15): taking the random number as 0-98, a 1% to 50% chance each time.

## How big heads are drawn

None of the three arcade games has separate big-head art. Each player has one head photo, and the blitter scales
it. A log of every blitter command for one tip-off frame (MAME, a write tap on `01A80000`-`01A8011F`) shows the same
head image in each mode, with only the scale registers (`01A800A0`/`B0`) changed. A normal head is the photo at
about half size, which is why big heads show more detail.

- **NBA Jam rev 3.01.** Barkley's 25 × 30 head (`04728AAD`) is drawn at step `239h` (0.45×), and with big heads at
  `123h` × `147h`: about 1.96× the width and 1.74× the height, a little squashed. The scale table comes from the
  player's data at `FF85A370` (base + `1400h` normal, + `A00h` big). The big-head bits are per player
  (`@10E59C0`); the code flips the player's bit, and adjustment `19h` above 1 turns them on for all four at tip-off
  (`FF858FC0`).
- **Prototypes 1.01 and 2.00.** The head size setting (1-5, adjustment `19h`) is read once (`FF84FC70`): 4 and 5
  give everyone big heads, and 1-3 all give normal heads (read from the code).
- **Tournament Edition rev 4.0.** Three tables (`FF8773E0`): + `1A00h` normal, + `B80h` big, + `F80h` huge. At
  tip-off Barkley is at `20Ah` (0.49×); big (`143h` × `16Ah`) is 1.62 × 1.44 normal, and huge (`D5h` × `F0h`) is
  2.45 × 2.18, a little wider than the source image. Huge is the big bit plus a press count of exactly 6
  (`@10EB160` + 16 × player, test at `FF877470`). Checked in MAME, with the count forced for huge.
- **NBA Hangtime L1.3.** Three tables picked by pointer (`FF8DC180`-`FF8DC400`): normal `FF80AE60` (Rodman at
  step `1E2h`), big `FF80B7E0` (`14Dh`, 1.45×) and huge `FF80C160` (`FEh`, 1.90×, about the photo's own size), in
  proportion. Huge wins over big. Checked in MAME. The head setup also picks the big table from two bits of a created
  player's record (field `240h`, via `FF9F1EA0`), not tested.

The scale steps depend on where the player stands, so the ratios are for one moment at tip-off.

## Title screen and attract mode

The title screen is the same in all five revisions (the two prototypes, 1.00, 2.00 and 3.01; MAME, a frame every
second through the first 5,500).

<p align="center">
  <img src="images/jam_title.png" alt="NBA Jam title screen" width="400">
</p>

An 80,000-frame attract run of rev 3.01 in MAME showed the title, the record tables, the STARRING pages, the team
roster pages and demo games every loop, and the credits (DESIGN TEAM with photos, then SPECIAL THANKS and the rest)
once, about 63,000 frames (17½ minutes) in. The attract script (`FF9198D0h`) counts its cycles in RAM
(`@10F1F50h`, so the count starts again at power-on) and runs the credits (`FF91D340h`) on every fourth one.

## Operator-menu leftovers

NBA Jam, Tournament Edition and NBA Hangtime share Midway's operator code, and some of it belongs to other games.

- **"ADJUSTMENTS OK" is never shown.** It sits with the factory-settings messages ("ATTEMPT TO RESTORE FACTORY
  SETTINGS HAS FAILED"), and the only code that prints it (`FF9A8650h` in NBA Jam 3.01, `FFA0E4C0h` in TE 4.0,
  `FFAE3D80h` in NBA Hangtime L1.3) has no caller or pointer in any of the three games and never ran in the coverage
  runs. It was found by listing blocks of code that nothing reaches; apart from it and a few short helpers, all three
  programs are reachable.

- **NBA Jam has a "LIVES PER PLAY" adjustment** (2 to 7 lives, factory setting 3; record at `FFB782C0`, help text "THE
  NUMBER OF LIVES A PLAYER RECEIVES EACH TIME HE STARTS OR CONTINUES A GAME"). The adjustment list skips its record,
  so the GAME ADJUSTMENT screen never offers it (checked in MAME on rev 3.01). The "AUTO H.S. RESET" and "COIN
  COUNTER MODE" records aren't in any list either. Both prototypes have the same three unlisted records, and
  Tournament Edition (rev 4.0 3/23 and the 2.00 prototype) the last two. The adjustment getter (`FF9A1290h` in 3.01,
  `FFA07060h` in TE 4.0, the same routine as Hang Time's) is called with AUTO H.S. RESET's number (`Eh`) but never with
  LIVES PER PLAY's (`Fh`) or COIN COUNTER MODE's (`17h`), in any NBA Jam or Tournament Edition set. Its other calls are
  the coin-chute loop (2 to 5) and the menu itself. So the lives setting and the counter mode do nothing.
- **NBA Hangtime has two adjustments its menu never offers.** Its records (`FFACF210h` handler, then title, help and
  adjustment number) are listed on the GAME ADJUSTMENT and coin screens, except COIN COUNTER MODE (`18h`, choices
  "1 (PROPORTIONAL)", "2 (1 COUNT/COIN)", "3 (2 COUNTERS)", record at `FFF5FC40h`) and AUTO H.S. RESET (`Fh`,
  `FFF60A00h`). Nothing reads `18h`, so that setting does nothing; `Fh` is read, so it keeps its factory value. The
  GAME ADJUSTMENT list ends at TRIVIA CONTEST (checked in MAME on L1.3). Of the other adjustments the code reads, `16h`
  (custom or DIP-switch pricing) is set by the pricing screens and `1Eh` and `1Fh` by the volume controls; `14h` is
  only ever cleared. Maximum Hangtime L1.03 has the same two unlisted records and no TRIVIA CONTEST record.
- All three games keep help text for a graphic-violence setting ("THIS ALLOWS THE GRAPHIC VIOLENCE SHOWN ON SCREEN TO
  BE ADJUSTED", with NORMAL and LESS VIOLENT choices in NBA Jam), and nothing points to it. Tournament Edition and NBA
  Hangtime also keep the lives help text with nothing pointing to it.
- NBA Jam keeps a LOCKUPS audit name. Neither audit page shows it (checked in MAME), and neither does the hidden
  menu's audit page.

## Grand champion ending

After a game, `FF967FE0h` checks each player in turn (`FF968D20h`): a human player whose record has initials, whose
count of beaten teams (record offset `180h`) is at least 27 and whose previous count (`190h`) was below 27. The first
one found gets the ending at `FF9680A0h`: a digitized photo of two women in white on a court, in front of an NBA Jam
cabinet, holding the trophy and a bottle of champagne that they then spray, with this text scrolling up over it
(`FF9690A0h`): "CONGRATULATIONS! PLAYER 1 / YOU HAVE DEFEATED ALL 27 NBA TEAMS! / LET'S CELEBRATE! YOU ARE THE NEW
NBA JAM GRAND CHAMPION! / YOU ARE AN INCREDIBLE PLAYER AND ONE OF THE BEST NBA JAM STARS OF ALL TIME! / HOWEVER,
THERE IS YET A GREATER CHALLENGE AWAITING YOU . . . PLAY ON . . . / REMEMBER: TRUE NBA JAM STARS STAY STRAIGHT AND
STAY IN SCHOOL! / THANK YOU FOR PLAYING NBA JAM!". It lasts about 50 seconds, then the game goes on to the usual
winners-stay-on screen. Seen in MAME (rev 3.01) by patching the check to pass for player 1 and playing a game of random
input to the end.

<img src="images/arcade_ending.png" alt="NBA Jam arcade ending: YOU HAVE DEFEATED ALL 27 NBA TEAMS! over a photo with the trophy" width="400">

**Other revisions.** Rev 2.00 has the same check (`FF95D790h`) and the same text but for its last line, "THANKS
FOR PLAYING NBA JAM!". Rev 1.00 (`FF954A40h`) has a shorter text of its own: "CONGRATULATIONS!!! YOU HAVE DEFEATED ALL
OF THE 27 NBA TEAMS! / YOU ARE AN AWESOME BALL PLAYER! / WELCOME TO THE NBA JAM HALL OF FAME! / THANK YOU FOR
PLAYING!", with no grand champion and no stay-in-school line. Both were seen in MAME the same way as rev 3.01:
the same photo and champagne in both; rev 2.00 then goes to the winners-stay-on screen, while rev 1.00's shorter
ending (about 35 seconds) goes straight to the record tables. The two prototypes have neither the text nor the check
(nothing compares the record's beaten-team count with 27), so they have no ending.

## Boot error screens

At power-on rev 3.01 adds up 192 words of settings memory from `@1404000h` and compares the sum, inverted, with the
word at `@1404C00h` (`FF9A1000h`). If they match it shows "CMOS OK". If not, it restores the factory settings
(`FF9A1770h`) and checks again: "CMOS INVALID -- FACTORY SETTINGS RESTORED" if that worked, "CMOS CHIP UJ11 BAD" and
"UNABLE TO RESTORE FACTORY SETTINGS" if not. It then reports the coinage source ("USING CMOS COINAGE" or "USING
DIPSWITCH COINAGE") and, if bit 19 of the input word at `@1600000h` reads low, "WARNING -- SLAM SWITCH CLOSED". Any
error adds "ERRORS DETECTED -- ANY BUTTON TO CONTINUE" and waits. All three error screens came up in MAME: with
empty NVRAM, with every read of the stored checksum altered by a Lua read tap, and with the slam bit forced low.

<img src="images/arcade_cmos_bad.png" alt="NBA Jam rev 3.01 boot screen: CMOS CHIP UJ11 BAD, UNABLE TO RESTORE FACTORY SETTINGS" width="400">

## Sound board

The sound board (a 6809 with a YM2151, a DAC and an OKI6295) is the same in NBA Jam and Tournament Edition. The main
CPU sends one byte at a time to `@1D01030h`, as a word with `$FF` in the high byte: bit 8 low holds the board in reset.
Commands from `$100` up are sent as `$7A` and then the low byte (`FF952320h` in TE rev 2.1); `$7A` switches to a second
command table, and other prefix bytes are ignored. In the sound CPU's space the OKI chip is at `$2C00` and its bank
register at `$3400`, where the values 3, 2, 1, 0, 7, 6, 5, 4 select the 128 KB banks 0 to 7 of `u12`/`u13`.

The sound program (`u3`) keeps its tables behind pointers at `$4001`-`$401F`. Speech goes through two lists of 5-byte
records (`$4015` and `$401F`): OKI bank, a type byte (below 2 means switch banks first), phrase number and length. NBA
Jam has 361 records and Tournament Edition 288. Between them they point to every sample in the OKI phrase tables
except two, which are the same two in both games: **"It's good!"** (bank 2 phrase `$3A` in NBA Jam, `$38` in TE,
1.11 s) and **"Need to score!"** (bank 4 phrase `$28`, `$27` in TE, 1.30 s). Nothing can play a sample that has no
record, so the announcer never says either.

Commands are listed at `$400F` (and `$4019` for the `$7A` page) as a type and a parameter. Types 7 and 18 start
speech: the parameter picks a script from `$400B` or `$401D`, a channel byte followed by (record, volume) pairs ending
in `$FF`, which play records from the `$4015` or `$401F` list in turn. Following every command's script shows which
samples a command can play: all of TE's except the two above, and all of NBA Jam's except those two and a 0.04 s
sample (bank 5 phrase `$34`). TE's published commands for its unused "Get that…" line are real: `7A B5` plays
records `$49`, `$5B`, `$5C` (the censored version) and `7A C9` plays `$49`, `$62`, `$5C` (uncensored); see
[arcade_te.md](arcade_te.md#unused-commentary).

Testing commands from MAME's Lua needs both bytes of a `$7A` command sent within a few milliseconds: the sound program
waits only that long for the second byte (`$FA2D` in the sound program), and Lua can only write once per frame, so in such a test the second
byte runs as an ordinary command. Sent that way, all 512 commands, eight times each, played the same phrases every
time (130 distinct samples on NBA Jam, 116 on TE), so the program has no randomness. Three games of random play raised
that to 183 of 297 samples (NBA Jam) and 176 of 275 (TE), all of them among the ones the scripts can reach.

The main program's scripts are the same four words in both games (see
[arcade_te.md](arcade_te.md#unused-commentary)). NBA Jam rev 3.01's use 338 of the 511 commands, and 173 are never
sent. 26 of those are speech, the only way to play 18 samples. Revs 1.00 and 2.00 use the same sound ROMs. Of the
26, only `7A 10` is in their scripts (rev 2.00), and it plays a sample 3.01 still uses, so none of the 18 is played by
any release revision. The only other commands they script and 3.01 doesn't are `70` and `7A 00`.

The prototypes (1.01 and 2.00) have their own sound ROMs: `u3`, `u12` and `u13` differ from the release, in 706,737
bytes of the two sample ROMs. Counted against their own sound program, the prototypes never send 198 commands, and
36 samples are played only by those. 15 of the 36 aren't in the release's sample ROMs at all. The other 21 are, four
of them in the upper half of the OKI's address space (`$20000`-`$3FFFF`), which isn't banked: it always reads the
fourth 128 KB block of the sample ROMs (offset `$60000`, the one block with no phrase table of its own). Read from
there, those four (phrases at `$22050`, `$2D981`, `$2E066` and `$3BF03`) are the same bytes in the prototype and the
release, though the rest of that block differs in 4,751 bytes.

Transcribed with Whisper (whisper.cpp, small.en), rev 3.01's 18 never-played samples include "Off the rim!", "It's a
close game!", "Catching up!", "Throws up a brick!", "Able to connect!", a few gunshot, buzzer and bell effects, and four short grunts and sighs
(the four upper-half samples above). The
15 prototype recordings the release doesn't have include "Can't touch that!", "Off the backboard!", "The clock
ticking down!", "Launching a three pointer!", "Tie breaking jumper!", "A nice bounce pass!", "All alone!",
"Fantastic!" and "With the convincing victory!". The prototypes also leave unused some lines the release keeps, such
as "Win the game!", "Wide open!" and "He's unconscious!".

## Code and image coverage

A single MAME read tap over the whole program ROM sees every instruction fetch: about 5 million per second of game
time, at about 100 frames per second of real time. (Installing several narrow taps in the same address space doesn't
work: they never fire, so use one wide tap and filter by address.) Four 170,000-frame runs of random four-player input
per game logged every fetch and every blitter offset:

| Game | Call and jump targets that ran | Pointed-to images drawn |
|------|--------------------------------|-------------------------|
| NBA Jam rev 3.01 | 498 of 869 (57%); 526 (61%) with save-state runs; 595 (68%) with the test-menu and attract runs; 605 (70%) with the boot-screen runs; 610 (70%) with the test-switch runs; 691 (80%) with the menu-path runs | 1,787 of 3,079 (58%); 2,239 (73%) with save-state runs; 2,412 (78%) with them |
| Tournament Edition rev 4.0 3/23 | 525 of 848 (62%); 575 (68%) with save-state runs; 636 (75%) with the test-menu and attract runs; 646 (76%) with the boot-screen runs; 650 (77%) with the test-switch runs; 730 (86%) with the menu-path runs | 1,816 of 4,207 (43%); 2,468 (59%) with save-state runs; 2,610 (62%) with them; 2,677 (64%) with the secret-character and team runs |
| NBA Hangtime L1.3 | 607 of 1,198 (51%); 690 (58%) with save-state runs; 770 (64%) with the test-menu and attract runs; 781 (65%) with the trivia and rules runs; 886 (74%) recounted with the menu-path and new random-play runs | 155 more than all the earlier runs ([hangtime.md](hangtime.md#not-covered)) |
| Maximum Hangtime L1.03 | 630 of 1,185 (53%), save-state runs included; 759 (64%) with the test-menu and credits runs; 771 (65%) with the name-and-PIN runs; 844 (71%) recounted with the menu-path and new random-play runs | 2,896 of 7,062 (41%); 3,298 (47%) with them; 4,155 (59%) with the name-and-PIN runs |

The routines that never ran are the operator menus and hardware tests, the CMOS error screens, the beat-all-27-teams
ending, the credits, and in the Hangtime games the create-player, record, trivia and sweepstakes screens. None of them is an unknown
feature. On NBA Jam the CMOS error screens and the ending have since been run on purpose (see
[Boot error screens](#boot-error-screens) and [Grand champion ending](#grand-champion-ending)): the three boot runs
added 10 targets, and the ending none, since it is reached by a relative branch and calls only routines that had
already run. An earlier pair of menu runs per game that held the board's test switch instead of the service button
(not counted before) had reached the same boot code, plus five more targets on NBA Jam and 14 on TE; the TE and NBA
Hangtime boot runs add nothing beyond them, apart from one target on NBA Hangtime (whose total isn't recounted, as
its save-state runs' logs weren't kept). The test-menu and attract runs below have since reached the menus, the hardware tests and, on all three games, the credits. The save-state runs keep a state whenever new code runs and restart from kept states with random input
(four runs per Hangtime game; eight each on NBA Jam and TE, of 100,000 to 250,000 frames). On NBA Jam and TE they
reached a few more attract-mode screens (the copyright and legal screen, the "ATTENTION BALLPLAYERS" text, part of the credits). The images they
added are dunk frames, player heads and team names and logos for teams the earlier runs didn't pick; nothing new
either. One NBA Jam run jumped into data and was left out.

On Maximum Hangtime, two runs of about 220,000 frames pressed the test button and then random player 1 input
through the operator menus, and one 70,000-frame attract-mode run reached the credits, which play every fourth loop
([hangtime.md](hangtime.md#maximum-hangtime)).

NBA Jam, Tournament Edition and NBA Hangtime got the same treatment: per game, two runs of about 200,000 frames that
pressed the test button and then random player 1 input through the operator menus, and one attract-mode run of
about 100,000 frames, all from set-up NVRAM. The menu runs added the operator menus and hardware tests (59 targets on
NBA Jam and TE, 65 on NBA Hangtime) and almost no images; none of them ran a ROM test that reads the whole program.
The attract runs added the attract screens the random games skip (the credits on all three, NBA Hangtime's
highlights). On NBA Hangtime the attract run drew 531 pointed-to images that the four random runs above hadn't.

Two directed runs followed. On Tournament Edition, each of the 61 secret characters (rev 4.0 3/23) was entered from
a save state and played for about 2,500 frames of random input: no new code, and 40 more images, nearly all of them
the characters' heads. A second set picked each of the 28 team-select squares in turn (the 27 teams and the "?")
and played the same way: 27 more images, still no new code. On Maximum Hangtime, each of the 86 name-and-PIN
entries was entered and played for about 1,300 frames: 12 more targets and 857 more images, the most any single
set of runs has added. On NBA Hangtime, one run forced the trivia contest (quarter counter 4, points 98) and
answered a question each way, and one set the attract loop counter so that the sweepstakes rules page came up
([hangtime.md](hangtime.md#arcade-the-trivia-contest)). Together they added 11 targets and 173 images.

Last, 63 short NBA Jam runs each took one path through the operator menu: the service button, every pair of first
and second picks (7 × 9), then three random picks and 60 random inputs, from set-up NVRAM. They added 81 targets, for
691 of 869 (80%): the pricing, free-play and dipswitch screens, clearing the coin counters and audits, the factory
restore, the operator message, the sound board's tunes and the RAM checks, all ordinary operator features. Three of
them started the ROM test, which reads every word of the program and so counts as 100%; those three are left out.
The same 63 paths on Tournament Edition rev 4.0, entered with its Test Switch setting instead of the service button,
added 80 targets, for 730 of 848 (86%): the diagnostics (switch, dipswitch, sound and monitor tests, burn-in), the
game adjustments (pricing, free play, head size, drone difficulty, tournament mode), the audits and coin bookkeeping,
the utility menu (clearing credits, counters, audits, high scores and player statistics, default adjustments, the
factory restore, the operator message) and the RAM checks. The same three paths started the ROM test and are left
out.
Of the 118 TE targets still never reached, 110 have no text nearby. The eight that do are ordinary: the stats screen's
"YOU HAVE DEFEATED:" line in another form (`FF985C10h`), a record display whose month list starts with the blank label
"UNUSED" for an unset date (`FF99F5E0h`), two factory-restore failure screens ("CMOS CHIP UJ11 BAD", `FFA18C00h` and
`FFA18E10h`), the RAM-failure screen (`FFA1A7F0h`), the sound board's burn-in test (`FFA30EB0h`), a sound-test
message (`FFA320C0h`) and a coin-settings screen (`FFA3BCC0h`). None of them is hidden content.

The Hangtime figures were recounted from the run logs that survive (the earlier save-state runs' logs don't, so the
surviving runs alone gave 718 for NBA Hangtime L1.3 and 504 for Maximum Hangtime L1.03), plus the same 63 menu paths
(entered with the Test Switch setting) and four new 50-round random-play runs of each game: 886 of 1,198 (74%) and 844
of 1,185 (71%). Each game again had three paths that started the ROM test, left out.

Of the targets still never reached (312 in NBA Hangtime, 341 in Maximum Hangtime), only a handful have text nearby, and
none is hidden content. In NBA Hangtime: the trivia prompt "YOU HAVE QUALIFIED TO ENTER THE TRIVIA CONTEST DRAWING" /
"SHOW INFO ?" (`FFA41730h`), the factory-restore and burn-in screens, a coin-settings screen, a country table
("FRANCE") and the month list with its "UNUSED" label. In Maximum Hangtime: the same operator screens; the credits roll
after the ending (`FFA05290h` on, seen in the ending runs, which didn't record coverage); the name-and-PIN change
screens ("DO YOU REALLY WANT TO CHANGE YOUR NAME AND PIN # ?" and "--- NOTICE --- YOUR PLAYERS' NAME AND PIN NUMBER
HAVE BEEN CHANGED", `FFB35AB0h` and `FFB2D8E0h`) behind the create-player menu's NEW NAME option; and a "CHECK 2 OF THE
6" / "CHECK 2 OF THE 7" message (`FFB366F0h`) whose use isn't clear. Several of these were reached by the earlier
save-state runs, whose logs are gone.
