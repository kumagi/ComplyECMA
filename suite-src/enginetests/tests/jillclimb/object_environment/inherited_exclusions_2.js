/*---
description: jillclimb object_environment::inherited_exclusions_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("let o = { x: 7, [Symbol.unscopables]: true };\nwith (o) x === 7;\n"), "true");

;__ce.end(undefined);
