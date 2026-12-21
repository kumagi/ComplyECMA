/*---
description: lumen tests::new_target_basics
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var t; function F(){ t = new.target; } new F(); t === F
;
var t='x'; function F(){ t = new.target; } F(); t
;
function A(){} function B(){} var o=Reflect.construct(A,[],B); checkEval(Object.getPrototypeOf(o)===B.prototype, "true");

;__ce.end(undefined);
