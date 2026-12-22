/*---
description: jillclimb vm::view::script_values_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var t = Uint8ClampedArray.of(0, 2.5, 3.5);
checkEval(t.at(-1) === 4, "true");


;__ce.end(undefined);
