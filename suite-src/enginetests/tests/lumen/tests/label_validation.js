/*---
description: lumen tests::label_validation
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var s=0; outer: for(var i=0;i<3;i++){ for(var j=0;j<3;j++){ if(j==1) continue outer; s++; } } s
;
a: { break a; } checkEval('ok', "ok");
function f(){ l: for(;;) break l; return 1 } checkEval(f(), "1");
x: 1; x: 2; checkEval('ok', "ok");

;__ce.end(undefined);
