import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

const code = fs.readFileSync(new URL("../src/view.js", import.meta.url), "utf8");
const body = code.match(/ {2}async keepAwake\(\) \{.*\n([\s\S]*?)\n {2}\}\n/)[1];
const make = (nav) => new Function("document", "navigator", `return async function () {${body}}`)({ hidden: false }, nav);

test("skærmen holdes kun tændt, så længe visningen er der", async () => {
  const locks = [];
  let go;
  const nav = { wakeLock: { request: () => new Promise((done) => (go = () => { const l = { on: true, addEventListener() {}, release: async () => (l.on = false) }; locks.push(l); done(l); })) } };
  const keep = make(nav);
  const view = { wall: true, isConnected: true };
  const first = keep.call(view);
  await keep.call(view); // spørger ikke igen, mens der ventes på svar
  view.isConnected = false; // lukket imens
  go();
  await first;
  assert.equal(locks.length, 1);
  assert.equal(locks[0].on, false);
  assert.equal(view.lock, undefined);
  view.isConnected = true;
  const again = keep.call(view);
  go();
  await again;
  assert.equal(view.lock, locks[1]);
  assert.equal(locks[1].on, true);
});
