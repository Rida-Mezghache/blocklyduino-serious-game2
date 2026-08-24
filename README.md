# BlocklyDuino Serious Game - Smart in the Dark

A level-based Arduino learning game built on **BlocklyDuino v2**, designed for integration into gamified educational platforms like **GDevelop**.

> **Why a v2 rewrite?** The previous version of this game was built on the old Blockly v1 core, which lost drag-and-drop support after recent Chromium browser updates. This version is rebuilt on [BlocklyDuino v2](https://github.com/BlocklyDuino/BlocklyDuino/tree/v2), restoring full drag-and-drop on all current browsers while keeping every pedagogical feature of the original.

**Repository:** [Rida-Mezghache/blocklyduino-serious-game2](https://github.com/Rida-Mezghache/blocklyduino-serious-game2) - **Play online:** [blocklyduino-sitd.netlify.app](https://blocklyduino-sitd.netlify.app/level/index.html?level=1)

## Play Online

-   [Level 1 - Basic Output](https://blocklyduino-sitd.netlify.app/level/index.html?level=1)
-   [Level 2 - Analog Input & Conditional Logic](https://blocklyduino-sitd.netlify.app/level/index.html?level=2)
-   [Level 3 - Digital Input & Servos](https://blocklyduino-sitd.netlify.app/level/index.html?level=3)
-   [Level 4 - Combining Inputs & Nested Logic](https://blocklyduino-sitd.netlify.app/level/index.html?level=4)

Levels are selected with a URL query parameter: `level/index.html?level=N` (defaults to 1).

## Features

-   **4 progressive levels**, each with its own toolbox so learners only see the blocks relevant to the current task
-   **Pre-defined workspace layouts** that give some levels a structured starting point
-   **Documentation panel** with an accordion view of every block available in the level, including Arduino code examples
-   **Help modal** with step-by-step hints, shown automatically on level load
-   **Visual notifications** for correct / incorrect feedback
-   **GDevelop bridge** via the `postMessage` API (code transfer, click analytics, bi-directional feedback)

## Level Breakdown

| Level | Focus | Toolbox Blocks | Objective |
| ----- | ----- | -------------- | --------- |
| 1 | Basic output | Digital Write | Light up the LED on pin 13 |
| 2 | Analog input + logic | If/Else, Compare, Analog Read, Digital Write, High/Low, Number, Variables | Read a temperature sensor, compare it to a threshold, control an output |
| 3 | Digital input + servo | Level 2 blocks + Digital Read + Servo Move/Read | Detect motion with a PIR sensor and drive a servo |
| 4 | Nested conditions | All previous inputs, Number, Variables | Combine light and motion sensors to control several outputs |

Each level ships with tailored documentation and hints defined in `level/levels-config.js`.

## Running Locally

Any static file server works. From the project root:

```bash
python -m http.server 8123
```

Then open:

```
http://127.0.0.1:8123/level/index.html?level=1
```

Note: this build is browser-only; the Electron/arduino-cli upload features of upstream BlocklyDuino v2 are intentionally not used here.

## GDevelop Integration

The iframe communicates with its parent window through three message types:

| Direction | Type | Payload |
| --------- | ---- | ------- |
| Game -> GDevelop | `blocklyCode` | `{ type, code }` - generated Arduino sketch, sent by the "Upload to Arduino" button |
| Game -> GDevelop | `clickCount` | `{ type, clicks }` - total click count, updated on every click |
| GDevelop -> Game | `blocklyFeedback` | `{ type, message }` - displayed as a notification ("Correct!" triggers the success style) |

Best practice: create one unified `message` listener per scene at "At the beginning of the scene", store values in scene-scoped variables (e.g. `BlocklyCode1`, `ClickCount1`), and remove the listener before changing scenes to avoid cross-level conflicts.

For code validation, compare against an expected solution on the GDevelop side (e.g. strip whitespace from both strings before comparing).

## Credits

### Built on

-   [BlocklyDuino v2](https://github.com/BlocklyDuino/BlocklyDuino/tree/v2) by Sebastien CANET ([@scanet2016](https://github.com/scanet2016)) and contributors - Blockly core integration, Arduino block set and generators
-   [Blockly](https://github.com/google/blockly) by Google
-   Original [BlocklyDuino](https://github.com/BlocklyDuino/BlocklyDuino) by Fred Lin ([@gasolin](https://github.com/gasolin))

### Serious Game Authors

**Hatem Merabtine** ([@HATEMMerabtine](https://github.com/HATEMMerabtine))
Developer of the level-based learning environment and the GDevelop integration.

**Dr. Rida Mezghache** ([@Rida-Mezghache](https://github.com/Rida-Mezghache))
Project Lead & Maintainer - conceptual design, pedagogical direction, and supervision of the v1 original and this v2 migration.

## License

This project inherits the licenses of its upstream bases: BSD-3-Clause for BlocklyDuino v2 components and Apache License 2.0 for the original BlocklyDuino work.
