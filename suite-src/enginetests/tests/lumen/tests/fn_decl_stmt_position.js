/*---
description: lumen tests::fn_decl_stmt_position
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
{ function f(){return 5} } f()
;
if(true){ function g(){return 7} } checkEval(g(), "7");

;__ce.end(undefined);
