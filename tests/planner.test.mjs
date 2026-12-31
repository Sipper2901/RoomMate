import test from "node:test";
import assert from "node:assert/strict";
import * as mod from "../src/planner.js";

test("RoomMate · planner", () => {
assert.equal(mod.comfort(null,null,null),null);
assert.equal(mod.comfort(21,50,1200),67);
assert.equal(mod.comfort(25,null,null),0);
});

test("RoomMate · lokale forslag", () => {
assert.equal(mod.climateAction(null,null,null,false),"");
assert.equal(mod.climateAction(16,25,1200,true),"check");
assert.equal(mod.climateAction(26,45,700,false),"shade");
assert.equal(mod.climateAction(16,null,null,true),"window");
});

test("Demoen bruger separate eksempler uden forbindelse til hjemmet", () => {
  const one=mod.example(true), two=mod.example(false);
  assert.equal(one.sample,true);
  const h=one._hass||one._h;
  assert.equal(h.callWS,undefined);
  assert.equal(h.connection,undefined);
  assert.notEqual(h.states,(two._hass||two._h).states);
});
