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
