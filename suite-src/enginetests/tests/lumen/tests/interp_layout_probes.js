/*---
description: lumen tests::interp_layout_probes
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(evalText("function f(a){ return a + 1; } for (var i = 0; i < 64; i++) f(i);"), "64");

;__ce.end(undefined);
