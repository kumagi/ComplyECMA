/*---
description: jillclimb lower_ref::typeof_reference_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("try { typeof ((x)); let x; } catch { 3; }"), "3");

;__ce.end(undefined);
