# License Audit

Every bundled third-party asset was checked against its original source before release (December 28, 2026). The final list of assets is in [CREDITS.md](CREDITS.md) and inside the app under Settings → Sources, Licenses & Attribution.

- **OK:** the license allows redistribution and the required credit was already present.
- **FIX:** attribution or a license notice was added or corrected.
- **REMOVE:** taken out because no license allowing redistribution could be verified.

## Removed (REMOVE)

| Asset | Why it was removed |
|---|---|
| "Oh My God" Vine sound effect (keyboard pack) | Taken from a YouTube upload with no license. |
| Crowd "Booo!" audio (Soundgoats) | Conflicting license tags and unclear origin. Replaced by Nox_Sound's CC0 recording. |
| Bulgaria national anthem MIDI | Composer listed as the file's author and the source was a private intranet, so the sequencer could not be verified. |
| Barbados national anthem MIDI | Unknown author; uploaded from freemidi.org despite a CC0 tag. |
| Keyboard packs NK Creams, Tealios V2, Trust GXT | Match community packs labeled "Personal use" with no redistribution license. |
| Keyboard packs Akko Lavenders, Kailh Box White, Razer Green | Third-party community recordings with no clear license. |
| Keyboard packs Osu and Hitmarker | Appear to come from video games; origin could not be verified. |
| Keyboard packs Click, Beep, Pop, Typewriter, Rubber Keys | No identifiable original author or recording source. |
| Error sounds Damage and Missed Punch | No identifiable original author or recording source. |
| Previous word-frequency selection | The ordering came from a Google web corpus list intended for educational and personal use. |
| Monokai Pro Focus theme colors | Commercial paid theme. Replaced by the classic MIT-licensed VS Code Monokai palette. |
| Party Parrot and Nyan Cat terminal animations | Recreated recognizable characters. Replaced by the original `discofox` and `rocket`. |

## Fixed (FIX)

- **Keyboard sounds:** four verified CC0 Freesound packs (Click, Pop, Typewriter, 1986 DOS Mechanical Keyboard) replace removed ones. The five Cherry MX packs are now credited to Mechvibes (Hai Nguyen) under CC BY 4.0.
- **Error sounds:** the two remaining Monkeytype tones name their author, W0LFB0MB, and include the GPL-3.0 text.
- **MIDI:** Moonlight Sonata is CC BY-SA 2.5 and Invention No. 1 is CC BY-SA 3.0 at Mutopia, not public domain. Ogive No. 1 now credits David Cooke. Other MIDI credits gained the requested names or notices.
- **Sprites and other sounds:** missing requested attributions were added. The Warped Caves sprite is CC0, and one snow sound now uses its creator's CC BY 4.0 license.
- **Fonts:** all nine embedded fonts, including the previously missing Victor Mono, now carry copyright notices and the SIL OFL 1.1 text.
- **Words:** a new set of 5,982 ENABLE1 words was chosen using a CC BY 3.0 frequency ranking. The one-hand lists were rebuilt to match.
- **Code samples:** copyright notices and the GPL-2.0 and PSF license texts were added, and the Apollo code credits its digitization.
- **Terminal art:** cowsay and sl now carry their credits and license notices.
- **Color schemes:** named palettes now credit their projects and include the license texts.

## Notes

Some anthems are hosted on Wikimedia Commons under country-specific public-domain tags; those tags are noted in the credits. Bundled assets licensed under GPL-2.0, GPL-3.0, and CC BY-SA remain under those licenses. The CC BY 4.0 license text for the Mechvibes keyboard packs is in licenses/CC-BY-4.0.txt.

## Status of every kept asset

| Asset | Category | Status | Change |
|---|---|---|---|
| Pop City | Modern & Open-Source MIDIs | OK |  |
| Quantum 2 | Modern & Open-Source MIDIs | OK |  |
| Xenon Phoenix | Modern & Open-Source MIDIs | OK |  |
| Fun Is Infinite at AGM | Modern & Open-Source MIDIs | OK |  |
| RPG Town | Modern & Open-Source MIDIs | OK |  |
| The Big Dancefloor | Modern & Open-Source MIDIs | OK |  |
| Everything Is Groovy | Modern & Open-Source MIDIs | OK |  |
| Elevate | Modern & Open-Source MIDIs | OK |  |
| Cliff Road Chill | Modern & Open-Source MIDIs | OK |  |
| Korobeiniki | Classics (Public Domain & Open Licensed) | OK |  |
| The Entertainer | Classics (Public Domain & Open Licensed) | OK |  |
| Maple Leaf Rag | Classics (Public Domain & Open Licensed) | OK |  |
| Für Elise | Classics (Public Domain & Open Licensed) | OK |  |
| Turkish March | Classics (Public Domain & Open Licensed) | OK |  |
| Moonlight Sonata | Classics (Public Domain & Open Licensed) | FIX | Corrected from Public Domain to CC BY-SA 2.5 |
| Invention No. 1 | Classics (Public Domain & Open Licensed) | FIX | Corrected from Public Domain to CC BY-SA 3.0 |
| Minuet in G | Classics (Public Domain & Open Licensed) | OK |  |
| Gymnopédie No. 1 | Classics (Public Domain & Open Licensed) | FIX | Replaced the eight-bar Wikimedia MIDI with the full Mutopia Project public-domain MIDI by Evin Robertson |
| Ogive No. 1 | Classics (Public Domain & Open Licensed) | FIX | Sequencer corrected to David Cooke |
| Mazurka Op. 6 No. 1 | Classics (Public Domain & Open Licensed) | OK |  |
| Scarborough Fair | Classics (Public Domain & Open Licensed) | OK |  |
| Yankee Doodle | Classics (Public Domain & Open Licensed) | OK |  |
| United States | National Anthems (Public Domain) | OK |  |
| France | National Anthems (Public Domain) | OK |  |
| Germany | National Anthems (Public Domain) | OK |  |
| Canada | National Anthems (Public Domain) | OK |  |
| Japan | National Anthems (Public Domain) | FIX | Commons license basis noted |
| Australia | National Anthems (Public Domain) | FIX | Commons license basis noted |
| Switzerland | National Anthems (Public Domain) | FIX | Commons license basis noted |
| Greece | National Anthems (Public Domain) | OK |  |
| Austria | National Anthems (Public Domain) | OK |  |
| Czechia | National Anthems (Public Domain) | OK |  |
| Ukraine | National Anthems (Public Domain) | OK |  |
| Israel | National Anthems (Public Domain) | OK |  |
| Croatia | National Anthems (Public Domain) | OK |  |
| Philippines | National Anthems (Public Domain) | OK |  |
| Malta | National Anthems (Public Domain) | OK |  |
| El Salvador | National Anthems (Public Domain) | OK |  |
| Andorra | National Anthems (Public Domain) | OK |  |
| Isle of Man | National Anthems (Public Domain) | OK |  |
| Sailors Battle - Midi Theme | Game, Battle & Chiptune MIDIs (Open Licensed) | OK |  |
| Vs. The Assault Quindecapod | Game, Battle & Chiptune MIDIs (Open Licensed) | FIX | Pack attribution added |
| Neon Flames | Game, Battle & Chiptune MIDIs (Open Licensed) | FIX | Requested credit name continuum.mid added |
| Baroque Chiptune 1 in C Major | Game, Battle & Chiptune MIDIs (Open Licensed) | OK |  |
| March of the Wizards | Game, Battle & Chiptune MIDIs (Open Licensed) | OK |  |
| Chrissy | Game, Battle & Chiptune MIDIs (Open Licensed) | FIX | Creator site added |
| In the Hall of the Mountain King | More Classical & Romantic Music (Open Licensed) | OK |  |
| Toccata and Fugue in D Minor | More Classical & Romantic Music (Open Licensed) | OK |  |
| Ode to Joy | More Classical & Romantic Music (Open Licensed) | OK |  |
| Prelude in C Major, BWV 846 | More Classical & Romantic Music (Open Licensed) | OK |  |
| Eine kleine Nachtmusik (1st movement) | More Classical & Romantic Music (Open Licensed) | OK |  |
| Minute Waltz | More Classical & Romantic Music (Open Licensed) | OK |  |
| Night on Bald Mountain | More Classical & Romantic Music (Open Licensed) | FIX | Typesetter Robert Clausecker added |
| March of the Dwarfs | More Classical & Romantic Music (Open Licensed) | OK |  |
| Greensleeves | More Ragtime, Folk & Marches (Public Domain) | OK |  |
| Solace | More Ragtime, Folk & Marches (Public Domain) | OK |  |
| Pineapple Rag | More Ragtime, Folk & Marches (Public Domain) | OK |  |
| March of the Wooden Soldiers | More Ragtime, Folk & Marches (Public Domain) | OK |  |
| The Stars and Stripes Forever | More Ragtime, Folk & Marches (Public Domain) | OK |  |
| The Liberty Bell March | More Ragtime, Folk & Marches (Public Domain) | OK |  |
| Disco Dancer | Animated Pixel-Art Sprites / Dancing Buddies | OK |  |
| Golden Mecha | Animated Pixel-Art Sprites / Dancing Buddies | OK |  |
| Cyberpunk Runner | Animated Pixel-Art Sprites / Dancing Buddies | OK |  |
| Gothic Vampire Hunter | Animated Pixel-Art Sprites / Dancing Buddies | OK |  |
| Hero Swordsman | Animated Pixel-Art Sprites / Dancing Buddies | OK |  |
| Crimson Wizard | Animated Pixel-Art Sprites / Dancing Buddies | OK |  |
| Skeleton Warrior | Animated Pixel-Art Sprites / Dancing Buddies | OK |  |
| Hell Beast | Animated Pixel-Art Sprites / Dancing Buddies | OK |  |
| Red Dragon | Animated Pixel-Art Sprites / Dancing Buddies | OK |  |
| Cool Penguin | Animated Pixel-Art Sprites / Dancing Buddies | OK |  |
| Party Rex | Animated Pixel-Art Sprites / Dancing Buddies | OK |  |
| Karate Cat | Animated Pixel-Art Sprites / Dancing Buddies | OK |  |
| Pirate Captain | Animated Pixel-Art Sprites / Dancing Buddies | OK |  |
| Wandering Samurai | Animated Pixel-Art Sprites / Dancing Buddies | OK |  |
| Astro Explorer | Animated Pixel-Art Sprites / Dancing Buddies | OK |  |
| Sunny Fox | Animated Pixel-Art Sprites / Dancing Buddies | OK |  |
| Ninja Frog | Animated Pixel-Art Sprites / Dancing Buddies | OK |  |
| Goblin Spearman | Animated Pixel-Art Sprites / Dancing Buddies | OK |  |
| Purple Witch | Animated Pixel-Art Sprites / Dancing Buddies | OK |  |
| Forest Archer | Animated Pixel-Art Sprites / Dancing Buddies | OK |  |
| Mighty Minotaur | Animated Pixel-Art Sprites / Dancing Buddies | OK |  |
| Silver Knight | Animated Pixel-Art Sprites / Dancing Buddies | OK |  |
| Skull Necromancer | Animated Pixel-Art Sprites / Dancing Buddies | OK |  |
| Space Marine Warpgal | Animated Pixel-Art Sprites / Dancing Buddies | OK |  |
| Sara the Spellcaster | Animated Pixel-Art Sprites / Dancing Buddies | OK |  |
| Elfia the Forest Elf | Animated Pixel-Art Sprites / Dancing Buddies | OK |  |
| Mavia the Blue Heroine | Animated Pixel-Art Sprites / Dancing Buddies | OK |  |
| Zenobia the Pink Heroine | Animated Pixel-Art Sprites / Dancing Buddies | OK |  |
| Sunny Blonde Chibi | Animated Pixel-Art Sprites / Dancing Buddies | OK |  |
| Ruby Magic Girl | Animated Pixel-Art Sprites / Dancing Buddies | OK |  |
| Mint Robe Sorceress | Animated Pixel-Art Sprites / Dancing Buddies | OK |  |
| Azure Fairy Princess | Animated Pixel-Art Sprites / Dancing Buddies | FIX | Requested attribution added |
| Royal Princess | Animated Pixel-Art Sprites / Dancing Buddies | FIX | Requested attribution added |
| Pink Ribbon Healer | Animated Pixel-Art Sprites / Dancing Buddies | FIX | Requested attribution added |
| Rosy Chibi Archer | Animated Pixel-Art Sprites / Dancing Buddies | OK |  |
| Sunny Chibi Mechanic | Animated Pixel-Art Sprites / Dancing Buddies | OK |  |
| Emerald Arcade Fighter | Animated Pixel-Art Sprites / Dancing Buddies | FIX | Requested attribution added |
| Armored Sci-Fi Fighter | Animated Pixel-Art Sprites / Dancing Buddies | OK |  |
| Crimson Street Brawler | Animated Pixel-Art Sprites / Dancing Buddies | OK |  |
| Magenta Space Hunter | Animated Pixel-Art Sprites / Dancing Buddies | FIX | Corrected from CC-BY 3.0 to CC0 |
| Pink Platform Runner | Animated Pixel-Art Sprites / Dancing Buddies | FIX | Requested attribution added |
| Star the Martial Artist | Animated Pixel-Art Sprites / Dancing Buddies | OK |  |
| Azure Kunoichi | Animated Pixel-Art Sprites / Dancing Buddies | OK |  |
| Violet Battle Mage | Animated Pixel-Art Sprites / Dancing Buddies | OK |  |
| Steel Valkyrie | Animated Pixel-Art Sprites / Dancing Buddies | OK |  |
| Click (recorded) | Recorded keyboard packs (9) | FIX | New verified CC0 replacement |
| Pop | Recorded keyboard packs (9) | FIX | New verified CC0 replacement |
| Typewriter (recorded) (Typewriter - single key - type 1) | Recorded keyboard packs (9) | FIX | New verified CC0 replacement |
| Typewriter (recorded) (Typewriter - single key - type 2) | Recorded keyboard packs (9) | FIX | New verified CC0 replacement |
| 1986 DOS Mechanical Keyboard | Recorded keyboard packs (9) | FIX | New verified CC0 replacement |
| Cherry MX Blue (ABS) | Recorded keyboard packs (9) | FIX | Re-credited to Mechvibes under CC BY 4.0 |
| Cherry MX Brown (PBT) | Recorded keyboard packs (9) | FIX | Re-credited to Mechvibes under CC BY 4.0 |
| Cherry MX Black (ABS) | Recorded keyboard packs (9) | FIX | Re-credited to Mechvibes under CC BY 4.0 |
| Cherry MX Black (PBT) | Recorded keyboard packs (9) | FIX | Re-credited to Mechvibes under CC BY 4.0 |
| Cherry MX Blue (PBT) | Recorded keyboard packs (9) | FIX | Re-credited to Mechvibes under CC BY 4.0 |
| Monkeytype Triangle (error2) | Recorded error sounds (2) | FIX | Original author credited; GPL-3.0 text added |
| Monkeytype Square (error3) | Recorded error sounds (2) | FIX | Original author credited; GPL-3.0 text added |
| Fart Sounds (Poot & Ripper Board) (small fart) | Funny / Meme Keystroke Sounds and Funny / Heckler Error Sounds | OK |  |
| Fart Sounds (Poot & Ripper Board) (Fart 3) | Funny / Meme Keystroke Sounds and Funny / Heckler Error Sounds | OK |  |
| Fart Sounds (Poot & Ripper Board) (Fart 6) | Funny / Meme Keystroke Sounds and Funny / Heckler Error Sounds | OK |  |
| Fart Sounds (Poot & Ripper Board) (Short, definite fart) | Funny / Meme Keystroke Sounds and Funny / Heckler Error Sounds | OK |  |
| Rubber Duck Squeaks | Funny / Meme Keystroke Sounds and Funny / Heckler Error Sounds | OK |  |
| Bubble Wrap Pop | Funny / Meme Keystroke Sounds and Funny / Heckler Error Sounds | OK |  |
| Clown Horn Honks (Clown_Horn) | Funny / Meme Keystroke Sounds and Funny / Heckler Error Sounds | OK |  |
| Clown Horn Honks (Clown Horn (Single Honk)) | Funny / Meme Keystroke Sounds and Funny / Heckler Error Sounds | OK |  |
| Clown Horn Honks (Honk! (Vintage Bicycle Horn)) | Funny / Meme Keystroke Sounds and Funny / Heckler Error Sounds | OK |  |
| Cartoon Spring Boing (Boing 2) | Funny / Meme Keystroke Sounds and Funny / Heckler Error Sounds | OK |  |
| Cartoon Spring Boing (Boing raw) | Funny / Meme Keystroke Sounds and Funny / Heckler Error Sounds | FIX | Upstream source added |
| Slide Whistle (Slide Whistle) | Funny / Meme Keystroke Sounds and Funny / Heckler Error Sounds | OK |  |
| Slide Whistle (FX swanee whistle up) | Funny / Meme Keystroke Sounds and Funny / Heckler Error Sounds | OK |  |
| Slide Whistle (FX swanee whistle down) | Funny / Meme Keystroke Sounds and Funny / Heckler Error Sounds | OK |  |
| Arcade Laser Pew-Pew (sfx_wpn_laser1) | Funny / Meme Keystroke Sounds and Funny / Heckler Error Sounds | OK |  |
| Arcade Laser Pew-Pew (sfx_wpn_laser2) | Funny / Meme Keystroke Sounds and Funny / Heckler Error Sounds | OK |  |
| Arcade Laser Pew-Pew (sfx_wpn_laser4) | Funny / Meme Keystroke Sounds and Funny / Heckler Error Sounds | OK |  |
| Bongo Drums (Bongo1) | Funny / Meme Keystroke Sounds and Funny / Heckler Error Sounds | OK |  |
| Bongo Drums (Bongo2) | Funny / Meme Keystroke Sounds and Funny / Heckler Error Sounds | OK |  |
| Bongo Drums (Bongo4) | Funny / Meme Keystroke Sounds and Funny / Heckler Error Sounds | OK |  |
| 8-Bit Arcade Coins (sfx_coin_single1) | Funny / Meme Keystroke Sounds and Funny / Heckler Error Sounds | OK |  |
| 8-Bit Arcade Coins (sfx_coin_single2) | Funny / Meme Keystroke Sounds and Funny / Heckler Error Sounds | OK |  |
| 8-Bit Arcade Coins (sfx_coin_single3) | Funny / Meme Keystroke Sounds and Funny / Heckler Error Sounds | OK |  |
| Frog Ribbits (Frog) | Funny / Meme Keystroke Sounds and Funny / Heckler Error Sounds | OK |  |
| Frog Ribbits (frog) | Funny / Meme Keystroke Sounds and Funny / Heckler Error Sounds | OK |  |
| Frog Ribbits (Frog croaking sound effect) | Funny / Meme Keystroke Sounds and Funny / Heckler Error Sounds | OK |  |
| Vintage Typewriter + Bell (typewriter1) | Funny / Meme Keystroke Sounds and Funny / Heckler Error Sounds | OK |  |
| Vintage Typewriter + Bell (typewriter2) | Funny / Meme Keystroke Sounds and Funny / Heckler Error Sounds | OK |  |
| Vintage Typewriter + Bell (typewriter3) | Funny / Meme Keystroke Sounds and Funny / Heckler Error Sounds | OK |  |
| Vintage Typewriter + Bell (406243 stubb typewriter-ding-near-mono) | Funny / Meme Keystroke Sounds and Funny / Heckler Error Sounds | OK |  |
| Sad Trombone (Wah-Wah-Waaah) | Funny / Meme Keystroke Sounds and Funny / Heckler Error Sounds | FIX | Upstream source added |
| Crowd "Booo!" | Funny / Meme Keystroke Sounds and Funny / Heckler Error Sounds | FIX | Audio replaced with a verified CC0 recording |
| Game Show Wrong Buzzer | Funny / Meme Keystroke Sounds and Funny / Heckler Error Sounds | OK |  |
| DJ Record Scratch | Funny / Meme Keystroke Sounds and Funny / Heckler Error Sounds | OK |  |
| Whoopee Cushion | Funny / Meme Keystroke Sounds and Funny / Heckler Error Sounds | OK |  |
| Cartoon Banana Slip | Funny / Meme Keystroke Sounds and Funny / Heckler Error Sounds | OK |  |
| Fail Foghorn | Funny / Meme Keystroke Sounds and Funny / Heckler Error Sounds | OK |  |
| Chips & Crackers Crunch (Various Chip Crunches) | Crunchy ASMR (Recorded Audio) | OK |  |
| Chips & Crackers Crunch (Bite potato chips) | Crunchy ASMR (Recorded Audio) | OK |  |
| Chips & Crackers Crunch (Eating a cracker (Mouth open)) | Crunchy ASMR (Recorded Audio) | OK |  |
| Autumn Leaves Crunch (Crunchy Footsteps On Leaves) | Crunchy ASMR (Recorded Audio) | OK |  |
| Autumn Leaves Crunch (Footsteps_Leaves_Stereo) | Crunchy ASMR (Recorded Audio) | OK |  |
| Autumn Leaves Crunch (CrunchingThroughLeaves) | Crunchy ASMR (Recorded Audio) | OK |  |
| Snapping Sticks & Twigs (few small branches snapping, close up, high frequency,H6) | Crunchy ASMR (Recorded Audio) | OK |  |
| Snapping Sticks & Twigs (twig snap) | Crunchy ASMR (Recorded Audio) | OK |  |
| Snapping Sticks & Twigs (branch breaking forest twig snap crunch) | Crunchy ASMR (Recorded Audio) | OK |  |
| Snapping Sticks & Twigs (Real Foley SFX: 20 recorded sounds) | Crunchy ASMR (Recorded Audio) | FIX | Requested attribution added |
| Snapping Sticks & Twigs (Dried branches) | Crunchy ASMR (Recorded Audio) | OK |  |
| Gravel & Snow Crunch (Walking on gravel (Gravity Sound)) | Crunchy ASMR (Recorded Audio) | FIX | Upstream source added |
| Gravel & Snow Crunch (Crunchy Snow Walking Sound Effect) | Crunchy ASMR (Recorded Audio) | FIX | License corrected to upstream CC BY 4.0 |
| Gravel & Snow Crunch (Walking on snow sound) | Crunchy ASMR (Recorded Audio) | OK |  |
| 8-Bit Hit / Hurt | Video Game Error Sounds (CC0 / CC-BY) | OK |  |
| Retro Game Over Sting | Video Game Error Sounds (CC0 / CC-BY) | FIX | Requested attribution added |
| Arcade Wrong Buzzer | Video Game Error Sounds (CC0 / CC-BY) | OK |  |
| RPG Shield Break / Miss | Video Game Error Sounds (CC0 / CC-BY) | OK |  |
| Retro Pixel Fall | Video Game Error Sounds (CC0 / CC-BY) | OK |  |
| Sci-Fi Computer Glitch | Video Game Error Sounds (CC0 / CC-BY) | OK |  |
| Boss Hit / Low HP Warning | Video Game Error Sounds (CC0 / CC-BY) | OK |  |
| Retro Lose Life | Video Game Error Sounds (CC0 / CC-BY) | OK |  |
| Wet Mud & Clay Squish (25 CC0 mud sfx) | Wet & Slappy ASMR (Recorded Audio) | OK |  |
| Wet Mud & Clay Squish (LIQImpt_clay soft slaps_Funky Audio_FASS) | Wet & Slappy ASMR (Recorded Audio) | OK |  |
| Wet Mud & Clay Squish (Mud Squelch Footsteps) | Wet & Slappy ASMR (Recorded Audio) | OK |  |
| Slime & Goo Splat (Gel Squelches) | Wet & Slappy ASMR (Recorded Audio) | OK |  |
| Slime & Goo Splat (squishing gel between hands) | Wet & Slappy ASMR (Recorded Audio) | OK |  |
| Slime & Goo Splat (Disgusting Slop) | Wet & Slappy ASMR (Recorded Audio) | OK |  |
| Wet Hand & Skin Slaps (Wet_Slaps) | Wet & Slappy ASMR (Recorded Audio) | OK |  |
| Wet Hand & Skin Slaps (Slaps) | Wet & Slappy ASMR (Recorded Audio) | OK |  |
| Wet Hand & Skin Slaps (Touching Wet Skin) | Wet & Slappy ASMR (Recorded Audio) | OK |  |
| Wet Hand & Skin Slaps (Super Foley Pack) | Wet & Slappy ASMR (Recorded Audio) | OK |  |
| Puddle Splash & Wet Squelch (puddlewalk) | Wet & Slappy ASMR (Recorded Audio) | OK |  |
| Puddle Splash & Wet Squelch (Fast Wet Footsteps in Small Shower Cabin) | Wet & Slappy ASMR (Recorded Audio) | OK |  |
| Puddle Splash & Wet Squelch (squelching) | Wet & Slappy ASMR (Recorded Audio) | OK |  |
| Anime Kawaii Voice Blips (Keystroke clip 1 (120 ms): Nya) | Anime & Kawaii (Recorded Audio) | OK |  |
| Anime Kawaii Voice Blips (Keystroke clip 2 (150 ms): "Nya!" Cute Anime Neko (Cat Girl) Voice Sound Effect [Voiced By DarkNightPrincess]) | Anime & Kawaii (Recorded Audio) | OK |  |
| Anime Kawaii Voice Blips (Keystroke clip 3 (140 ms): japanese - yay!) | Anime & Kawaii (Recorded Audio) | OK |  |
| Anime Kawaii Voice Blips (Keystroke clip 4 (110 ms): giggle10) | Anime & Kawaii (Recorded Audio) | OK |  |
| Anime Kawaii Voice Blips (Keystroke clip 5 (90 ms): cutie laugh) | Anime & Kawaii (Recorded Audio) | OK |  |
| Anime Kawaii Voice Blips (Keystroke clip 6 (160 ms): Cute Anime Girl "Wow" Sound Effect) | Anime & Kawaii (Recorded Audio) | OK |  |
| Anime Kawaii Voice Blips (Keystroke clip 7 (130 ms): hai/yes 2) | Anime & Kawaii (Recorded Audio) | OK |  |
| Anime Kawaii Voice Blips (Keystroke clip 8 (145 ms): hello!) | Anime & Kawaii (Recorded Audio) | OK |  |
| Anime Kawaii Voice Blips (Space/Enter/Backspace clip 1 (230 ms): yatta) | Anime & Kawaii (Recorded Audio) | OK |  |
| Anime Kawaii Voice Blips (Space/Enter/Backspace clip 2 (210 ms): japanese - cute2) | Anime & Kawaii (Recorded Audio) | OK |  |
| Magical Girl Sparkle & Chimes (Keystroke clip 1 (100 ms): cartoon_wink_magic_sparkle) | Anime & Kawaii (Recorded Audio) | OK |  |
| Magical Girl Sparkle & Chimes (Keystroke clip 2 (120 ms): Magic Wand Glitter) | Anime & Kawaii (Recorded Audio) | OK |  |
| Magical Girl Sparkle & Chimes (Keystroke clip 3 (110 ms): Music box note) | Anime & Kawaii (Recorded Audio) | OK |  |
| Magical Girl Sparkle & Chimes (Keystroke clip 4 (80 ms): Small Bell #2) | Anime & Kawaii (Recorded Audio) | OK |  |
| Magical Girl Sparkle & Chimes (Keystroke clip 5 (130 ms): Crystal Twinkle) | Anime & Kawaii (Recorded Audio) | OK |  |
| Magical Girl Sparkle & Chimes (Keystroke clip 6 (125 ms): Magic Spell Fairy Dust) | Anime & Kawaii (Recorded Audio) | OK |  |
| Magical Girl Sparkle & Chimes (Keystroke clip 7 (115 ms): cf_FX_batch_jingle_glock_N--kloing) | Anime & Kawaii (Recorded Audio) | OK |  |
| Magical Girl Sparkle & Chimes (Keystroke clip 8 (90 ms): Magic mallet) | Anime & Kawaii (Recorded Audio) | OK |  |
| Magical Girl Sparkle & Chimes (Space/Enter/Backspace clip 1 (190 ms): Magic mallet) | Anime & Kawaii (Recorded Audio) | OK |  |
| Magical Girl Sparkle & Chimes (Space/Enter/Backspace clip 2 (200 ms): Crystal Twinkle) | Anime & Kawaii (Recorded Audio) | OK |  |
| Magical Girl Sparkle & Chimes (Space/Enter/Backspace clip 2 (200 ms): Music box note) | Anime & Kawaii (Recorded Audio) | OK |  |
| ENABLE1 word list | Word List, Public-Domain Books & Open-Source Code | FIX | Selection rebuilt from ENABLE1 |
| Word frequency ranking | Word List, Public-Domain Books & Open-Source Code | FIX | New CC BY 3.0 ranking source |
| The Adventures of Sherlock Holmes | Public-domain books | OK |  |
| Alice's Adventures in Wonderland | Public-domain books | OK |  |
| Pride and Prejudice | Public-domain books | OK |  |
| Moby-Dick | Public-domain books | OK |  |
| Frankenstein | Public-domain books | OK |  |
| The Time Machine | Public-domain books | OK |  |
| Treasure Island | Public-domain books | OK |  |
| Dracula (Project Gutenberg) | Public-domain books | OK |  |
| The Art of War | Public-domain books | OK |  |
| Meditations | Public-domain books | OK |  |
| Twenty Thousand Leagues Under the Seas | Public-domain books | OK |  |
| The Great Gatsby | Public-domain books | OK |  |
| NASA Apollo 11 AGC | Open-source code | FIX | Copyright or provenance notice added |
| Quake III Arena | Open-source code | FIX | Copyright or provenance notice added |
| DOOM | Open-source code | FIX | Copyright or provenance notice added |
| SQLite | Open-source code | OK |  |
| CPython | Open-source code | FIX | Copyright or provenance notice added |
| Linux Kernel | Open-source code | FIX | Copyright or provenance notice added |
| Horror scream1 | Jumpscare Audio | OK |  |
| Female high-pitched scream SFX | Jumpscare Audio | OK |  |
| 80 CC0 creature SFX (scream_01.ogg) | Jumpscare Audio | OK |  |
| Scary High-pitched Ghost | Jumpscare Audio | OK |  |
| JetBrains Mono | Fonts | FIX | Attribution and license notice added |
| Fira Code | Fonts | FIX | Attribution and license notice added |
| IBM Plex Mono | Fonts | FIX | Attribution and license notice added |
| VT323 | Fonts | FIX | Attribution and license notice added |
| Courier Prime | Fonts | FIX | Attribution and license notice added |
| Space Mono | Fonts | FIX | Attribution and license notice added |
| DM Mono | Fonts | FIX | Attribution and license notice added |
| Crimson Text | Fonts | FIX | Attribution and license notice added |
| Victor Mono | Fonts | FIX | Attribution and license notice added |
| cowsay cow and Tux | Terminal ASCII Art | FIX | Attribution and license notice added |
| sl steam locomotive | Terminal ASCII Art | FIX | Attribution and license notice added |
| Dracula (Color palette inspiration) | Color Schemes | FIX | Attribution and license notice added |
| Nord | Color Schemes | FIX | Attribution and license notice added |
| Gruvbox | Color Schemes | FIX | Attribution and license notice added |
| Catppuccin | Color Schemes | FIX | Attribution and license notice added |
| Tokyo Night | Color Schemes | FIX | Attribution and license notice added |
| Solarized | Color Schemes | FIX | Attribution and license notice added |
| One Dark Pro | Color Schemes | FIX | Attribution and license notice added |
| Synthwave '84 | Color Schemes | FIX | Attribution and license notice added |
| Rosé Pine | Color Schemes | FIX | Attribution and license notice added |
| Everforest | Color Schemes | FIX | Attribution and license notice added |
| Ayu Mirage | Color Schemes | FIX | Attribution and license notice added |
| Night Owl | Color Schemes | FIX | Attribution and license notice added |
| VS Code Dark+ and classic Monokai | Color Schemes | FIX | Attribution and license notice added |
| GitHub Dark Dimmed | Color Schemes | FIX | Attribution and license notice added |
| JetBrains Darcula | Color Schemes | FIX | Attribution and license notice added |
| Alacritty | Color Schemes | FIX | Attribution and license notice added |
| Windows PowerShell blue | Color Schemes | FIX | Attribution and license notice added |
| Serika Dark | Color Schemes | FIX | Attribution and license notice added |
| Ubuntu terminal purple | Color Schemes | FIX | Attribution and license notice added |
