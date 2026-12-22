/*---
description: jillclimb object_environment::captured_object
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let x = 4, o = { x: 7 }, f;
with (o) f = () => ++x;
checkEval(f(), "8");


;__ce.end(undefined);
