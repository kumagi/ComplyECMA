/*---
description: jint TypedArrayIntegerConversionTests::FromCharCodeWrapsModulo2To16
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval([-1, 1e20, -1e20, 2 ** 53 + 65, -65535.5, 65601.9, NaN, Infinity].map(c => String.fromCharCode(c).charCodeAt(0)).join(','), "65535,0,0,64,1,65,0,0");

;__ce.end(undefined);
