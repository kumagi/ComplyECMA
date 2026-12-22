/*---
description: jillclimb object_environment::inherited_exclusions_4
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("let o = { x: 1, [Symbol.unscopables]: { x: true } };\nwith (o) typeof x === \"undefined\" && delete x && o.x === 1;\n"), "true");

;__ce.end(undefined);
