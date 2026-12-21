/*---
description: lumen tests::gc_reclaims_cycles
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var k=0; for (var i=0;i<300000;i++){ var o={}; var a=[o]; o.self=o; o.a=a; k++; } checkEval(k, "300000");

;__ce.end(undefined);
