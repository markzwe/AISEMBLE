# music-data

Static JSON files that power the AISEMBLE Harmony Engine.
The engine is fully deterministic — no AI is used to generate harmony.

---

## Files

| File | What it stores | Entries |
|---|---|---|
| `keys.json` | Scale notes + diatonic chord map per key | 24 keys |
| `chords.json` | Notes, quality, difficulty per chord symbol | 59 chords |
| `harmony_rules.json` | Scoring rules — intervals, voice leading, substitutions | 9 rule blocks |
| `styles.json` | Style flags that filter what the engine suggests | 7 styles |

---

## keys.json

Tells the engine which chords belong in a given key and what the scale notes are.

**Shape:**
```json
{
  "G Major": {
    "scale": ["G","A","B","C","D","E","F#"],
    "diatonicChords": {
      "I":    "G",
      "ii":   "Am",
      "iii":  "Bm",
      "IV":   "C",
      "V":    "D",
      "vi":   "Em",
      "vii°": "F#dim"
    }
  }
}
```

**Fields:**

| Field | Description |
|---|---|
| `scale` | The 7 ordered notes of the key |
| `diatonicChords` | Roman numeral → chord symbol. Major keys use `I ii iii IV V vi vii°`. Minor keys use `i ii° III iv v VI VII`. |

**Coverage:** 12 major keys + 12 natural minor keys = 24 total.

---

## chords.json

A flat lookup table. Given any chord symbol, returns its notes, quality, and difficulty.

**Shape:**
```json
{
  "G":  { "quality": "major",      "notes": ["G","B","D"],      "difficulty": 2 },
  "Bm": { "quality": "minor",      "notes": ["B","D","F#"],     "difficulty": 3 },
  "F":  { "quality": "major",      "notes": ["F","A","C"],      "difficulty": 4 },
  "G7": { "quality": "dominant7",  "notes": ["G","B","D","F"],  "difficulty": 2 }
}
```

**Fields:**

| Field | Type | Description |
|---|---|---|
| `quality` | string | `major`, `minor`, `diminished`, `major7`, `dominant7`, or `minor7` |
| `notes` | string[] | The chord tones, root first |
| `difficulty` | 1–5 | How hard the chord is to play on guitar |

**Difficulty scale:**

| Value | Meaning |
|---|---|
| 1 | Beginner — open chord, 1–2 fingers (E, Em) |
| 2 | Easy — common open chord, 2–3 fingers (G, C, Am, D) |
| 3 | Intermediate — partial barre or stretch (Bm, F#m, B7) |
| 4 | Advanced — full barre or higher frets (F, B, Ab, Db) |
| 5 | Expert — complex shape or unusual position (A#m) |

**Coverage:** Every chord symbol referenced in `keys.json`, plus common 7th chords used by styles.

---

## harmony_rules.json

The engine's scoring rule book. Each block is independently loadable.

**Rule blocks:**

| Block | What it does |
|---|---|
| `parallelHarmony` | Defines intervals (3rd, 6th, 5th…) and their score bonuses |
| `contraryMotion` | Bonus when Player 2 moves opposite to Player 1 |
| `obliqueMotion` | Bonus when Player 2 holds a pedal tone |
| `diatonicSubstitutions` | Allows I↔vi, IV↔ii, V↔vii° swaps with score bonuses |
| `voiceLeadingRules` | Bonuses for smooth movement, penalties for parallel 5ths/octaves |
| `registerSeparation` | Bonus when Player 2 is in a clearly different register |
| `tonicStrengthMatrix` | Stability and tension score per Roman numeral function |
| `borrowedChordRules` | Which styles allow borrowed chords (bVII, bIII, etc.) |
| `cadencePreference` | Bonus for Player 2 mirroring strong cadential motion |

---

## styles.json

Simple boolean/string flags. When a user selects a style, the engine checks these
flags to filter and weight its suggestions.

**Shape:**
```json
{
  "pop":  { "preferOpenChords": true,  "preferThirds": true,  "preferSixths": true,
            "allowBarre": false, "allowMaj7": false, "allowDominant7": false, "allowBorrowed": false },

  "jazz": { "preferOpenChords": false, "preferThirds": true,  "preferSixths": true,
            "allowBarre": true,  "allowMaj7": true,  "allowDominant7": true,  "allowBorrowed": true  }
}
```

**Fields:**

| Field | Type | What it controls |
|---|---|---|
| `preferOpenChords` | boolean | Engine favours voicings with difficulty ≤ 2 |
| `preferThirds` | boolean | Prioritise harmony a diatonic 3rd above Player 1 |
| `preferSixths` | boolean | Prioritise harmony a diatonic 6th above Player 1 |
| `allowBarre` | boolean | Include difficulty 3–4 barre chord suggestions |
| `allowMaj7` | boolean | Allow major 7th chord suggestions |
| `allowDominant7` | boolean | Allow dominant 7th chord suggestions |
| `allowBorrowed` | boolean | Allow borrowed chords from the parallel minor/mode |

**Style profiles:**

| Style | Character |
|---|---|
| `pop` | Open chords, 3rds and 6ths, no borrowed chords |
| `folk` | Open chords, 6ths, fingerpicking-friendly |
| `blues` | Barre OK, dominant 7ths, borrowed chords allowed |
| `jazz` | Full access — maj7, dom7, barre, borrowed |
| `classical` | 3rds and 6ths only, no barre, strictly diatonic |
| `rock` | Barre OK, borrowed OK, no 7ths |
| `country` | Open chords, 3rds and 6ths, dominant 7ths OK |

---

## How the files connect

```
Player 1 selects key + chord + style
         │
         ▼
   keys.json         ← which chords are diatonic to this key?
         │
         ▼
   chords.json       ← what notes are in each candidate chord?
         │
         ▼
   harmony_rules.json ← score every candidate by music theory
         │
         ▼
   styles.json       ← filter and adjust scores by style flags
         │
         ▼
   Top 3 suggestions → Player 2
```

---

## Extending the data

**New key** — add one entry to `keys.json` with `scale` and `diatonicChords`.
Make sure every chord symbol in `diatonicChords` exists in `chords.json`.

**New chord** — add one entry to `chords.json` with `quality`, `notes`, and `difficulty`.

**New style** — copy any existing entry in `styles.json` and flip the flags to match
the new style's character.
