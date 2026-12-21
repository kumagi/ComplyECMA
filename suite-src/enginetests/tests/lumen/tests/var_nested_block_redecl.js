/*---
description: lumen tests::var_nested_block_redecl
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
{ let x=1; (function(){ var x=2; return x; }); x }
;
checkEval((0, eval)("{ let a=1; { var b=2; } a }"), "1");

;__ce.end(undefined);
