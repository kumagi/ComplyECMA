/*---
description: rhino harmony/math/math-cosh.js
info: source=rhino-jstests license=MPL-2.0 rev=d83cecf
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
assertEquals(Math.cosh(NaN), NaN);
assertEquals(Math.cosh(0), 1);
assertEquals(Math.cosh(-0), 1);
assertEquals(Math.cosh(Infinity), Infinity);
assertEquals(Math.cosh(-Infinity), Infinity);
assertEquals(Math.cosh(0.5), 1.1276259652063807);
assertEquals(Math.cosh(1e-20), 1);
assertEquals(Math.cosh(20), 242582597.70489514);
assertEquals(Math.cosh(711), Infinity);
assertEquals(Math.cosh(-711), Infinity);

"success";

;__ce.end(undefined);
