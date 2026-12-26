/*---
description: jint TypedArrayDefinePropertyTests::AnAccessorDescriptorIsRejectedBeforeTheValueStep
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var ta = new Int32Array(2);
ta[0] = 7;
var accessorRejected = Reflect.defineProperty(ta, 0, { get: function () { return 1; }, configurable: true });
;
checkEval(accessorRejected, "false");
checkEval(ta[0], "7");

;__ce.end(undefined);
