/*---
description: brimstone language/expression/object/property_throws_does_not_clobber_dest.js
info: source=brimstone license=MIT rev=
includes: [t262-assert.js]
flags: [noStrict]
---*/

function throws() {
  throw new Error();
}

function test() {
  var x = 1;
  try {
    x = { prop: throws() };
  } catch {}

  // Register is not clobbered by object value
  assert.sameValue(x, 1);
}

test();