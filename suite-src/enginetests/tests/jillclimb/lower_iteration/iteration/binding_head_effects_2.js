/*---
description: jillclimb lower_iteration::iteration::binding_head_effects_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let n = 0;
for (var k = ++n in null) throw 1;
checkEval(k + n, "2");


;__ce.end(undefined);
