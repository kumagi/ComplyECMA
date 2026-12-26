/*---
description: jint TypedArrayDefinePropertyTests::ADescriptorWithAValueStillWritesTheElement
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var ta = new Int32Array(2);
var result = Object.defineProperty(ta, 0, { value: 18 });
;
checkEval(result === ta, "true");
checkEval(ta[0], "18");

;__ce.end(undefined);
