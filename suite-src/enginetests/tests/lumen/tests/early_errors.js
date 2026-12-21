/*---
description: lumen tests::early_errors
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function f(){return 7} f()
;
var s=0; for(var i=0;i<3;i++){ if(i==1) continue; s+=i; } checkEval(s, "2");
switch(1){case 1: break; default:} checkEval('ok', "ok");
outer: for(;;){ break outer; } checkEval('ok', "ok");
const y=5; checkEval(y, "5");

;__ce.end(undefined);
