/*---
description: rhino harmony/math/math-random.js
info: source=rhino-jstests license=MPL-2.0 rev=d83cecf
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
for (var i = 0; i < 1000; i++) {
  var r = Math.random();
  assertEquals(typeof r, "number");
  assertTrue(r >= 0 && r < 1);
}

"success";

;__ce.end(undefined);
