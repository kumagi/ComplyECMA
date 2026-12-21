/*---
description: rhino harmony/math/math-tanh.js
info: source=rhino-jstests license=MPL-2.0 rev=d83cecf
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
assertEquals(Math.tanh(NaN), NaN);
assertEquals(Math.tanh(0), 0);
assertEquals(Math.tanh(-0), -0);
assertEquals(Math.tanh(Infinity), 1);
assertEquals(Math.tanh(-Infinity), -1);
assertEquals(Math.tanh(1), 0.7615941559557649);
assertEquals(Math.tanh(-1), -0.7615941559557649);
assertEquals(Math.tanh(0.5), 0.46211715726000974);
assertEquals(Math.tanh(1e-20), 1e-20);
assertEquals(Math.tanh(-1e-20), -1e-20);
assertEquals(Math.tanh(10), 0.9999999958776927);
assertEquals(Math.tanh(20), 1);
assertEquals(Math.tanh(40), 1);

"success";

;__ce.end(undefined);
