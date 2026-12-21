/*---
description: lumen tests::gc_keeps_reachable_cycles
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var o={}; o.self=o; var a=[o]; o.a=a; for(var i=0;i<250000;i++){var t={};t.t=t;} checkEval(o.a[0].self===o, "true");

;__ce.end(undefined);
