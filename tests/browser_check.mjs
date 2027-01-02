import puppeteer from "puppeteer-core";
import { pathToFileURL } from "node:url";
import path from "node:path";

const file = pathToFileURL(path.resolve("index.html")).href;
const errors = [];

const browser = await puppeteer.launch({
  executablePath: "/usr/bin/google-chrome",
  headless: "new",
  args: ["--no-sandbox", "--disable-gpu", "--autoplay-policy=no-user-gesture-required"]
});
const page = await browser.newPage();
page.on("pageerror", (e) => errors.push(String(e)));
page.on("console", (msg) => {
  if (msg.type() === "error") errors.push(msg.text());
});

await page.goto(file, { waitUntil: "domcontentloaded", timeout: 60000 });
await page.evaluate(() => { try { localStorage.clear(); } catch (e) {} });
await page.reload({ waitUntil: "domcontentloaded", timeout: 60000 });
await page.waitForFunction(() => window.ClatterfoxApp && window.ClatterfoxMetrics && window.ClatterfoxAdventure);

const defaults = await page.evaluate(() => window.ClatterfoxApp.getState().settings);
if (defaults.sound !== true) throw new Error("sound should be on by default");
if (defaults.soundProfile !== "synth-pentatonic") throw new Error("default pack should be Pentatonic Scale");
if (defaults.midiEnabled !== false) throw new Error("MIDI should be off by default");
if (defaults.midiDancerEnabled !== false) throw new Error("dancing buddy should be off by default");
if (defaults.theme !== "espresso") throw new Error("theme should be Coffeehouse Espresso");
if (defaults.showKeyboard !== true || defaults.fingerColors !== true || defaults.heatmap !== true) throw new Error("keyboard overlays should be on");
if (defaults.lessonLength !== 30) throw new Error("lesson length should be 30");
if (defaults.targetWpm !== 50) throw new Error("target speed should be 50");
if (defaults.uiLang !== "en" || defaults.practiceLang !== "en") throw new Error("language should default to English");
if (defaults.midiSong !== "pd-gymnopedie") throw new Error("default song should be Gymnopedie");
if (defaults.midiSync !== "wpm") throw new Error("WPM sync should be default");
if (defaults.skillLevel !== 0) throw new Error("skill should start at beginner");
if (defaults.dyslexiaFont !== false) throw new Error("dyslexia font should be off by default");
if (defaults.strongContrast !== false) throw new Error("stronger high contrast should be off by default");
if (defaults.reducedMotion !== "auto") throw new Error("reduced motion should follow the OS by default");

const gym = await page.evaluate(() => window.ClatterfoxMidi.inspectSong("pd-gymnopedie"));
if (!gym || gym.baseBpm !== 72) throw new Error("Gymnopedie base tempo should be 72, got " + (gym && gym.baseBpm));
if (!gym || gym.totalBeats < 200) throw new Error("Gymnopedie should be full length");
const packs = await page.evaluate(() => window.ClatterfoxSounds.recorded.map((p) => p.id));
for (const id of ["mv-mxred", "mv-mxbrown-abs", "mv-topre", "mv-oreo", "mv-crystal"]) {
  if (!packs.includes(id)) throw new Error("missing pack " + id);
}
if (packs.some((id) => id.startsWith("crunch-") || id.startsWith("wet-") || id.startsWith("kawaii-"))) throw new Error("removed packs still present");

const views = ["practice", "test", "profile", "terminal", "settings", "help"];
for (const v of views) {
  await page.evaluate((name) => window.ClatterfoxApp.showView(name), v);
  const active = await page.$eval("#view-" + v, (el) => el.classList.contains("active"));
  if (!active) throw new Error("view did not open: " + v);
}

await page.evaluate(() => window.ClatterfoxApp.showView("settings"));
const firstSettings = await page.$eval("#view-settings", (el) => el.firstElementChild && el.firstElementChild.id);
if (firstSettings !== "a11ySettings") throw new Error("Accessibility should be the first Settings section, got " + firstSettings);
async function setCheck(id, on) {
  await page.$eval("#" + id, (el, value) => {
    el.checked = value;
    el.dispatchEvent(new Event("change", { bubbles: true }));
  }, on);
}
await setCheck("sDyslexiaFont", true);
await setCheck("sStrongContrast", true);
await setCheck("sReducedMotion", true);
const a11yOn = await page.evaluate(() => ({
  dyslexia: document.documentElement.classList.contains("dyslexia-font"),
  contrast: document.documentElement.classList.contains("a11y-contrast"),
  motion: document.documentElement.classList.contains("reduce-motion"),
  font: getComputedStyle(document.body).fontFamily,
  text: getComputedStyle(document.documentElement).getPropertyValue("--text").trim(),
  bg: getComputedStyle(document.documentElement).getPropertyValue("--bg").trim(),
  settings: window.ClatterfoxApp.getState().settings
}));
if (!a11yOn.dyslexia || !/OpenDyslexic/i.test(a11yOn.font)) throw new Error("dyslexia font did not apply");
if (!a11yOn.contrast || a11yOn.text !== "#ffffff" || a11yOn.bg !== "#000000") throw new Error("stronger contrast did not apply");
if (!a11yOn.motion || a11yOn.settings.reducedMotion !== "on") throw new Error("reduced motion override failed");
await setCheck("sDyslexiaFont", false);
await setCheck("sStrongContrast", false);
await page.$eval("#sReducedMotionAuto", (el) => el.click());
const restored = await page.evaluate(() => window.ClatterfoxApp.getState().settings);
if (restored.dyslexiaFont || restored.strongContrast || restored.reducedMotion !== "auto") {
  throw new Error("accessibility defaults were not restored after the toggle check");
}
for (const level of [0, 1, 2, 3, 4]) {
  await page.$eval("#sSkill", (el, lv) => {
    el.value = String(lv);
    el.dispatchEvent(new Event("input", { bubbles: true }));
  }, level);
  const st = await page.evaluate(() => window.ClatterfoxApp.getState());
  if (level === 0 && st.unlockedCount < 6) throw new Error("beginner unlocked too few");
  if (level === 1 && st.unlockedCount < 13) throw new Error("intermediate unlocked too few");
  if (level >= 2 && st.unlockedCount < 26) throw new Error("all letters not unlocked at level " + level);
  if (level >= 2 && !st.settings.capitals) throw new Error("capitals should turn on");
  if (level >= 3 && !st.settings.punctuation) throw new Error("punctuation should turn on");
}

await page.click("#sManualLetters");
await page.waitForSelector("#letterPicker:not([hidden])");
await page.click("#btnLettersAll");
const manual = await page.evaluate(() => window.ClatterfoxApp.getState().unlockedCount);
if (manual < 26) throw new Error("manual unlock all failed");

await page.evaluate(() => {
  const box = document.getElementById("sGameMode");
  box.checked = true;
  box.dispatchEvent(new Event("change", { bubbles: true }));
  window.ClatterfoxApp.showView("practice");
});
await page.waitForFunction(() => {
  const p = document.getElementById("adventurePanel");
  return p && !p.hidden;
});
const adv = await page.$eval("#adventureTitle", (el) => el.textContent);
if (!adv) throw new Error("adventure title missing");

await page.evaluate(() => {
  const box = document.getElementById("sLearnTerminal");
  box.checked = true;
  box.dispatchEvent(new Event("change", { bubbles: true }));
  window.ClatterfoxApp.showView("terminal");
});
await page.waitForFunction(() => {
  const p = document.getElementById("termTutor");
  return p && !p.hidden;
});
await page.waitForSelector(".tm-input");
await page.click(".tm-input");
await page.type(".tm-input", "pwd");
await page.keyboard.press("Enter");
await page.waitForFunction(() => window.ClatterfoxTutorial && window.ClatterfoxTutorial.state().step >= 1);
const tutor = await page.$eval("#tutorTitle", (el) => el.textContent);
if (!tutor) throw new Error("tutorial title missing");

const metrics = await page.evaluate(() => ({
  wpm: window.ClatterfoxMetrics.wpm(25, 30000),
  acc: window.ClatterfoxMetrics.accuracy(10, 2),
  idle: window.ClatterfoxMetrics.addActive(1000, 1000, 8000)
}));
if (Math.round(metrics.wpm) !== 10) throw new Error("wpm formula mismatch");
if (metrics.acc !== 80) throw new Error("accuracy formula mismatch");
if (metrics.idle !== 1000) throw new Error("idle pause not ignored");

await page.evaluate(() => window.ClatterfoxApp.showView("settings"));
await page.select("#sLayout", "qwertz");
const zLabel = await page.$eval('#keyboard .kb-key[data-phys="y"]', (el) => el.dataset.char);
if (zLabel !== "z") throw new Error("QWERTZ should put z on the qwerty y key, got " + zLabel);
await page.select("#sUiLang", "es");
const nav = await page.$eval('.nav-btn[data-view="practice"] span[data-i18n="practice"]', (el) => el.textContent);
if (nav !== "Práctica") throw new Error("Spanish UI label missing: " + nav);
await page.select("#sPracticeLang", "es");
await page.evaluate(() => window.ClatterfoxApp.showView("practice"));
const lesson = await page.evaluate(() => window.ClatterfoxApp.getState().lessonText);
if (!lesson) throw new Error("practice lesson missing after language change");

if (errors.length) throw new Error("console errors:\n" + errors.join("\n"));
console.log("browser checks passed");
await browser.close();
