/*---
description: rhino harmony/math/math-sign.js
info: source=rhino-jstests license=MPL-2.0 rev=d83cecf
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
assertEquals(Math.sign(NaN), NaN);
assertEquals(Math.sign(0), 0);
assertEquals(Math.sign(-0), -0);
assertEquals(Math.sign(Infinity), 1);
assertEquals(Math.sign(-Infinity), -1);
assertEquals(Math.sign(5), 1);
assertEquals(Math.sign(-5), -1);
assertEquals(Math.sign(0.5), 1);
assertEquals(Math.sign(-0.5), -1);
assertEquals(Math.sign(Number.MIN_VALUE), 1);
assertEquals(Math.sign(-Number.MIN_VALUE), -1);
assertEquals(Math.sign(Number.MAX_VALUE), 1);
assertEquals(Math.sign(-Number.MAX_VALUE), -1);

"success";

;__ce.end(undefined);
