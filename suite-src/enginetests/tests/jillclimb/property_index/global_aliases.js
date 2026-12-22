/*---
description: jillclimb property_index::global_aliases
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const target = globalThis, marker = Symbol("first"), conflict = 23;
target.first = 1;
target[marker] = 2;
checkEval(target.last = 3, "3");


;__ce.end(undefined);
