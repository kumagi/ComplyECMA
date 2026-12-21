/*---
description: lumen tests::new_target_not_leaked_into_nested_native_call
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function FACTORY(){ this.f = Function('a','return a'); } var o=new FACTORY(); typeof o.f.apply
;
function F(){ this.g = Function('a,b','return a+b'); } checkEval((new F()).g(2,3), "5");

;__ce.end(undefined);
