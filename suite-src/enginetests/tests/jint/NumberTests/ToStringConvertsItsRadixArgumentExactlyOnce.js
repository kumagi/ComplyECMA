/*---
description: jint NumberTests::ToStringConvertsItsRadixArgumentExactlyOnce
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var calls = 0; var radix = { valueOf: function () { calls++; return 16; } };
;
checkEval((-255).toString(radix), "-ff");

;__ce.end(undefined);
