/*---
description: jillclimb vm_dynamic::generator_constructor
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let G = (function*() {}).constructor;
let f = G("x", "return x + (yield eval(\"x\"))");
let iter = f(5);
checkEval(f.name === "anonymous" && f.length === 1 && iter.next().value === 5, "true");


;__ce.end(undefined);
