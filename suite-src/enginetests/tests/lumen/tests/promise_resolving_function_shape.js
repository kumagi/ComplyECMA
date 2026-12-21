/*---
description: lumen tests::promise_resolving_function_shape
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var o; new Promise((res,rej)=>{o=[res.length,rej.length,res.name,rej.name];}); checkEval(o.join('|'), "1|1||");

;__ce.end(undefined);
