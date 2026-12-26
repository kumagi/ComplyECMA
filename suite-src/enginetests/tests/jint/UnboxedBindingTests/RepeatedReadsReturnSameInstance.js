/*---
description: jint UnboxedBindingTests::RepeatedReadsReturnSameInstance
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function f() { var s = 0.5; s += 0.25; var a = s; var b = s; return a === b; } checkEval(f(), "true");

;__ce.end(undefined);
