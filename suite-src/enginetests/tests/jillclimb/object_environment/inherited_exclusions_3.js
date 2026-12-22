/*---
description: jillclimb object_environment::inherited_exclusions_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("let values = 12;\nwith ([]) values === 12 && typeof push === \"function\";\n"), "true");

;__ce.end(undefined);
