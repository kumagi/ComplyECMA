/*---
description: otto math::TestMath_max
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(Math.max(-11, -1, 0, 1, 2, 3, 11), "11");

;__ce.end(undefined);
