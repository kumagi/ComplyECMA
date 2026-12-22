/*---
description: jillclimb vm::view::script_values_4
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var t = new Float16Array([1.25, 2.5]);
checkEval(ArrayBuffer.isView(t) && t.at(0) === 1.25, "true");


;__ce.end(undefined);
