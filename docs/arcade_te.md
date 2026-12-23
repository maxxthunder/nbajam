# Arcade NBA Jam Tournament Edition: codes in the program ROM

What the TE program ROMs hold for secret characters and hidden screens, across all nine sets in MAME's
`nbajamte.zip`. As with [the original](arcade.md), the program is `uj12` (low byte) and `ug12` (high byte)
interleaved, mapped at `FF800000`, and was disassembled with MAME 0.282's debugger. Everything marked
*checked* was entered in MAME 0.282 through the game's own initials and birthday screens, with a Lua script
driving the inputs.

Published lists compared against: GameFAQs, the arcadecontrols.com code thread and the Johnny Joystick Retrogaming list
(both list the same 61 codes for the final revision, plus the 8 removed after revision 2).

Contents: [Secret characters](#secret-characters) · [Match-up codes](#match-up-codes) · [Tournament Mode](#tournament-mode) · [Backboard shatter (revs 1.00 to 2.1)](#backboard-shatter-revs-100-to-21) · [Secret Midway menu](#secret-midway-menu) · [Hidden copyright text](#hidden-copyright-text) · [Unused commentary](#unused-commentary) · [Unused graphics](#unused-graphics) · [Title screen and attract mode](#title-screen-and-attract-mode)

## Secret characters

The table at `FF9DF760` (rev 4.0 3/23/94) has 5-word entries: three letters (A = 0, `_` = 26), month and
day. The check at `FF9DF380` stops at the first match and puts the entry's number in the player's character slot,
but only while the TOURNAMENT MODE adjustment (`1Ch`) is DISABLED (`FF9DF600`; see [Tournament Mode](#tournament-mode)).

| Set (MAME name) | Revision | Table | Entries checked | Differences from the published codes |
|-----------------|----------|-------|-----------------|--------------------------------------|
| `nbajamtep2` | proto 2.00 12/17/93 | `FF9C9280` | 56 | placeholder codes, see below |
| `nbajamte1` | 1.00 1/17/94 | `FF9DC890` | 69 | none |
| `nbajamte2a` | 2.0 1/28/94 | `FF9DC400` | 69 | none |
| `nbajamte2` | 2.1 2/06/94 | `FF9DC400` | 69 | **5 removed characters have new birthdays** |
| `nbajamte3a` | 3.0 2/26/94 | `FF9E0450` | 69 | **all staff codes disabled** |
| `nbajamte3` | 3.0 3/04/94 | `FF9DF510` | 61 | **`ROD` replaces `BRK`** |
| `nbajamte4` | 4.0 3/03/94 | `FF9DF510` | 61 | **`ROD` replaces `BRK`** |
| `nbajamte` | 4.0 3/23/94 | `FF9DF760` | 61 | none |
| `nbajamten` | Nani Edition 5.2 8/11/95 | `FF9E0A20` | 61 | **`GEE` replaces `ZEK`** |

The 61-entry tables have a 62nd entry, a second copy of `KRL` 7/24, which the loop never reaches.

### Not on the published lists

All checked in MAME.

- **Dennis Rodman: `ROD`, May 13** (revs 3.0 3/04 and 4.0 3/03). These two revisions have Rodman in place
  of Charles Barkley. The published lists only say that `BRK` doesn't work on 3.0/4.0. It does work again on
  4.0 3/23, the last revision (checked).
- **Rev 2.1's codes for the removed characters.** Rev 2.1 changed five of the eight birthdays, so the
  published codes for them fail on it (`SUB` 12/5 and `GRM` 10/31 checked):

  | Character | Revs 1.00 and 2.0 (published) | Rev 2.1 |
  |-----------|-------------------------------|---------|
  | Grim Reaper | `GRM` Oct 31 | **`BIG` Sep 31** |
  | Sub-Zero | `SUB` Dec 5 | **`SUB` Nov 5** |
  | Kongo | `KNG` Jan 16 | **`KNG` Mar 26** |
  | Scorpion | `SCO` Jul 6 | **`SCO` Jul 5** |
  | Reptile | `RPT` Nov 11 | **`RPT` Nov 10** |

  Elviscious (`ELV` Jan 8), Raiden (`RAD` Jul 9) and Tim Coman (`TJC` Oct 11) are unchanged. The birthday
  screen offers day 31 for every month, so Sep 31 can be entered.
- **Rev 3.0 2/26 has only the 13 NBA players.** It keeps all 69 entries, but 17 is added to the first
  letter of every staff and removed-character entry, so they can never match. `MJT` 3/22 and `TWG` 12/7 fail;
  `PIP` 9/25 works.
- **Two GameFAQs typos.** GameFAQs lists Eugene Jarvis as `EPG` and Vince Pontarelli as `VJB`. The table
  has `EPJ` 1/27 and `VJP` 4/11. `EPG` and `VJB` fail on rev 4.0 3/23; `EPJ` and `VJP` work (checked).
- **Isiah Thomas works on rev 1.00.** One published list says `ZEK` 4/30 doesn't work on 1.0/2.0, but rev
  1.00 has it and shows Thomas.
- **Gary Payton: `GEE`, Jul 23** (Nani Edition prototype). Payton takes Isiah Thomas's place.
- **Prototype 2.00 placeholders.** The December 1993 prototype has 56 entries. It has none of the 13 NBA
  players. Several staff are in it under placeholder initials with a Jan 1 birthday:
  `JZG` (Gentile), `RZM` (Macika), `WZD` (Davis), `BZD` (Dabelstein), `JZL` (Linhoff), `KER` (Hoskins) and
  `LOR` (Olivia). `LOR` and `KER` were typed in MAME on `nbajamtep2`: team select shows Olivia and Hoskins with
  their portraits.
- **NBA Jam's preset records.** Rev 4.0 3/23 keeps NBA Jam's 23 preset records (`FF9960B0`; see
  [arcade.md](arcade.md#secret-characters-nothing-new)), word for word except `MJT`'s teams-beaten mask. So `MJT`
  3/22 and `TWG` 12/7 still have preset records here, although they no longer give a secret character. Typed in
  MAME: `MJT` opens a 17–11 record ranked #1, `TWG` a 9–3 record, `MDP` the same 8–12 as in NBA Jam.

<p align="center">
  <img src="images/te_codes.png" alt="Rodman (ROD, rev 4.0 3/03), the Grim Reaper (BIG, rev 2.1) and Payton (GEE, Nani Edition)" width="546">
</p>

## Match-up codes

The Tonight's Match-Up code (`FF937E50`–`FF939360`, rev 4.0 3/23) counts each player's presses of any button
(`@10EB160` + 16 × player) and watches the stick. When the tip-off help boxes are gone, separate processes print
the results (`FF939390`). All checked in MAME on rev 4.0 3/23.

| Code | Input | Notes |
|------|-------|-------|
| Powerup G.T. | exactly 24 presses | |
| Shot % display | 15+ presses while turning the stick through all four directions | GameFAQs' "all three buttons 7 times" fails; holding all three with Down or Right triggers Max Power or Tournament Mode instead |
| Max Power | hold Down + all three buttons | Start isn't checked |
| Tournament Mode | hold Right + all three buttons | sets `@10EB1C0` and clears the four character slots; what it cancels and what it doesn't is under [Tournament Mode](#tournament-mode) |
| Big Head / Huge Head | hold Up + Turbo + Pass at tip-off (`FF876220`); Huge with exactly 6 presses | |
| Quick Hands | 5+ presses, hold Down + Shoot at tip-off | |
| Baby size | hold Down-Right; Turbo, Shoot, Pass ×3 (table `FF93E180`) | the table holds button bits 4, 1, 2 three times (Shoot = 1, Pass = 2, Turbo = 4), the order published lists give. Success sets `@10EAAA0`, and tip-off shows "BABY SIZE PLAYERS" |
| **All computer assistance off** | **exactly 10 presses, with a human on each team** (`FF93A640`) | not on any published TE list |

Baby size was entered in MAME with real button presses. Up to version 1.16.0 this page and the codes page had it as
Pass, Turbo, Shoot, from a wrong reading of the button bits: that order leaves the flag at 0, and Turbo, Shoot, Pass
sets it (check at `FF93DEE0`). Presses count from when the screen's check starts (it clears `@10EB160`).
From there the screen lasts 159 ticks, and any later press ends it, so late presses don't count.

Also checked: **Fatalities** (team select, hold Up and press Pass 20 times) works on revs 1.00, 2.0 and 2.1, on
3.0 2/26 from the right-hand side only (below), and not on 3.0 3/04, 4.0 3/03 or 4.0 3/23. **Team Swap** (halftime substitutions, hold Right + Pass) shows
"TEAM SWAP ENABLED!" on rev 4.0 3/23.

The code for Fatalities is still there in the later revisions; jumps were added to skip it. Each side of team select
has its own check, and both lead to "FATALITIES ENABLED!" (`FFAA3FA0` in rev 2.1). Rev 3.0 2/26 adds a jump over one
of them (`FF9C2460`, the left-hand team's) but not the other (`FF9C51A0`-`FF9C5250`, the right-hand team's), and rev
3.0 3/04 skips both. **So Fatalities still works on rev 3.0 2/26 from players 3 and 4**, which the published lists
don't say. Checked in MAME: from P3, holding Up and pressing Pass shows "FATALITIES ENABLED!"; from P1 the count
reaches the check and the jump skips it. The count only starts once the team-select screen is fully up, so
presses made while it's still appearing don't count.

## Tournament Mode

Rev 4.0 3/23. Tournament Mode has two switches:

- **The match-up code** (hold Right and all three buttons on Tonight's Match-Up, checked at `FF938FB0`) sets
  `@10EB1C0` and writes FFFF to the four character slots `@10F06F0`-`@10F0720` (`FF939250`).
- **The operator adjustment TOURNAMENT MODE** (record `FFCD4B50`, adjustment `1Ch`, choices ENABLED = 0 and DISABLED
  = 1, factory DISABLED). Its help text: "WHEN IN TOURNAMENT MODE, CPU ASSISTANCE IS TURNED OFF AND NO POWERUPS OR
  SPECIAL GUESTS ARE ALLOWED! NO CHEATING!" It is stored in CMOS at `1404700` (the fourth word, `1404730`, holds the
  value).

Both go through one check, `FF93A470`: if `@10EB1C0` is set or adjustment `1Ch` reads ENABLED, it zeroes the four
players' match-up press counts (`@10EB160`-`@10EB190`) and the Quick Hands bits (`@10E6960`; read from the code) and returns with carry
set. The tip-off message processes call it first and quit when it's set: Powerup G.T. (`FF93BB80`), Max Power
(`FF93C2D0`), Quick Hands (`FF93D280`) and baby size (`FF93DA80`). The computer-assistance process (`FF93A640`) calls
it too and then turns assistance off and prints "TOURNAMENT MODE / NO CPU ASSISTANCE, POWERUPS, OR SECRETS ALLOWED!"
at tip-off. The adjustment alone also stops the secret-character table from giving a character (`FF9DF600`, read from the code) and
skips the team-select checks at `FF9C0DF0`-`FF9C4910`.

What it misses:

- **Big Head.** Its flag (`@10E6950`, set at tip-off by `FF876420`) isn't cleared, and its message process
  (`FF93CAC0`) has no check. Checked: with the code entered, "BIG HEAD #1" prints under the Tournament Mode message
  and player 1 plays with the big head.
- **Max Power.** Only the message is stopped. Its flag (`@10EB1D0`, one bit per player) stays set, and the shove
  code reads it in play (`FF8B20D0`, power 9). Checked: the bit stayed 1 through tip-off and into play; the
  Tournament Mode message printed and "MAX POWER" never did (it does without the code).
- **Baby size.** `@10EAAA0` isn't cleared. Checked with both codes entered by button: the flag stayed 1 into play,
  the players were still babies, and only the Tournament Mode message printed.
- **Shot % display.** `@10EB1A0` isn't cleared and its message process (`FF93B380`) has no check. Checked with both
  codes entered by button: the flag stayed 1, "SHOT % DISPLAY ACTIVATED" printed above the Tournament Mode message,
  and percentages showed under the credit box in play.

Checked in MAME on a real one-player game (the high-score NVRAM from an earlier run; with a fresh NVRAM the script
fell into the attract demo):

- Powerup G.T. with the code (player 1's count set to 23 by hand, plus the real press that starts the game): the
  message prints, the count drops from 24 to 0 at tip-off and stays 0 in play, and there's no "POWERUP G.T." line.
  Without the code the count stays 24 and the line prints. Play reads the count as it goes (`FF8A6920` compares it
  with 24), so the power-up itself is gone too.
- The adjustment alone (`1404730` set to 0 before coining up, no code): the same message, and a count of 24 (set by
  hand) wiped.
- A secret character forced into player 1's slot (`@10F06F0` = 3) played as DIVITA without the code and as Barkley
  with it.
- Computer assistance was already off without either (`@10EB1B0` = 1 at tip-off), since TE's factory setting for
  COMPUTER ASSISTANCE is DISABLED ([arcade.md](arcade.md)). So at factory settings, the assistance part of
  Tournament Mode changes nothing.

## Roster changes between revisions

Read from the program of all nine sets: the team table (27 teams of 20 name-label pairs, `FF94A690` in rev 4.0 3/23),
the portrait table that matches it (`FF9E9A80`) and the ratings (`FF9F2680`, eight words in the order team select
shows as Speed, 3 pts, Dunks, Pass, Power, Steal, Block, Clutch). Houston, Detroit and Phoenix were also checked on
team select in MAME from rev 2.0 on, and in the Nani Edition.

| Revision | Change from the one above |
|----------|---------------------------|
| Prototype 2.00 (12/17/93) | |
| 1.00 (1/17/94) | Harper moves from Dallas to New York, leaving Dallas with two players from here on |
| 2.0 (1/28/94) | same rosters; 27 players' ratings change |
| 2.1 (2/06/94) | Elliott (spelled ELLIOT) and Horry swap Detroit and Houston. Horry's ratings go from 4, 4, 5, 5, 4, 1, 6, 4 to 7, 6, 7, 5, 6, 4, 7, 4; Smith (Houston) gains 1 Speed and Anderson (Orlando) 3 Power |
| 3.0 2/26/94 | Wilkins and Manning swap Atlanta and the Clippers; Hornacek goes to Utah, leaving Philadelphia with two; Rodman's ratings go from 8, 0, 6, 3, 9, 5, 9, 1 to 8, 2, 7, 5, 9, 7, 9, 4 |
| 3.0 3/04/94 | Elliott and Horry are back on their old teams; Barkley is out, leaving Phoenix with Majerle and Johnson, and the text "Charles Barkley" is gone |
| 4.0 3/03/94 | Elliott and Horry swapped again; Barkley still out |
| 4.0 3/23/94 | Barkley back; Elliott and Horry still swapped |
| Nani Edition (8/11/95) | Elliott and Horry on their old teams; Barkley in |

The table is in revision order. By the dates in the games, 4.0 3/03 is a day older than 3.0 3/04, so the builds may
not have been made one after another.

**The photos didn't follow the names.** In 2.1 the team-select portraits moved with Elliott and Horry. In the other
three revisions with the swap (3.0 2/26, 4.0 3/03 and 4.0 3/23) the names and ratings are swapped, but each slot shows
the same portrait as in rev 2.0 (compared pixel by pixel in MAME): the picture over ELLIOT in Houston is the one over
HORRY in 2.0, and the other way round in Detroit. All 90 other name labels keep one portrait in every set. Only team
select was checked.

The real trade was agreed on February 4, 1994 and called off a few days later, when Elliott failed his physical
([Deseret News](https://www.deseret.com/1994/2/7/19090713/elliott-fails-physical-trade-to-rockets-voided)); that the
game has it is [already known](https://nba-live.com/ww-cancelled-trade-nba-jam-te/). We found nothing that says why
Barkley comes and goes.

The attract text "Updated team rosters with at least 3 players from each team" isn't true in any release: Dallas has
two from 1.00 on, Philadelphia from 3.0 2/26, and Phoenix in the two revisions without Barkley. Only the prototype has
three or more on every team.

<p align="center">
  <img src="images/te_roster_trade.png" alt="Houston and Detroit on team select in revs 2.0, 2.1 and 4.0 3/23" width="800">
</p>

## Backboard shatter (revs 1.00 to 2.1)

Revs 1.00, 2.0 and 2.1 can shatter the backboard; so can the December prototype and the Nani Edition. Rev 3.0 2/26
added a jump (`FF8A3FD0`) that skips the check, and both 3.0s and both 4.0s have it. In rev 2.1 (`FF8A41A0`-`FF8A4800`,
run after a made basket):

- Each team keeps a count (`@10EAC80`, `@10EAC90`) that rises on some of its baskets. At a checkpoint between periods
  (`FF890E10`), a count of 3 or more becomes a countdown of count − 2 baskets.
- In the 4th quarter or overtime (`@10EAE80` ≥ 3), the basket that ends the countdown breaks the backboard if all of
  these hold:
  - it's one of 15 dunks (list at `FF8A4810`);
  - the dunker is a human player (`@10E62D0` holds the players who pressed Start);
  - no backboard has been broken yet (`@10EAC20`);
  - the dunker's rating at +`$40` is 9 or more.
- The glass then breaks (process `FF8AA9F0`, sound `$2300`), a `$20` timer is set on two players (+`$430`) and
  `@10EAC20` records the team.

Checked in MAME on rev 2.1 by forcing the quarter, the countdown, the human-player test and the rating: the next dunk
from the list broke the backboard and players fell. It wasn't seen in unforced play.

<p align="center">
  <img src="images/te_backboard_shatter.png" alt="Rev 2.1: the backboard breaks on a dunk and the glass falls" width="806">
</p>

<p align="center">
  <img src="images/te_assist_off.png" alt="ALL COMPUTER ASSISTANCE TURNED OFF! at tip-off" width="400">
</p>

**Location-test message.** The December 1993 prototype (proto 2.00 12/17/93) has text the releases don't: "ATTENTION
CHICAGO: WE HAVE CHOSEN THIS ARCADE FOR OUR FIRST TEST OF THE NEW NBA JAM - TOURNAMENT EDITION!", saying the game will
be updated every few days through Christmas, records will be saved as it's updated, and asking players for ideas on
how to improve it. It also still has the original NBA Jam's unused rating text: "RATING:", the homophobic slur
"FAG BOY", and a table of four labels (ALL STAR, ROOKIE, SUPERSTAR, BENCH WARMER), at `FF96DB00`-`FF96DD00` after
the between-games stats strings. No code points to any of it (read from the code; see
[arcade.md](arcade.md#unused-rating-labels)), and rev 1.00 dropped it. The big-heads, match-up count and hidden-menu checks are present as in the release (found by their instructions). The
message wasn't brought up in MAME.

## Secret Midway menu

A hidden stats screen titled "SECRET MIDWAY MENU", reached with two codes. The table below is for rev 4.0
3/23. Revs 2.0 to 4.0 and the Nani Edition have the title. Rev 1.00 and the prototype have both codes and the
`JAM INFO` page, but not the title, and weren't checked.

1. **In attract mode, after any button press** (`@10E58B0` = 1; `FF9FF250`): hold Up and all three buttons
   on both P1 and P2 (`IN0` `0x7171`). That starts a 53-frame timer. When it runs out, both players must be
   holding Down and nothing else (`0x0202`). The credits roll starts (`FFA39D80`, process `$82`).
2. **During the credits** (`FF962230`, sequence at `FF9624A0`), press one button at a time:
   P1 Turbo, P1 Turbo, P2 Shoot, P2 Shoot, P2 Shoot, P2 Pass, P2 Pass, P1 Shoot, P1 Pass, P2 Turbo, P2 Turbo.
   A wrong press starts the sequence over.

When the credits end, the menu shows "TOURNAMENT EDITION REV 4.0 3/23/94" and steps through pages on any
button:
- `JAM INFO`: jams from the left, right and center.
- Uptime, games started, initials entered, 1-4 player play, quarters finished.
- CPU-vs-human score stats and a count for each team.
- The records table.
- The "Tournament Edition Features" pages.

Then it returns to attract mode. It's an operator/developer audit screen, not a gameplay unlock. Checked in
MAME on rev 4.0 3/23.

The original NBA Jam's rev 3.01 has the same menu, titled with its revision instead (checked; see [arcade.md](arcade.md#hidden-stats-menu-rev-301)).

<p align="center">
  <img src="images/te_secret_menu.png" alt="All five pages of the Secret Midway Menu in rev 4.0: JAM INFO, audits, score stats, team counts and the records table" width="806">
</p>

## Hidden copyright text

TE keeps an encrypted signature like the original's, at `FFA18670` (rev 4.0 3/23; `FFA14EC0` in rev 1.00).
The key starts at 1 and grows by 7 per byte; the second and third lines are offset again:

```
NBA-JAM-COPYRIGHT-1993-MIDWAY-MANUFACTURING-COMPANY
ALL-RIGHTS-RESERVED.
PROGRAMMED-BY-SHAWN-LIPTAK-&-MARK-TURMELL-&-JAMIE-RIVETT
```

TE has no tank game, which is where the original's message was triggered. Nothing in the program points at
the text, and a MAME read watch saw no reads during boot, attract mode or the start of a game. It looks like
a dormant ownership mark.

## Unused commentary

A published list reports a "Get that (beep) outta here" line, and an uncensored one, that the NBA turned down.
The pieces are in the sound ROMs (`u12`/`u13`), in the OKI phrase table of the fifth 128 KB bank (bank 5 counting from
0; the published "bank 6" counts from 1). The phrase table is 8 bytes per phrase (start and end, 3 bytes each), the samples
OKI 4-bit ADPCM at about 7.6 kHz:

| Phrase | What it says | Length |
|--------|--------------|--------|
| `$39` | "Get that sh—", cut off | 0.87 s |
| `$3A` | a loud beep | 0.41 s |
| `$3B` | "outta here" | 1.01 s |
| `$3C` | "shit" | 0.26 s |

Decoded with a short script and joined as `$39` + `$3A` + `$3B` (censored) and `$39` + `$3C` + `$3B` (uncensored);
the clips are on the codes page. The published commands are the sound program's own: `7A B5` plays the pieces in the
censored order and `7A C9` the uncensored one ([arcade.md](arcade.md#sound-board)). No release revision sends either:
the program has no sound script with command `$1B5` or `$1C9`.

**The Nani Edition plays the uncensored line.** Its two random comment lists (`FF9ADCD0`, 12 scripts, picked by
`FF9ADB80`; `FF9ADFA0`, 8 scripts, picked by `FF9ADE50`) each end with a script that sends `$1C9` (`FF9A1EC0`). Rev
4.0's matching list (`FF9ACB90`) has eight scripts and no such entry. The random routine returns 0 to n, so each list
can pick it. In MAME, four runs of random play on the Nani Edition sent `7A C9` once, during play after a blocked
shot.

**Other commands no script sends.** A sound script in the program is four words: priority and channel (top four
bits set), a length, `$8000` plus the command, and a zero; `FF953ED0h` and three neighbours queue them. Scanned for
that shape, rev 4.0 3/23's scripts use 391 of the 511 commands the sound program lists. That counts every script
record, including leftover ones nothing points to, so the numbers below are a minimum. The test menu sends `$AA`
itself, which leaves 119 that nothing sends. Of those:

- 31 are speech. They are the only way to play 20 samples: the four "Get that" pieces above, three below, and 13
  more that no revision plays.
- Seven of the speech commands (`B0`, `E5`, `7A 96`, `7A 97`, `7A A1`, `7A A2`, `7A A5`) are in the scripts of every
  revision from 1.00 to 3.0 2/26 and gone from 3.0 3/04 on. That's the revision that stops pointing to the removed
  characters' heads and name labels. Long runs of rev 2.1 in MAME as each removed character, logging what was sent, matched all
  seven: Sub-Zero `7A 96` and `7A A1`, Raiden `B0` and `E5`, Scorpion `7A 97` and `7A A2`, Reptile `7A A5`. Transcribed
  with Whisper, the four samples say "Sub-zero", "Raiden!", "Scorpion" and "Reptile"; `7A A1` and `7A A2` put a short
  "to" in front. Rev 4.0 still has three scripts for `7A A6` ("to" + "Reptile"), but nothing points to any of them. The commands come
  from two tables indexed by character number (`FF9DD990` for 0-37 and `FF9DE350` from 39 in rev 2.1). The other
  removed characters' slots hold commands rev 4.0 still sends: `7A F1` for the Grim Reaper and `7A 98` for Tim Coman
  (both seen in the runs), and `7A C0` for Elviscious. So these have no call of their own. Kongo (38) falls between
  the two tables. Whether the 13 never-played samples include any of their names isn't known, since those weren't
  transcribed.
- 13 are short FM sound effects, 0.2 to 0.8 s long when sent on their own from the test menu: `8D`, `94`-`96`,
  `98`-`9F` and `A1`.
- The other 31 below `$100` make no sound on their own. 23 showed no FM activity in the one-by-one sweep
  ([arcade.md](arcade.md#sound-board)). The other eight (`8E`, `8F`, `AB`, `AC`, `AD`, `CA`, `D3`, `FD`) were silent
  when sent from the test menu.
- The 44 `$7A`-page commands that aren't speech are silent too. They were sent with the second byte written from a
  read tap on the sound CPU, the moment it read the `$7A`, which gets it there in time; `7A B5` and `7A C9` play their
  phrases that way.

Transcribed with Whisper, the 13 never-played samples include "Beautiful! …" (`7A B9`), "Off the
rim!", "It's a close game!", "Throws up a brick!", "The steal!", "Just seconds left!" and three gunshot effects (the first, `7A B9`, is clear up to "Beautiful!"; the rest is about a second long and ends in "you": played at eight rates from 6,000 to 10,000 Hz, and cut at its pauses, Whisper hears "I love you", "how are you", "how about you" or "I don't know you", so it stays unread); the
four in the upper half of the sample space are single short words Whisper can't make out reliably. Eight of them are byte for byte the same recordings as samples in
NBA Jam rev 3.01 that NBA Jam doesn't play either ([arcade.md](arcade.md#sound-board)), so they were already unused
there.

## Unused graphics

`tools/arcade_gfx.py roms/nbajamte.zip` decodes rev 4.0's 4,688 image headers; 430 have no direct pointer. Two of
them, with no pointer in any revision (1.0, 2.0, 2.1, both 3.0s, both 4.0s and the 2.0
prototype), are the name labels **O'NEAL** (`FFA99D70` in rev 4.0) and **McKEY** (`FFA9E180`). They sit among the
roster's name labels, each of which is pointed to once, and no roster record uses them; neither player is in the
game. O'Neal is also cut from the Super Nintendo version.

<p align="center">
  <img src="../tools/img/shots/te_cut_names.png" alt="The O'NEAL and McKEY name labels" width="114">
</p>

Rev 4.0 also keeps the heads and name labels of the characters removed after revision 2 (Kongo, the Grim Reaper,
Scorpion, Sub-Zero, Reptile, Raiden, Coman, Elviscious) and the burning-player frames from Fatalities, with nothing
pointing to them.

**The rest of rev 4.0's unreferenced headers.** Of the 430, 181 have no pointer in any revision, 82 are of a usable
size (not the 3 × 2 markers, at least 40 pixels), and six of those have their graphics offset in another record. In
the coverage runs ([arcade.md](arcade.md#code-and-image-coverage)) none of the other 76 headers was read and none of
their graphics was drawn. Most are the same leftovers as NBA Jam's ([arcade.md](arcade.md#unused-graphics)): the
crouching man in a white shirt (`FFA95380`), "WINNERS STAY ON AT HALF PRICE!", "CHALLENGE ACCEPTED!", "CREDIT LOW",
"MAX", the nine backboard pieces, the scoreboard, PRESS START, INSERT COIN, FREE PLAY and LOS ANGELES in other forms,
and 42 player frames in the default kit (`FFBCD890`-`FFC24980`). New to Tournament Edition are O'NEAL and McKEY, a
head lying on its side with long dark hair (`FFBB2BF0`, 51 × 37) and five small blue-white arcs (`FFBB2D10`-`FFBB3190`).

<p align="center">
  <img src="images/te_unused_more.png" alt="Unused Tournament Edition images: the crouching man, WINNERS STAY ON AT HALF PRICE!, CHALLENGE ACCEPTED!, CREDIT LOW, the head on its side, five arcs, O'NEAL, McKEY and MAX" width="740">
</p>

The 2.0 prototype points to 15 images no release points to (decoded and compared pixel for pixel, palette
included): earlier versions of the player arrows, the side-on 1 to 4 arrows in each player's colour and the
downward ones, in a different shading from the releases' (`FFC0F7F0`-`FFC10180` in the prototype).

Between the releases, the images pointed to change twice. Rev 3.0 2/26 stops pointing to seven scorer's-table ads
that 1.00 to 2.1 use, with their floor reflections: a red "III", "REV X", "PEKING PALACE PORTAGE, MI.", "EAT AT
Mustard's Last Stand", "DON'T SMOKE", a two-fighter picture and "RECYCLE" (`FFB3B080`-`FFB3BF20` in rev 2.1). Their
graphics are still in rev 3.0 2/26 and 4.0 3/23, each under two headers nothing points to. Rev 3.0 3/04 stops pointing
to the removed characters' heads and name labels and to Barkley's (back in rev 4.0 3/23, with `BRK`). Rev 1.00, 2.0
and 2.1 point to identical images, as do 3.0 3/04 and 4.0 3/03; the Nani Edition changes one arrow.

<p align="center">
  <img src="images/te_dropped_ads.png" alt="The seven scorer's-table ads dropped in rev 3.0 2/26" width="848">
</p>

## Shoving and Power

The shove routine is `FF8B1870`, NBA Jam's with three changes:

- **Moves that resist.** A target in move `14h` or `15h` (jumps: logged 60-90 units above the floor) or `39h` or `3Ah`
  (on the floor with the ball) is shoved on a 15% roll (`FF8486F0`, `96h`); with bit 15 of `180h` set, 30% (`12Ch`).
  That bit was never seen set.
- **Power.** The shover's Power (player record `150h`, or 9 for a player with Max Power, `@10EB1D0` bit = player, set
  by the match-up code) is subtracted from the target's. If the target is 6 or more stronger, the throw is a quarter
  as fast, and `FF953ED0` is called with `FF89A520` (probably a sound; not checked). If 7 or more stronger, a 65% roll (`28Ah`) keeps the fall; otherwise the
  target stays up (`FFFED000` up, `430h` = `10h`, too low to start a fall: see below).
- **Max Power on the target.** A quarter of the throw, the same short hop and the same call, and a coin flip for
  `430h`: `10h` or `18h`.

`430h` is an off-balance count. `FF878B10` takes 1 off each frame and starts a fall if the result is over 30 (move
`2Fh`; a normal shove sets `20h`) or, for a player off the floor (`400h`), 16 to 30 (move `2Eh`, slower and
almost on the spot). At 15 or less nothing happens. So a Max Power target goes down about half the time.

The player record (`FF8C4800`, `170h` bytes each) holds Pass, Power and Clutch at `140h`, `150h` and `160h`, the same
values as slots 3, 4 and 7 of the ratings table at `FF9F2680` (checked against the halftime screen for Porter,
Robinson, Manning and Willis). Power runs from 0 to 9.

Checked in MAME with random play: of 93 shoves that passed the roll, 74 ended in the fall (move `2Fh`); most of the
rest stumbled (`31h`, `32h`). With every player's Max Power bit set (`@10EB1D0` = `0Fh`), 38 of 70 shoves
started move `2Eh`, and 29 of those were seen flat on the floor (drawn body 40 pixels high or less); measured the
same way without it, 34 of 39 ended on the floor. An earlier version of these notes said 0 of 89: that test counted only
move `2Fh`. With the Power gap forced to 8 at
`FF8B22D0`, 60 of 93 fell (65%). Entering Max Power (hold Down and all three buttons at the match-up) set bit 0.

### Elbows

The tip says to "quickly tap" turbo with the ball; the code wants a double tap. `FF87BC70` starts move `3Ah` when the
player has the ball on the floor (moves 4 to 7 or `0Fh`) and turbo is pressed again within 8 frames of the last
press. It needs 5 turbo and takes 4 (read from the code), and is refused in the first quarter until about 10 seconds
have run off (`@10EAE50`). The game also starts a twin, move `39h`, without a tap when an opponent is very close
(within 30 units; `FF8AC600`), and computer players use it. NBA Jam has the same code (`FF88F690`, moves `31h`, `32h`)
and the same tip.

Either move calls `FF8B3070` once. Every opponent within 40 units, in any direction, has a 50% chance of being thrown
to the floor; the target's Power isn't checked, but Max Power gets the same coin flip as against a shove. These are the
two protected moves with the ball in the list above, so while the elbows are out a shove works only 15% of the time.

Checked in MAME with random play and a double tap (2 frames on, 2 off, 2 on): 396 elbows in five one-minute runs. Of
the opponents within 40 units and still standing, 51 of 103 went down in the next 4 frames; of those farther away, 5
of 546. Six runs with a single tap about 100 times each gave one move `3Ah`.

## Fatigue, halftime substitutions and INJURED

An attract-mode tip says "Some players may become fatigued during the second half! Try substituting those players
with fresh players at halftime." No code for it was found in rev 4.0:

- Every gameplay read of the quarter counter (`@10EAE80`) belongs to something else: the catch-up help (`FF86C970`,
  `FF870C90`, `FF885D20`), the clutch check (`FF8A4110`, quarter 3 or later with a rating of 9 or more), speech and fire.
- Ratings in play come from the ROM table at `FF9F2680` (8 words per player), through player-process field `150h`,
  and nothing writes them. The halftime screen draws them straight from the table (`FF9BBE10`); a player knocked down
  three times in the first half still showed his table values.
- Coverage of 1,801 frames of play in each quarter of two games found no game code that runs only after halftime.
  Player 1's top speed was no lower in quarters 3 and 4.
- The turbo meter (offset `40h` of each control block from `10E6320`, `130h` apart; full at 47, `FF92F680`) is reset
  at every quarter start (`FF92E110`-`FF92E230`, beside the clock reset) and drains 1 every 8 frames while held
  (`FF87C110`). Read from the code, not logged.

A rule that only applies somewhere random play never reached can't be ruled out completely.

**Halftime substitutions** (`FF9D5400`, after the halftime stats page). Each team has a list of pairs at `FF94A690`
(`A0h` bytes a team); the chosen pair is kept at `@10F0810` (left) and `@10F09D0` (right) and cleared to 0 at game
start (`FF9B0C90`). Most teams have three players (6 pairs), nine have four (12), two have five (20) and two have two,
so can't substitute. Turbo steps through the pairs (`FF9C26C0`). Pairs past the sixth, the ones with a fourth or fifth
player, are only offered (`FF9C28B0`) if the player's record has all 27 teams beaten, or if `@10F0730` holds this team;
that word is set by an input sequence on team select (`FF9C1390`-`FF9C1810`), not decoded. A side with no human gets
"CPU SUBSTITUTIONS:" (`FF93B7C0`) and a random pair from the first six (`FF9D5470` on), which can be the same pair and
never includes a fourth or fifth player. Checked in MAME over three halftimes.

**INJURED** is stat 13 of the 14 per-player stats (`10ED110` + (player × 14 + stat) × 16). `FF8ACE10`, called from
six fall animations, adds one; every add caught in MAME showed a player on the floor. It is the last row of the
end-of-quarter stats page, with the leader in red (`FF978660`). A MAME read watch found only the add, the highlight
and the print (`FF97D420`), so knockdowns change nothing else.

NBA Jam has no substitutions. NBA Hangtime has the same fatigue tip and a substitution screen (text at `FFB77C10`),
not looked into.

## Title screen and attract mode

The title screen is the same in all nine revisions in MAME (1.00, 2.0, 2.1, both 3.0s, both 4.0s, the Nani Edition
and the 2.0 prototype). The logo flies in over static and holds about six seconds.

<p align="center">
  <img src="images/te_title.png" alt="Tournament Edition title screen" width="400">
</p>

The attract script (`FF958340h` in rev 4.0) runs the title twice per cycle, about 24,500 frames, and ends each cycle
with the challenge crawl, "ATTENTION BALLPLAYERS: DO YOU THINK YOU'VE CONQUERED NBA JAM? WE DON'T THINK SO." through
"STEP UP AND SHOW SOME SKILL." (text at `FF9E8C80h`), then the team roster pages. It counts cycles in RAM
(`@10EC130h`) and runs the credits (`FF95C0C0h`, the routine that also starts the Secret Midway menu's code watcher)
on every fourth, about 27 minutes after power-on, so an 80,000-frame attract run in MAME didn't reach them.

## Grand champion ending

Rev 4.0 keeps the original's check at the same place in the game-over code: `FF9E6580h` tries each player with
`FF9E7350h` (human, initials entered, at least 27 beaten teams now and fewer before) and the first one that passes gets the
ending at `FF9E6640h`. There's no photo: a gold NBA Jam trophy (`FFAB85B0`, drawn at `FF9E6E80h`; the same picture NBA Jam has but never draws,
[arcade.md](arcade.md#unused-graphics)) drifts around a purple background while the text
(`FF9E7690h`) scrolls up over it: "CONGRATULATIONS! PLAYER 1 / YOU HAVE DEFEATED ALL 27 NBA TEAMS! / YOU ARE THE NEW
NBA JAM TOURNAMENT EDITION GRAND CHAMPION! / YOU ARE AN INCREDIBLE PLAYER AND ONE OF THE BEST NBA JAM STARS OF ALL
TIME! / HOWEVER, THIS IS A MIDWAY GAME! WHICH MEANS THAT THERE IS YET A GREATER CHALLENGE AWAITING YOU . . . PLAY ON .
. . / THANK YOU FOR PLAYING NBA JAM TOURNAMENT EDITION!". The original's "LET'S CELEBRATE!" and "STAY IN SCHOOL" lines
are gone. It lasts about 50 seconds, then the winners-stay-on screen comes up. Seen in MAME by patching
`FF9E7350h` to pass (`CLRC`, `RETS`) and playing a game of random input to the end.

<img src="images/te_arcade_ending.png" alt="Tournament Edition arcade ending: YOU HAVE DEFEATED ALL 27 NBA TEAMS! beside a gold trophy" width="400">

## Boot error screens

The power-on screen is the original's, with the same messages ([arcade.md](arcade.md#boot-error-screens)): "CMOS
INVALID -- FACTORY SETTINGS RESTORED", "CMOS CHIP UJ11 BAD" with "UNABLE TO RESTORE FACTORY SETTINGS", and "WARNING
-- SLAM SWITCH CLOSED" (the same bit 19 of `@1600000h`), each followed by "ERRORS DETECTED -- ANY BUTTON TO CONTINUE".
All three came up in MAME on rev 4.0: with empty NVRAM, with every read of the settings memory altered by a Lua read tap,
and with the slam bit forced low.
