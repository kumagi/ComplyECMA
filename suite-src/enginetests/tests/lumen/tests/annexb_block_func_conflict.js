/*---
description: lumen tests::annexb_block_func_conflict
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
{ let f = 1; { function f(){} } } typeof f
;
{ function g(){return 5} } typeof g
;
{ { function h(){return 1} } } checkEval(h(), "1");

;__ce.end(undefined);
