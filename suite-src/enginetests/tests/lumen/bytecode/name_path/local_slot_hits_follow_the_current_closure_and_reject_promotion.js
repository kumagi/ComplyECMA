/*---
description: lumen bytecode::name_path::tests::local_slot_hits_follow_the_current_closure_and_reject_promotion
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function make(x){return function(){return x}} var a=make(1), b=make(2); a(); checkEval(b(), "2");

;__ce.end(undefined);
