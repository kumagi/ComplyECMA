/*---
description: lumen tests::lexical_substatement
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
if(true) var v = 5; v
;
if(true) function f(){return 1}; checkEval(f(), "1");
if(true){ let b=2; } checkEval('ok', "ok");
for(let i=0;i<2;i++){} checkEval('ok', "ok");

;__ce.end(undefined);
