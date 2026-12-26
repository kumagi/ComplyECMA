/*---
description: brimstone language/expression/update/assign_hazard.js
info: source=brimstone license=MIT rev=
includes: [t262-assert.js]
flags: [noStrict]
---*/

function prefixIncHazard(param) {
  return param + (++param);
}

function prefixDecHazard(param) {
  return param + (--param);
}

function postfixIncHazard(param) {
  return param + (param++);
}

function postfixDecHazard(param) {
  return param + (param--);
}

assert.sameValue(prefixIncHazard(10), 21);
assert.sameValue(prefixDecHazard(10), 19);
assert.sameValue(postfixIncHazard(10), 20);
assert.sameValue(postfixDecHazard(10), 20);
