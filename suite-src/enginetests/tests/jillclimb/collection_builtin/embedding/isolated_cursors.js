/*---
description: jillclimb collection_builtin::embedding::isolated_cursors
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let m = new Map();
m.set(-0, 3);
m.set(1, 4);
let it = m.keys();
checkEval(it.next().value, "0");


;__ce.end(undefined);
