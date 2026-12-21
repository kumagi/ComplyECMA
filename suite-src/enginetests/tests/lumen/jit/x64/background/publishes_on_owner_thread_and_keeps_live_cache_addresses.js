/*---
description: lumen jit::x64::background::tests::publishes_on_owner_thread_and_keeps_live_cache_addresses
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function hot(o){o.x+=1;o.x+=1;o.x+=1;o.x+=1;o.x+=1;o.x+=1;o.x+=1;o.x+=1;o.x+=1;o.x+=1;o.x+=1;o.x+=1;o.x+=1;o.x+=1;o.x+=1;o.x+=1;o.x+=1;o.x+=1;o.x+=1;o.x+=1;o.x+=1;o.x+=1;o.x+=1;o.x+=1;o.x+=1;o.x+=1;o.x+=1;o.x+=1;o.x+=1;o.x+=1;o.x+=1;o.x+=1;o.x+=1;o.x+=1;o.x+=1;o.x+=1;o.x+=1;o.x+=1;o.x+=1;o.x+=1;o.x+=1;o.x+=1;o.x+=1;o.x+=1;o.x+=1;o.x+=1;o.x+=1;o.x+=1;o.x+=1;o.x+=1; return Math.sqrt(o.x);} hot({x:14})
;
checkEval(hot({x:14}), "8");
checkEval(hot({x:14}), "8");
checkEval(hot({x:14}), "8");
checkEval(hot({x:14}), "8");
checkEval(hot({x:14}), "8");
checkEval(hot({x:14}), "8");
checkEval(hot({x:14}), "8");
checkEval(hot({x:14}), "8");
checkEval(hot({x:14}), "8");
checkEval(hot({x:14}), "8");
checkEval(hot({x:14}), "8");
checkEval(hot({x:14}), "8");
checkEval(hot({x:14}), "8");
checkEval(hot({x:14}), "8");
checkEval(hot({x:14}), "8");
checkEval(hot({x:14}), "8");
checkEval(hot({other:1,x:14}), "8");
checkEval(hot({x:14}), "8");

;__ce.end(undefined);
