/*---
description: lumen tests::new_target_context
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function f(){ return typeof new.target } f()
;
var o={m(){return typeof new.target}}; checkEval(o.m(), "undefined");

;__ce.end(undefined);
