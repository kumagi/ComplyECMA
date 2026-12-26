/*---
description: jint TypedArrayDefinePropertyTests::AnExplicitUndefinedValueIsAValueAndIsConverted
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var ta = new Int32Array(2);
ta[0] = 7;
Object.defineProperty(ta, 0, { value: undefined });
;
checkEval(ta[0], "0");

;__ce.end(undefined);
