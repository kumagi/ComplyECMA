/*---
description: lumen tests::async_functions
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
async function f(){ return 5; } checkEval(typeof f().then, "function");

;__ce.end(undefined);
