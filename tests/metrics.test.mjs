import assert from "node:assert/strict";

const IDLE_MS = 5000;
function wpm(correctChars, activeMs) {
  if (activeMs < 500) return 0;
  return (correctChars / 5) / (activeMs / 60000);
}
function accuracy(keystrokes, errors) {
  if (!keystrokes) return 100;
  return Math.max(0, 100 * (keystrokes - errors) / keystrokes);
}
function addActive(activeMs, lastTick, now, idleMs = IDLE_MS) {
  if (!lastTick) return activeMs;
  const dt = now - lastTick;
  if (dt > idleMs) return activeMs;
  return activeMs + Math.max(0, dt);
}

// 25 correct chars in 30s = 10 WPM
assert.equal(Math.round(wpm(25, 30000) * 10) / 10, 10);

// accuracy counts corrected errors
assert.equal(accuracy(10, 2), 80);

// idle gap over 5s is ignored
assert.equal(addActive(1000, 1000, 1000 + 6000), 1000);
assert.equal(addActive(1000, 1000, 1000 + 400), 1400);

console.log("metrics tests passed");
