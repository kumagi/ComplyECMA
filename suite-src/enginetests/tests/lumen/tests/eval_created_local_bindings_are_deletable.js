/*---
description: lumen tests::eval_created_local_bindings_are_deletable
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
(function(){ eval('var x = 5;'); return delete x; })()
;
checkEval((function(){ var y = 5; return delete y; })(), "false");

;__ce.end(undefined);
