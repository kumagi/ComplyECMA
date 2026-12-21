/*---
description: lumen tests::eval_new_target_and_super_property
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var t; (function(){ t = eval('new.target'); })(); checkEval(typeof t, "undefined");

;__ce.end(undefined);
