/*---
description: jillclimb lower_iteration::iteration::binding_head_effects_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let n = 1, o;
for (o[n++] in null) throw 2;
checkEval(n, "1");


;__ce.end(undefined);
