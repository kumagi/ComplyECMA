/*---
description: jillclimb vm::view::shared_program_independent_buffers
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var b = new ArrayBuffer(8);
var d = new DataView(b);
var t = new Uint32Array(b);
checkEval(t.at(0), "0");


;__ce.end(undefined);
