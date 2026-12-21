/*---
description: lumen tests::global_object_sync
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function f(){return 5}; globalThis.hasOwnProperty('f')+','+globalThis.f()
;
var x=10; checkEval(globalThis.hasOwnProperty('x')+','+globalThis.x, "true,10");
var x=1; x=2; checkEval(globalThis.x, "2");
globalThis.y=7; checkEval(y, "7");
let z=1; checkEval(globalThis.hasOwnProperty('z'), "false");
var a; globalThis.a=3; checkEval(a, "3");
typeof globalThis.Object
;
var undefined; checkEval(typeof undefined, "undefined");

;__ce.end(undefined);
