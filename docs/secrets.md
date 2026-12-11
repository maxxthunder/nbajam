# Secret characters and initials codes

What the ROMs hold for secret initials, checked against the published lists (GameFAQs, 2026-10).

## Secret characters

Both consoles check the initials against the same 12-entry table (SNES `$29FEB0`; Genesis `$1FFDFA`,
Rev 1 `$1FD0A2`). Each entry is three initials (grid index, A = 0, blank = 26) with bit 7 set on the
third, and a character ID.

| Initials | ID | Character |
|----------|----|-----------|
| `MJT` | 54 | Mark Turmell |
| `SAX` | 55 | Weasel |
| `UW_` | 56 | Warren Moon |
| `DIS` | 57 | P-Funk |
| `ARK` | 58 | Bill Clinton |
| `NET` | 59 | Al Gore |
| `ROD` | 60 | Scruff |
| `SAL` | 61 | Sal DiVita |
| `AIR` | 62 | Air Dog |
| `RJR` | 63 | Jamie Rivett |
| `QB_` | 64 | Kabuki |
| `CAR` | 65 | Chow-Chow |

There is no 13th character. On the SNES, the per-player tables indexed by character ID (`$0D9CCE`, used at
`$8A8D9B`) are exactly 66 entries long: 54 NBA players and these 12.

**Genesis: Chow-Chow.** GameFAQs lists 11 Genesis characters and leaves out Chow-Chow (Sega Retro does list it). `CAR` works:
enter C, A, then hold Start and press C on R. Checked in BizHawk: the game matches ID 65 and the team select
screen shows Chow-Chow.

**Super Nintendo: P-Funk.** GameFAQs says to hold L and press A on the S of `DIS`. That fails in Mesen 2; the table
wants Start + L. GameFAQs' other entries say "hold Start + L, hit X" where this page says "hold Start + X + L, press A".
Both work, since X also picks a letter (checked for `AIR`, `CAR` and `SAL`).

## Game Boy

The original Game Boy NBA Jam (Beam Software) has 12 secret characters, hidden in its default player records rather
than a separate table. The records start at file offset `0x9EFE` (bank 2), 12 bytes each: three letters (A = 0, blank = 26), a
zero, wins, losses and more stats. All 22 records have bit 7 set on the third letter, which a normal entry never
produces.

The bit is added at `$2:6B78` when `$CDC5` is set. `$E:6EA1` sets it on the third letter only if the joypad byte for
that press (`$D24D`, active low: Up, Down, Left, Right, B, A, Start, Select from bit 0) equals the entry for the
**first** initial in a 27-byte table at `$E:6F78`. Every entry includes B and one direction, so the third letter is
picked by moving onto it and pressing B (plus any listed buttons) on the same frame. A plain B on the letter, or any
extra button, gives a normal player and the password screen.

| Initials | Last letter | Character |
|----------|-------------|-----------|
| `WIL` | from M, Left + B | Mark Turmell |
| `SD_` | from T, Down + B | Sal DiVita |
| `JAM` | from T, Up + B | Air Dog |
| `MAN` | from U, Up + A + B + Start | Weasel |
| `FNK` | from L, Left + B | P-Funk |
| `VIK` | from J, Right + A + B | Warren Moon |
| `EXC` | from J, Up + B + Start | Al Gore |
| `USA` | from B, Left + A + B | Bill Clinton |
| `FRD` | from E, Left + B | Kabuki |
| `BAT` | from the blank, Up + A + B | Brutah |
| `AMX` | from Q, Down + A + B | Chow-Chow |
| `RJ_` | from F, Up + A + B | Jamie Rivett |

All 12 checked in BizHawk (Gambatte): team select shows each character. GameFAQs lists all 12; its `FRD` says Right + B
from E, which lands on F, and only Left + B works. The other ten records (`CK_ ROB ZOB SNK MCM JAZ DAZ SL_ JMC JWH`)
are flagged the same way, but entering them with their first initial's buttons didn't set the flag, and they went to
the password screen like new players.

The Tournament Edition Game Boy version works differently; see [te_consoles.md](te_consoles.md#game-boy).

## Game Gear

The original Game Gear NBA Jam (Iguana) uses the same scheme as the original Game Boy, with the Super Nintendo and
Genesis initials. Its 22 default records start at file offset `0x43142` (12 bytes each, bit 7 set on the third
letter). The required inputs for the third letter, by first initial, are a 27-byte table at file offset `0xBFB3`
(active low: Up, Down, Left, Right, 1, 2, Start from bit 0). Button 1 picks letters. Both revisions (original and Rev 1)
have the same records and table.

| Initials | Last letter | Character |
|----------|-------------|-----------|
| `MJT` | from the blank, Up + 1 + 2 + Start | Mark Turmell |
| `SAL` | from M, Left + 1 | Sal DiVita |
| `AIR` | from Y, Up + 1 + 2 | Air Dog |
| `SAX` | from Y, Left + 1 | Weasel |
| `DIS` | from R, Right + 1 + 2 | P-Funk |
| `UW_` | from F, Up + 1 + Start | Warren Moon |
| `NET` | from M, Down + 1 + 2 | Al Gore |
| `ARK` | from R, Up + 1 + 2 | Bill Clinton |
| `QB_` | from T, Down + 1 | Kabuki |
| `ROD` | from K, Up + 1 | Scruff |
| `CAR` | from S, Left + 1 + 2 | Chow-Chow |
| `RJR` | from Y, Up + 1 | Jamie Rivett |

All 12 checked in BizHawk (Genesis Plus GX): team select shows each character. They match the published list
([SMS Power](https://www.smspower.org/Cheats/NBAJam-GG)). The other ten records (`CK_ ROB ZOB SNK MCM JAZ DAZ SL_ JMC
JWH`) went to the password screen, as on the Game Boy.

## Genesis: which button

On the Genesis, the last letter must be entered while holding Start and pressing the button that
**your first initial** picks (`$1D425C`, mask table `$1D426C`):

| First initial | Hold Start and press |
|---------------|----------------------|
| A E I M Q U Y | A |
| B F J N R V Z | B |
| any other letter, or blank | C |

That's why the published Genesis codes name a different button for each character.

## Genesis: speech initials

The Genesis has a second table, `$1D6728` (Rev 1 `$1D39D0`), of 18 initials that play an announcer clip
when entered with the Start code on the last letter (`$1D4ED0`). The SNES doesn't have it.

| Initials | Clip ID | Notes |
|----------|---------|-------|
| the secret characters above except `AIR`, plus `SAM` | `$22` | "It's a blowout!"; `AIR` isn't in this table |
| `GAP` | `$20` | "Hello!" |
| `CHR`, `SNK`, `JAZ`, `ZOB` | random: `$1B`, `$0F`, `$13` or `$17` | "Boomshakalaka!", "Is it the shoes?", "Ugly shot!", "Oh my!" |
| `SNK` with Start on S and K | `$26` | "Nail in the coffin!"; the published all-power-ups code; also sets `$FF1D6C` |

`GAP`, `SNK`, `JAZ` and `ZOB` are also on the Genesis default high-score table (with SL, GON, JWH and DAZ),
which suggests they're the developers' initials. Unlike the arcade's preset records, entering them (or SL, GON, JWH, DAZ) on a
fresh save gives "No record" (checked in BizHawk): the table is just the default record-keeper names. `SAM`, `GAP`, `CHR`, `JAZ` and `ZOB` aren't on the published
lists. All of them were checked in BizHawk: each one triggers the clip ID shown. Recordings are in `tools/audio/genesis_<id>.mp3`.

Tournament Edition on Genesis and 32X still holds the same table and lookup routine (Genesis `$2A8C52` / `$2A6910`,
32X `$8B92D2` / `$8B7A18`), but nothing calls the routine, so the codes do nothing there (checked in BizHawk on the
Genesis: GAP and SAM with each Start code play nothing, and the routine never runs). The Sega CD has no speech table.

## Sega CD

The Sega CD NBA Jam (Iguana, 1994) has 28 secret characters: the Genesis 12 and 16 more, mostly Iguana staff plus four
dinosaurs. The table is in `FRONT.BIN` at offset `0x3D202` (loaded into PRG RAM at `$4B202`; checked by the sub CPU at
`$1ACC2`). Each entry is three letters (A = 0, blank = 26, bit 7 on the third), a character ID and a button word.

The button word is built while you enter the letters (`$1A0D6`). A letter picked with Start held adds a value for the
button pressed with it: A = 1, B = 2, C = 4, times 1, 8 or 64 for the first, second or third letter. A letter picked
without Start adds nothing. So each character has its own combination for all three letters, not just the last one as
on the Genesis.

| Initials | Letters | Name in game | Initials | Letters | Name in game |
|----------|---------|--------------|----------|---------|--------------|
| `MJT` | Start+A, Start+C, A | Turmell | `NEH` | Start+B, Start+A, A | Bloke! |
| `SAX` | A, Start+A, Start+A | Weasel | `CK_` | A, Start+C, Start+C | Chris |
| `UW_` | Start+C, A, Start+A | Moon | `STE` | Start+A, Start+B, Start+C | Snake |
| `DIS` | Start+B, Start+A, Start+C | P Funk | `BAA` | Start+B, Start+A, Start+A | Fleece |
| `ARK` | Start+A, Start+B, Start+C | Clinton | `DAZ` | Start+C, Start+B, A | Daz |
| `NET` | Start+C, Start+B, A | Gore | `ANG` | A, Start+C, Start+A | Banana! |
| `BRT` | Start+A, A, Start+C | Brutah | `IAN` | Start+C, Start+B, Start+B | Geezer |
| `SAL` | A, Start+C, A | DiVita | `IDD` | Start+A, Start+C, A | Mr. C |
| `AIR` | Start+C, Start+B, Start+B | Air Dog | `ROB` | Start+B, Start+A, Start+C | Bob |
| `RJR` | Start+A, Start+A, Start+C | Rivett | `GJV` | Start+C, Start+A, Start+C | Gary |
| `QB_` | Start+B, Start+A, Start+B | Kabuki | `JF_` | A, Start+A, A | Jase |
| `CAR` | Start+C, A, Start+C | Chow-Chow | `MAD` | Start+A, Start+C, Start+C | The Last V6 |
| | | | `ZIG` | Start+C, Start+A, Start+B | Ziggy |
| | | | `RAP` | Start+A, A, Start+C | Velociraptor |
| | | | `REX` | A, Start+C, Start+A | T-Rex |
| | | | `TRI` | Start+B, Start+C, Start+B | Triceratops |

`BRT` (Brutah) takes ID 60, which is Scruff (`ROD`) on the Genesis and Super Nintendo. After the initials, the stats
screen waits for A, B or C; Start doesn't move it on.

All 28 checked in BizHawk (Genesis Plus GX, US BIOS v1.10): the button word and character ID match the table, and team
select shows each character. The extra characters are already published (that list wasn't compared entry by entry).

## Other button codes

The original's home versions were checked the same way as Tournament Edition (see
[te_consoles.md](te_consoles.md#other-button-codes)): every load of the pad variables followed by a button test, and
every "table entry against the new presses" loop.

- **Super Nintendo** (held `$0008`-`$000E`, new presses `$1669`-`$166F`): only Start and menu-navigation tests, plus the
  match-up power-ups (below). No title-menu sequence, no pause quit.
- **Genesis** (pads `$FF02B4`-`$FF02BA`, new presses `$FF02BE`-`$FF02C4`) and **Sega CD** (pads `$AB3E`-`$AB44`, new
  presses `$AB48`-`$AB4E`, in `FRONT.BIN` and `GAME.BIN`): no button combinations or sequences apart from the match-up
  power-ups (below). On the Sega CD those are in `MAIN.BIN`, the main CPU's program, which only reads the pads, passes
  them to the sub CPU (`$A12012`-`$A1201A`) and runs the match-up sequences. The Genesis has the same unused sound test
  as Tournament Edition (`$1C3E16`, nothing calls it).
- **Game Boy** and **Game Gear**: the usual reset, and the Tonight's Match-Up power-ups (below).

## Game Boy and Game Gear: match-up power-ups

Both handhelds have seven power-ups entered at Tonight's Match-Up, and the game prints the ones you got
("power up / defence / intercept / turbo / dunks / fire / show shot / juice mode"). They aren't sequences. Each
frame on that screen the game counts new presses of the two buttons (Game Gear 1 or 2, `$C49E`; Game Boy A or B,
`$CC33`) and, on the Game Gear only, collects which of the 8 D-pad directions you've held (`$C49F`). When the screen
ends it checks the count and the pad as it is at that moment (Game Gear `$BDD9` in bank `$10`, `$D66C`; Game Boy
`$6D09` in bank 2, `$D24D`). The press that starts a hold with a button counts too. Pressing Start to leave the screen
puts Start into the pad, so the codes that end with a hold only work if you let the screen time out.

| Power-up | Game Gear | Game Boy |
|----------|-----------|----------|
| Defence | exactly 5 presses | 5 presses, holding Up |
| Intercept | 15 or more, and all 8 directions | 15 presses, holding Right |
| Turbo | 15 or more, holding Left | 15 or more, holding Up + B |
| Dunks | exactly 13, and all 8 directions | 11, holding Down + A |
| Fire | 8, holding Up + 2 | 7, holding Left |
| Show shot % | 2, holding Down + 2 | 4, holding Up + B |
| Juice mode (toggles on GG) | 15, holding 1 + 2 | 16, holding A + B |

All 14 checked in BizHawk, with the wrong counts and Start failing. Both Game Gear revisions have the same code. They
match the published lists ([SMS Power](https://www.smspower.org/Cheats/NBAJam-GG),
[Cheat Happens](https://www.cheathappens.com/9646-Game_Boy-NBA_Jam_cheats)) except juice mode, which both give one
press short (13 then 1 + 2; 14 then A + B): that only works if the two buttons go down on separate frames, so each
counts. Cheat Happens also lists fire as 7 presses then Down + Left, which does nothing (checked). Tournament Edition
on the handhelds has no such list: its juice mode is an option on the options screen.


## Game Boy and Game Gear: what the handhelds keep

**NBA Jam.** Both handhelds (Game Boy by Beam Software, Game Gear by Iguana) keep the arcade's 27 teams, two
players a team and 2-on-2 play, on a 160 × 144 screen. Team names are lowercase ASCII (Game Boy `0x3895B`, Game Gear
`0x54971`, 27 entries). Team select (with the same four ratings), Tonight's Match-Up, tip-off, the shot clock ("SHOT
VIOLATION") and a halftime stats screen (FG, 3PTS, points, dunks, assists, steals, blocks, rebounds) have the arcade's
layout. The score sits in an "NBA JAM" bar at the bottom. Phoenix's pair at team select is Majerle and Johnson, where
the arcade has Barkley and Majerle. Between quarters both show a full-screen COACHING TIPS card: 16 tips on the Game
Boy (`0x38AC6`-`0x392B2`); on the Game Gear a pointer table at `0x3F040` lists 17 title and body pairs (titles at
`0x3F084`), with "burst of speed" twice, and an alley-oop tip at `0x3F70C` has no pointer that was found. Both tips
for juice mode give the code (14 presses, then hold both buttons); on the Game Gear, following the tip works. The
options (timer speed, drone difficulty, tag mode, CPU assistance, controller setup) are the same on both. Checked in
BizHawk.

On the Game Boy, write taps on the sound registers (`$FF10`-`$FF3F`) from boot to about 40 seconds of play peaked at
31 writes a frame, with 16 wave-RAM writes in all, so nothing played digitized samples in that stretch: no announcer.
The Game Gear wasn't determined.

**Tournament Edition.** Torus (Game Boy) and Iguana (Game Gear) both list the 27 teams plus ROOKIES and show eight
ratings a player. In a fresh game each team offers three players at team select, in six orderings (Game Boy Phoenix;
Game Gear Clippers and Lakers). The name tables: Game Boy `0x291B0` (22-byte entries, 122 names), Game Gear `0x1F315`
(20-byte entries, 120, with Tom Gugliotta twice in a row). Allowing for spelling, 117 names are shared. Only the Game
Boy has Aaron McKie, Bill Curley, Eric Mobley, Khalid Reeves and Yinka Dare; only the Game Gear has James Worthy and
John Williams. Worthy wasn't offered at the Lakers' team select. The Game Boy table has no Barkley.

Both have a practice mode and a features menu (tournament mode, shot clock, overtime, hot spots, power-up icons, juice
mode); only the Game Boy's adds GAME MUSIC (Game Boy `0x7417`, Game Gear `0x73B3C`). The Game Boy's scorer's table
reads TORUS and MIDWAY. A coaching tip (Game Boy `0x5157`, Game Gear `0x7D97C`) says secret power-ups are entered at
the match-up screen, but neither has match-up codes. The attract text (Game Boy `0x1A422`) promises "super star and
special teams" for beating all 27 (not checked).

## Super Nintendo, Genesis and Sega CD: match-up power-ups

The three home consoles have the same seven power-ups as the handhelds. The cartridges count presses; the Sega CD
uses button sequences.

**Super Nintendo** (`$8AFDF4`, both revisions) and **Genesis** (`$1D9B22`, both revisions) count each player's new
presses during Tonight's Match-Up (SNES `$1CF9` + 2 × player, any of A, B, X, Y; Genesis `$FF1D28`), note which of the
8 stick directions were seen (SNES `$1D01`, Genesis high byte of `$FF1D30`) and, when the screen ends, the buttons
still held (SNES `$1D09`, Genesis `$FF1D30`). The press that starts a hold counts.

| Power-up | Presses | Also | SNES flag | Genesis flag |
|----------|---------|------|-----------|--------------|
| Defense | exactly 5 | | `$0AD0` | `$FF1D28` |
| Steals / intercept | 15 or more | all 8 directions | `$0AC8` | `$FF1D29` |
| Dunks | exactly 13 | all 8 directions | `$0AE8` | `$FF1E12` |
| Fire | exactly 8 | SNES Up + Y + B held, Genesis Up + B + C | `$0AE0` | `$FF1E16` |
| Turbo | 6 or more | SNES Y + B + A held, Genesis A + B + C | `$0AD8` | `$FF1E1A` |
| Shot percentage | exactly 2 | SNES Down + B + A held, Genesis Down + A + B | `$0AC6` | `$FF1D38` |
| Juice mode (toggle) | exactly 14 | SNES B + X held, Genesis B + C | `$1D39` | `$FF1D5A` |

All 7 checked on all four cartridges (Mesen 2 and BizHawk). The published lists have them, with two slips:
almarsguides' SNES shot percentage (tap once, hold B + A) leaves out Down and does nothing, and Cyberly's Genesis
"multiple power-ups" (B seven times, then hold B + C + Up, said to give fire, goaltending and turbo) is the fire code
and gives fire only. Both checked.

**Super Nintendo: juice mode from a 27-team record.** The second stats page (`$8ACA95`) counts the teams beaten. With
all 27 it prints "You have defeated all 27 NBA teams!" and sets `$1D39`, the same flag as the match-up code, for the
next game. That explains the "juice mode password" in a Super Nintendo FAQ, `HRY` / `QF3B43T QJY55TF`: it decodes to
86–0, streak 86, all 27 teams beaten. Checked in Mesen 2: that password and `LJP` / `Z443C1WY434S2J` turn `$1D39` on
when the page shows; `RAT` / `12345432123454` (18 teams) doesn't. With 14 to 26 teams the page lists the teams left.

**The juice tip.** Between quarters both cartridges show one COACHING TIPS card. The pick (SNES `$8A:EFA9`, Genesis
`$1D3BA2`) takes a random number from 0 to 15 and steps over 12, which is the JUICE MODE tip ("At Tonight's Matchup
tap any button thirteen times then hold B and X until the court appears"). That tip only shows when the juice flag is
exactly 1, and then the flag becomes 2. The match-up code stores juice as 2 (Genesis `$1D9C52`; SNES checked: 2 after
the code), while the 27-team record ORs in 1 (SNES `$8ACB05`, Genesis `$1D451A`). So a player who never typed the
code, but got juice mode for beating every team, is shown at the first quarter break how to turn it on and off. Checked
in Mesen 2 on the Super Nintendo: after the `HRY` password above, the next game's first break showed the juice tip;
after the match-up code, it showed another one. The Genesis was read from the code. Tournament Edition kept the tip
and the check but not the flag (see [te_consoles.md](te_consoles.md#coaching-tips-the-juice-tip)).

**Sega CD.** The main CPU's match-up routine (`MAIN.BIN`, loaded at `$FF10A0`; routine at `$FF2B36`) keeps each
player's place in seven sequences (`$FF2B74` + 4 × sequence + player; `$FF` when done) and copies the result to the
sub CPU through Word RAM (`$239006`). A wrong press starts that sequence over. The sub CPU then copies the flags into
the players exactly as the Genesis does (`$010A28`-`$010AE4` in PRG RAM), which is what names them:

| Power-up | Sequence | Flag (PRG RAM) |
|----------|----------|----------------|
| Defense | A, B, C, B, C, A, Up | `$816A` |
| Fire | C, B, C, B, C, B | `$8260` |
| Intercept | Up, Down, Left, Right, Up, Down, Up, Down | `$816B` |
| Dunks | C, C, C, A, A, A, B | `$825C` |
| Turbo | C, A, C, A, C, A | `$8264` |
| Shot percentage | A, Right | `$817A` |
| Juice mode | Up, Right, Down, Left, A, B, C | game-wide (play runs faster) |

All 7 checked in BizHawk: each completes its sequence, and after tip-off the flag is set in the game (none of the
others are). None are on any list we found; Sega Retro's Mega-CD section is empty.

**What the screen shows.** The Super Nintendo, Genesis and Sega CD print nothing for a match-up code: no caption at
tip-off and none in play (each code's flag checked set; a random-input quarter watched for text). Two codes show in
play, and the codes page has screenshots of them, each taken with a secret character. Shot percentage adds a
shooting-percentage box at the bottom right whenever player 1 shoots (Genesis shows it while `$FF4678` is set). Fire
gives player 1's shots a flaming trail. Defense, intercept or steals, dunks and turbo change only how the game plays.
Juice mode speeds the game up. On Genesis and Sega CD the shot flag is the byte after the one listed above (`$FF1D39`,
PRG RAM `$817B`). The Game Boy and Game Gear print each code on the match-up screen as it's entered ("POWER UP" and
the power-up's name), and those screens are on the page for all 14.

## Super Nintendo: controller warning screens

Every frame the pad routine (`$8AA86B`) checks two things, and either one stops the game with a full-screen message
from bank `$8D` (it disables interrupts, so only a reset gets out):

- **Unsupported device** (`$8DFD2A`): the ID bits of a pad (the low four bits of `$4218`/`$421A`, which a standard
  pad reads as zero) stay set for 16 frames (`$1CCB`), as a mouse or Super Scope would do.
- **Multitap in port 1** (`$8DFD21`): the multitap check (`$80B02B`) puts `$80` in `$1D3D`.

![Unsupported-device screen](images/snes_device_error.png) ![Multitap warning](images/snes_multitap_warning.png)

Both forced in Mesen 2 (`$1CCB` = `$10`; `$1D3D` = `$80` at `$8AA86B`). Neither is a code, but neither appears on any
list we found.

**Code that never ran.** Mesen 2's code/data log, merged over many runs (attract mode, the menus and every options
setting, passwords, a team game, pausing, and a game played through halftime with the timer on its fastest setting),
covers 66,110 of the 81,072 instructions the disassembler traces (81.5%). An earlier single run with an execute callback
only watched banks `$80` and up and missed code running from the mirrored low banks, so it counted 19,403. Of the code
that never ran, the parts that read the pads are the multitap reader (`$80B0E2`), the screens above, and players 2-4
joining a game in progress (`$8A8FBE`-`$8A9444`, `$8AEB6C`-`$8AEBEF`), which these one-pad runs couldn't reach. A
later run with a multitap in port 2 (Mesen 2, all four pads pressing Start and A from the title screen, then random
input in play) ran the whole multitap reader, so every read of the pad registers in the game has now run, and 20 of
the 59 instructions at `$8AEB6C`; `$8A8FBE`-`$8A9444` still never ran. A later run started the game from pad 2
instead of pad 1: the screen at `$8A8B7D` then takes the branch for player 1 not having joined (`$8A8FBE`), so 156 of
the 484 instructions in that range have now run, and 23 of the 59 at `$8AEB6C`. The rest is `$8A91BD`-`$8A9444`, the
same screen's branch for when `$1C5D` isn't 0. `$1C5D` belongs to the title menu (START GAME / OPTIONS): Up and Down
change it (`$8A85DE`-`$8A8624`) and `$8A8466` turns it into 2 once a game starts. Two more multitap runs moved the
menu cursor before starting from pad 2, and both took that branch, so 302 of the 484 instructions have now run, 130
of the 265 in the branch, and 53 of the 59 at `$8AEB6C`. The code that never ran there is the rest of the join
handling: the sound and flags when a player presses Start to join (`$8A8FCB`-`$8A8FF8`) and that player's set-up
in the second branch. Over all the merged runs, 70,298 of the 81,072 instructions (86.7%) have run. No unknown button
check turned up, but this still isn't a proof.

## Sega CD: disc files

The disc's files were checked against the names in `SUB.BIN` (the loader) and the main programs. `Q1S`-`Q4S` and
`Q1S4`-`Q4S4` come from the patterns `Q?S.BIN` and `Q?S4.BIN`, and `FRONT.BIN`, `GAME.BIN` and `QUARTER.BIN` each
appear twice in the directory with identical contents (copies placed for faster seeking). `ABS.TXT`, `BBY.TXT` and
`CPY.TXT` are the standard ISO 9660 abstract, bibliography and copyright files. The one loose end runs the other way:
`FRONT.BIN` and `QUARTER.BIN` ask for `ADVERT?.VID`, and no such file is on the disc (only `ENDVID.VID` and
`HALFTIME.VID`). In `FRONT.BIN` (loaded at `$E000`) the routine at `$F3B6` puts `1`-`4` in place of the `?`, takes
that advert's two parameters from `$F3E2`, and starts the video player (`$F422`); `$F3A2` steps a counter
(`$BC2E`) through 0-3 so the four adverts would play in turn. Nothing calls either routine or the setup at `$F374`,
so the advert breaks were cut along with the files.

## Genesis: Iguana's crash screen

Both Genesis revisions point the 68000's error vectors (bus error, address error, illegal instruction and so on;
`$141262`-`$14137E` on the original) at a crash screen that prints the error and every register: "Iguana debug has
found an error. Please report all the below info to Iguana Entertainment Inc." It's a leftover from testing; the
finished game only reaches it if the CPU faults. Forced in BizHawk by putting an odd return address on the stack:

![Iguana debug screen after an address error](images/genesis_iguana_debug.png)

Tournament Edition on Genesis sends every vector to one handler and has no such screen. The 32X version has one
for its two SH-2 processors, though: "SH2 MASTER/SLAVE PROCESSOR EXCEPTION" with the error (illegal instruction,
invalid slot, CPU or DMA address error, NMI, user break, trap) and every register (text at `0x309DC3`). BizHawk's
32X core reached it during the attract-mode game (between frames 3,750 and 3,900 from power-on), on the slave SH-2
at `PC=$06000CE8`; that's most likely the emulator rather than the game. MAME 0.282 with the 32X BIOS files can't
settle it: its software list marks the game unsupported ("Missing [I2C] hookup so POST fails with blue/black vertical
stripes"), and that's all it shows. ares runs 32X without BIOS files but has no scripting, so it wasn't watched
through the attract game.

![The 32X SH-2 exception screen in BizHawk](images/te32x_crash.png)

The Genesis also has a device-error screen like the Super Nintendo's ("An error has occured with a device connected
to the control pad connectors..."). The Team Player reader (`$1D9E28`) shows it when the adapter's header isn't
`$030F0000` for 36 reads in a row (`$FF1D5C`). It only runs when the pad port's ID reads 3, a Team Player
(`$1D9DA6`); with an ordinary pad patched through that check, the adapter handshake times out and the reader just
clears the pads (`$1D9F12`), so the screen needs a real, misbehaving adapter. Forced in BizHawk by sending that path
straight to the screen's routine (`$1D9F24`):

![Genesis device-error screen](images/genesis_device_error.png)

The same reader has one more dead end: a Team Player that reports a device type other than none, a 3-button pad or a
6-button pad loops forever writing blue to the backdrop colour (`$1D9E80`).

**Genesis Rev 1: region lock.** Rev 1 adds Sega's standard region check at boot (`$2FA`): it reads the console's
region from `$A10001`, looks it up in a J/U/E table (`$42A`, with no letter for a domestic PAL console) and compares
it with the header's region field, which Rev 1 changes from `EU` to `UE`. On a Japanese Mega Drive it stops on this
screen; the original has no check and runs anywhere. Shown in BizHawk by making the table treat a US console as
unknown and pressing reset:

![Genesis Rev 1 region screen](images/genesis_rev1_region.png)

Apart from that, the two Genesis revisions have the same text. The Super Nintendo revisions have the same text too,
except Nintendo's multitap library: Rev 1 rebuilds it (its markers change from `END OF MULTI5 BIOS` to a
`START OF MULTI5 BIOS` / `END OF MULTI5 BIOS` pair). Both Super Nintendo revisions were disassembled and their
instructions compared with code addresses masked out. Almost every difference is a shifted address: Rev 1 inserts 14
bytes of RAM at `$1D3D`, so everything from the old `$1D3D` on moves up by `$0E`. What's left is small:

- **Palette uploads move into vblank.** The original sends some palette changes to CGRAM straight away (`JSR $8AA9AD`
  from `$8A9AF0`-`$8A9B6F`, in the middle of a frame). Rev 1 queues them instead (size `$1D3D`/`$1D3F`, source
  `$1D41`/`$1D44`, colour `$1D47`/`$1D49`) and its NMI handler sends them (`$8AA855`). Screen set-ups also keep the
  screen off: `$8AEEB6` adds a write of `$8F` to `$2100`, and five writes of 0 to `$2100` become `$80` (`$8A8469`,
  `$8ABA39`, `$8AEB71`, `$8AF0F7`, `$8AF88E`).
- **Player logic.** The four copies of the per-player code (banks `$81`, `$82`, `$A6`, `$A7`) get the same three
  changes: a new check that `$0BE9` is between -7 and 7 before a move that uses the random number (`$8196EA`), a
  constant changed from 252 to 220 (`$81ABA4`), and an early exit when `$0C19` is this player's number
  (`$81C83F`). `$9A8088` now clears `$0BE9` at ±20 instead of ±10, and the start-of-game set-up stores 38 in `$0AA2`
  instead of 120 (`$A7FB05`).
- A routine that clears `$7F:C2C0` moves from bank `$80` to bank `$A6` (`$80AAA7` becomes a `JSL`).

None of it is a new code or a removed one.

## Genesis and Super Nintendo: music

Neither cart has unused music.

- **Genesis.** The sound driver is GEMS, as on Tournament Edition (banks set up from `$386`: patches `$16E6CE`,
  envelopes `$16F9C6`, sequences `$16FD98`, samples `$171B41`), with 95 sequences. The start routine `$1C6A44` is
  called with 1, 2, 3 and 4, and with 5 or 6 (a flag at `$FF1E3E` toggles between them). The sound table at
  `$1C6F98` (8 bytes per ID, sequence in the last word) starts 11-40, 50-65, 80-89 and 91-94. Of the 31 sequences
  nothing starts, 29 are empty, and 47 and 48 are half-second sounds (recorded in MAME from a patched copy).
- **Super Nintendo.** The music routine `$BDFD8F` unpacks one of four songs from the table at `$BDFDE3` and sends it
  to the sound chip. The game calls it with 0 (`$808076`), 1 and 3 (`$80857B`, `$808576`) and 2 (`$8AE992`).

## Super Nintendo: code coverage and sound samples

Three 90,000-frame Mesen 2 runs of random input on a pad and a multitap, for the US carts of NBA Jam and Tournament
Edition, logged every instruction and ROM byte read, and every sample the sound chip started (DSP key-on, with the
sample's directory slot and start address):

- **Code.** NBA Jam ran 61,503 of the 81,072 instructions `tools/disasm.py` traces (75.9%), Tournament Edition 55,719
  of 90,582 (61.5%). Each run used its own renamed copy of the ROM, since Mesen otherwise starts from the coverage
  file it keeps for that ROM name from earlier sessions. The unrun code in NBA Jam includes the ending screen
  (`$BFCA70`, which unpacks the "CONGRATULATIONS!" trophy at `$31:B025`) and the code for character IDs `$36` and
  up, the secret characters (`$B1FAB7`), which random input never types in; both were run separately below.
  Tournament Edition's largest unrun piece, `$81D926`, is bank `$81`'s copy of the per-player code; the same code is
  in banks `$82`, `$A6` and `$A7`, and parts of those copies ran.
  A fourth, 150,000-frame random run on a fresh copy of each cart adds 2,288 instructions to NBA Jam, for 63,791
  (78.7%), and 2,711 to Tournament Edition, for 58,430 (64.5%), before the ending runs below.
- **Text.** That run also logged every ROM byte read. The text neither cart read is the options screen and
  Tournament Edition's ending credits. On NBA Jam's Genesis cart every block of text has a pointer or a PC-relative
  reference at or just before it. So no leftover text turned up, though that check can't see an unused string
  stored right after a used one.
- **Genesis code coverage** (MAME, Rev 1). Two 90,000-frame random-input runs, the second pressing Start far more
  often so it gets past the title menus into games, ran 18,920 of the 26,467 instructions found by tracing from the
  vectors and from every place that ran (71.5%). The trace only follows direct jumps and calls, so the true share
  is lower.
- **Genesis samples.** In this cart's GEMS driver a digital note n plays sample (n − 48) mod 96: that way every
  sample the random runs read in full belongs to some sequence, while taking n as the sample number leaves 20 with
  none. (Tournament Edition's driver uses n itself; see
  [te_consoles.md](te_consoles.md#checked-against-published-lists).) Every speech sample is played by some sequence.
  The leftovers are three short instrument hits: samples 37 and 39 (0.16 s each), used only by sequences 47 and 48,
  which nothing starts, and sample 64 (0.3 s), used by none.
- **No Genesis ending.** The only line about beating every team is the stats page's "YOU HAVE DEFEATED ALL 27 NBA
  TEAMS!" (`$1FCC41` in Rev 1); there's no congratulations text in the cart.
- **The Sega CD has an ending the Genesis lacks.** `QUARTER.BIN` is loaded at `$E000` at each quarter break. After
  the last quarter, `$F69E`-`$F6FA` checks the four player slots: a slot whose record has beaten 27 teams (`$814C`-
  `$8152`, counted by `$15F60` from the record's bitmask) and whose word at `$826A`-`$8270` is 26 calls `$11CB6`.
  That shows a trophy under "CONGRATULATIONS!" and scrolls the text at `$12010`: "YOU HAVE DEFEATED ALL 27 NBA
  TEAMS! YOU ARE AN NBA JAM GRAND CHAMPION! PLAY ON FOR AN EVEN GREATER CHALLENGE.", then "DEVELOPED BY TEAM IGUANA"
  and joke credits ("ACCLAIM WHITE TEAM / WHY? / BECAUSE WE LIKE YOU", producer Dan Feinstein "BUBBLE BUBBLE TOIL
  AND TROUBLE", Brett Gow "YOU CAN NOT BEAT THE KING", thanks to Mark Turmell, Jamie Rivett, Sal Divita "AND THE
  WHOLE WILLIAMS TEAM"). A grainy video of NBA footage behind star-shaped wipes follows (`ENDVID.VID`),
  then GAME OVER. Seen in BizHawk (Genesis Plus GX, US BIOS): with the clock set to
  three seconds in the fourth quarter (`$8296` quarter, `$8350` minutes, `$834E` seconds) and the counting routine
  patched to return 27 once `QUARTER.BIN` loaded, the ending ran in full. Apart from the device-error text (no
  direct reference; the Genesis copy is described above), every block of text in `FRONT.BIN` and `QUARTER.BIN` has
  a pointer or a PC-relative reference.
- **Sega CD sounds and code coverage.** In `GAME.BIN` sounds are played by number through `$26EC8`, which reads an
  8-byte entry from the table at `$DD48` (61 entries). An entry either loads a sample from the bank at `$B231A` into
  the PCM chip, plays one already loaded, passes a command to the main CPU, or does nothing (22 entries start with
  `$FF` and are silent, though the game still asks for several of them). Code names about 40 of the numbers directly; more come from a sound command in the animation
  scripts and from tables. Three 54,000-frame MAME runs with random input (one of which reached real games) played
  27 numbers, so this isn't enough play to call any sound unused. The same runs ran 5,735 of the 8,810
  instructions found by tracing `FRONT.BIN` from every place that ran (65.1%) and 10,758 of 14,991 in `GAME.BIN`
  (71.8%). Two more runs held the clock at 0:03 so each quarter ended within seconds (through halftime and over a
  dozen overtimes), which ran `QUARTER.BIN`, missed above: 3,185 of 6,865 traced instructions (46.4%). That count
  comes from a rewritten tracer that gives `GAME.BIN` 75.3% for the first three runs, so it reads a few points above the
  older figures.
- **Sega CD quarter sound banks.** The bank at `$B231A` isn't part of `GAME.BIN`: before each quarter the loader at
  `$69C6` patches the digit in "Q1S4.BIN" to the quarter (`$8296` & 3, plus 1) and reads that file over it. Each of
  the four files holds eight samples (a table of 32-bit offset and 16-bit length, then 4-bit PCM, two samples a
  byte, each nibble shifted up into the RF5C164's sign-magnitude format). `Q1S4.BIN` and `Q3S4.BIN` are identical, as
  are `Q2S4.BIN` and `Q4S4.BIN`, and the two pairs differ in samples 5 and 7: sample 5 is "Monster jam!" in odd
  quarters and "The turnover!" in even ones (sound 23 plays it). The others include "Wide open!" (sound 20),
  "Stolen!" (21) and "The rebound!" (29). Each sound entry sets its own playback rate (its fifth and sixth bytes go
  to the frequency register, about 6,100 to 15,200 Hz); Whisper names these lines clearly at or near those rates,
  but not sample 7 in either bank, sample 1 or sample 2. Heard by ear, sample 1 is "At the buzzer!", sample 2 is "Yes!" (it sounds like "No!" when played too slowly),
  and sample 7 is "Jams it in!" in odd quarters and "Oh my!" in even ones (Whisper's readings drifted with the rate,
  from "record scratch" for sample 1 to a swear for the even sample 7). Sound 10 plays sample 1 at about 6,980 Hz
  when the word at `$834E` is zero (`$27286`); sound 18 plays sample 2 at about 15,210 Hz after a shot (`$27162` and
  `$271B8`); sound 13 plays sample 7 at about 8,500 Hz, queued through `$AABC` and then played only when the low two
  bits of `$AB80` are zero, so one time in four (`$270DA`). The rate is the entry's fifth and sixth bytes (negated
  when negative) × 32,552 / 2,048.
- **Ending.** The game state word at `$1665` picks the main loop's handler; state `$35` is the ending. The game
  sets it after the results screen (`$8AD656`) when a player's count of beaten teams (`$0AB4`-`$0ABA`) first
  reaches 27. Writing `$35` there from the title screen plays the whole ending: the trophy with "CONGRATULATIONS!
  ALL 27 NBA TEAMS YOU ARE AN NBA JAM GRAND CHAMPION PLAY ON FOR AN EVEN GREATER CHALLENGE!" scrolling up beside
  it, then a fade-out (states `$36` and `$37`) that sets `$1665` to `$FFFF` to leave the loop. That ran 291 more
  instructions, 76.2% in all. The ending code sends no sound command, and no sample started while it played.
- **Tournament Edition's ending.** The same check (a player's beaten-team count first reaching 27, `$80829E`-`$808306`)
  sets `$14CB`, and the next pass through `$808118` runs the ending (`$8983B7`). Forcing `$14CB` to 1 there plays it:
  the trophy beside scrolling text, "YOU HAVE DEFEATED ALL 27 NBA TEAMS! YOU ARE THE NEW NBA JAM TOURNAMENT EDITION
  GRAND CHAMPION! YOU ARE AN INCREDIBLE PLAYER AND ONE OF THE BEST NBA JAM STARS OF ALL TIME! HOWEVER THIS IS AN
  ACCLAIM GAME! WHICH MEANS THAT THERE IS YET A GREATER CHALLENGE AWAITING YOU . . . PLAY ON . . . THANK YOU FOR
  PLAYING NBA JAM TOURNAMENT EDITION!" Then come credits over the court, with photos on the hanging screen:
  "DEVELOPED BY TEAM IGUANA" and the Acclaim staff, most with a joke quote (text at `$89:8DAE`):
  producer Dan Feinstein, associate producer Asif Chaudhri, the support team, QA, special thanks, Williams'
  "MARK, PAUL, SAL, JAMIE AND THE ENTIRE WILLIAMS TEAM" ("QUICK GIMME A QUARTER") and Greg Lassen of NBA
  Properties ("WHAT PART OF 'NO' DON'T YOU UNDERSTAND?"). None of the random runs reached it. It ran 539 more
  instructions (62.1% in all); its music uses only samples the random runs had already played.
- **Secret characters' heads.** At tip-off, `$80A013` calls `$B1FAAF`, which checks the two character slots at
  `$1CD9` and `$1CDB` (`$8A838B` clears them to `$FFFF`). For an ID of `$36` or more it loads that
  character's head from the table at `$97:E5DC` (`$B1FAB7`). Writing the 12 IDs into those slots before a game
  starts puts each one on court with their own head and name: Turmell, Weasel, Moon, P Funk, Clinton, Gore, Scruff,
  Di Vita, Air Dog, Rivett, Kabuki and Chow-Chow. Entered for real, `MJT` with Start + R held on the T sets `$1CD9`
  to `$36`; team select and Tonight's Match-Up then show Turmell's photo, and he plays with his own head.
- **Samples.** In NBA Jam the directory at `$1F00` holds two sets (slots 0-25 and 0-8) and the speech slots 47-51.
  One sample was never started: slot 8 of the 26-entry set, `$3F77`, 90 BRR blocks (a 0.09-second one-shot), which
  sits between slot 7's end and slot 9's start, so it's a real entry, not a stray pointer. Played back, it sounds like
  a dribble. It isn't a copy of any sample the runs played, none of the short sounds the game started sounds like
  a dribble, and the ending doesn't play it either, so it may be a dribble sound the game never uses. Every real
  sample the runs loaded into Tournament Edition's directory (`$2300`) was started.

## Super Nintendo: packed graphics

The original Super Nintendo NBA Jam packs most of its graphics with its own scheme, unpacked by `$29:F3F0` (US Rev 1).
`tools/iguana_unpack.py` is a port of it: a block starts with a word N; at block + N are the unpacked size, a bit
count and a partial byte of bits, and the bit stream runs backwards from there, interleaved with raw literal bytes.
Flags pick literal runs or matches (lengths and offsets from a four-entry table at `$29:F678`), and the output is
built from its end. Checked against the game: the court block (`$158000`, 31,584 bytes) unpacks to exactly what
Mesen shows in WRAM at `$7F1000` before it goes to VRAM, and the other five blocks the attract mode unpacks end their
streams at the right place. A block whose bit count is 0 reads its first flag from the stream like any other.

A scan of the cart for blocks that unpack cleanly finds 24 (552,172 bytes), and the code has exactly 24 calls to the
unpacker, one for each. A Mesen log of the calls through attract mode and a random-input game (chained savestates)
reached 22 of them. The other two are the ending: `$31:B025` is the full-screen "CONGRATULATIONS!" trophy (8 bpp,
with its tile map at +`A7C4`) and `$03:CEAE` is drawn over it. `$29:8DC0` is 16 frames of digitised dunk footage for
the halftime report's TV wall. So no packed block is unused.

Tiles inside the blocks were checked too. A Mesen script logged every unpack, every DMA into VRAM (source, size,
VRAM address; through `$420B` in banks `$00` and `$80`) and every tile the BG maps and sprite table pointed to on
screen, over 12 chained runs of attract mode and random-input games. Replaying the log gives each VRAM byte's origin,
so each block byte that reached the screen is known. Results:
- 15 blocks reach VRAM by DMA, and 12 of them are shown in full (the 8 bpp title screens keep their 32 × 28 map after
  the tiles, which isn't tile data).
- `958000` (59% shown) is the record screens' set, and its unshown part is the large chiselled font: letters the
  captions don't use.
- `8BD666` (87%) leaves out the part at the front of the block that doesn't decode as tiles, probably map or table
  data.
- `BDA60A` (45%) doesn't decode as graphics in any tile format.
- The ending's two blocks weren't reached. `918000`, `94F30D`, `AEFC46`, `BFAECA` and `BFC376` never go to VRAM by DMA,
  so the game reworks them first and this method can't follow them.

No unused graphics turned up.

The scorer's-table ads are in the court tile set (`$838020`, file `0x18020`): the NBA and JAM boards and nothing else,
so the original has no spare ads like Tournament Edition's.
