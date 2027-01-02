# Clatterfox

A playful offline touch-typing trainer that lives in a single HTML file.

> **Made with AI:** This project was vibe coded: Travis Finnemore directed the features and design, and the code was written with an AI assistant (Grok Bot).

## Download, use, and fork

Anyone is welcome to download Clatterfox. On GitHub, click the green **Code** button, then **Download ZIP**. You can also save `index.html` and open it in a browser; it works offline.

You can play it online at https://tw0123456789101.github.io/TypinPrcticeDony/.

You can fork this repository and make your own version under the MIT license. Please keep the credits in [CREDITS.md](CREDITS.md) and the [licenses/](licenses/) folder, because the bundled media and fonts carry their own licenses.

**Live site:** https://tw0123456789101.github.io/TypinPrcticeDony/

![Clatterfox practice screen](docs/screenshot.png)

## Features

- **Adaptive practice:** unlocks keys one at a time and focuses on the letters you are slowest at. A skill slider and letter picker in Settings let experienced typists start with more letters, or with every letter already available.
- **Measured speed and accuracy:** WPM uses correct characters and active typing time; accuracy counts every mistake, including ones you later correct.
- **Many practice texts:** real words in English, Spanish, French, German, Portuguese, or Italian, public-domain book excerpts, open-source code, themed word lists, one-hand drills, phonetic pseudo-words, or your own text.
- **Typing tests** with a result history.
- **Progress tracking:** speed and accuracy charts, a daily goal, and per-key stats.
- **On-screen keyboard** with finger colors, a speed heatmap, and layouts for US and UK QWERTY, German QWERTZ, French AZERTY, Spanish, Latin American, Nordic, Dvorak, Colemak, Colemak-DH, and Workman.
- **Sounds:** synthesized and recorded keyboard packs, plus error sounds ranging from a soft thud to a sad trombone.
- **MIDI music** that follows your typing speed. Music and the dancing buddy are off on a fresh profile. Gymnopédie No. 1 is the selected song when music is turned on.
- **Keystroke sounds** on by default with the built-in Pentatonic Scale pack. A fresh profile also uses the Coffeehouse Espresso theme, a 30-word lesson, and a 50 WPM target.
- **Interface language:** Settings can switch the menus, settings, help headings, game-mode story, and terminal tutorial among English, Spanish, French, German, Portuguese, and Italian. Those translations were machine/AI-produced. English is the default.
- **Accessibility:** Settings opens with an Accessibility section for a dyslexia-friendly OpenDyslexic font, reduced motion, and stronger high contrast. Reduced motion follows the computer’s reduce-motion setting until you change it. An Accessibility button stays visible so these options can be reached without opening Settings.
- **Themes:** 35 color themes plus custom colors.
- **Focus Mode:** a distraction-free view with 20 editor and terminal looks.
- **ClatterfoxOS Terminal:** a pretend Linux terminal full of commands and easter eggs, plus an optional Learn the terminal tutorial.
- **Optional Game Mode** with levels, unlocks, and a Lantern Path story with events and boss typing challenges.
- **Custom uploads** for text, fonts, sounds, MIDI, and dancers.

## Use it offline

1. Download `index.html` (or download this repository as a ZIP and unzip it).
2. Open `index.html` in your browser.

No install and no internet connection are needed. Your progress is saved in that browser. Use **Export Progress** on the Profile page to back it up.

## Speed and accuracy

Timing starts on the first keystroke. A word is five characters, including spaces.

- **WPM** = (correct characters / 5) / minutes of active typing time.
- **Accuracy** = correct keystrokes / total keystrokes. A mistake still counts after you correct it. Backspace is not an extra error.
- **Raw WPM** on typing tests uses every typed character, including mistakes.
- Pauses longer than 5 seconds are left out of Practice WPM and word-count tests. Timed tests still use the clock.

The same formulas are explained in the app Help tab.

## Credits and licenses

All third-party credits are shown inside the app under **Settings → Sources, Licenses & Attribution**, which is also linked from the Help tab. The same list is in [CREDITS.md](CREDITS.md).

Bundled third-party assets keep their own licenses, as listed in CREDITS.md. These include:

- CC0 and Public Domain
- Creative Commons Attribution (CC BY 3.0 and 4.0)
- Creative Commons Attribution-ShareAlike (CC BY-SA 2.5 and 3.0)
- MIT and Apache License 2.0
- SIL Open Font License 1.1
- GNU GPL 2.0 and GNU GPL 3.0
- Python Software Foundation License 2.0
- The sl license

Full license texts are in the [licenses/](licenses/) folder. [LICENSE-AUDIT.md](LICENSE-AUDIT.md) explains what was changed before release.

Clatterfox's own code is released under the [MIT License](LICENSE).
