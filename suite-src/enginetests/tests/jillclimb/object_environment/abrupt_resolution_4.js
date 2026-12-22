/*---
description: jillclimb object_environment::abrupt_resolution_4
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "{get x(){throw marker}}");

;__ce.end(undefined);
