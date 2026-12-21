/*---
description: rhino harmony/math/math-min.js
info: source=rhino-jstests license=MPL-2.0 rev=d83cecf
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
assertEquals(Math.min(), Infinity);
assertEquals(Math.min(1, 2), 1);
assertEquals(Math.min(2, 1), 1);
assertEquals(Math.min(-0, 0), -0);
assertEquals(Math.min(0, -0), -0);
assertEquals(Math.min(NaN, 1), NaN);
assertEquals(Math.min(1, NaN), NaN);
assertEquals(Math.min(Infinity), Infinity);
assertEquals(Math.min(Infinity, -Infinity), -Infinity);
assertEquals(Math.min(1, 2, 3), 1);
assertEquals(Math.min(-1, -2), -2);

"success";

;__ce.end(undefined);
