/*---
description: lumen tests::set_returns_boolean
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var o={get x(){return 1}}; Reflect.set(o,'x',2)
;
checkEval(Reflect.set(new Proxy(new Proxy(/x/g,{}),{}),'global',true), "false");
var o={a:1}; checkEval(Reflect.set(new Proxy(o,{}),'a',2), "true");
Object.freeze({}); var o=Object.freeze({b:1}); checkEval(Reflect.set(o,'b',9), "false");
checkEval((0, eval)("'use strict'; var o={get x(){}}; try{o.x=1;'no'}catch(e){e.constructor.name}"), "TypeError");

;__ce.end(undefined);
