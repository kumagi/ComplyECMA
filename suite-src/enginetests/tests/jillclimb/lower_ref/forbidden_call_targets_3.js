/*---
description: jillclimb lower_ref::forbidden_call_targets_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "class C { f(){ for(f() in []); } }");

;__ce.end(undefined);
