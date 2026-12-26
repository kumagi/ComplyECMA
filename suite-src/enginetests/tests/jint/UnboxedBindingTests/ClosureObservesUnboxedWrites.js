/*---
description: jint UnboxedBindingTests::ClosureObservesUnboxedWrites
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function f() { var s = 0.5; var get = function() { return s; }; s += 0.25; return get(); } checkEval(f(), "0.75");

;__ce.end(undefined);
