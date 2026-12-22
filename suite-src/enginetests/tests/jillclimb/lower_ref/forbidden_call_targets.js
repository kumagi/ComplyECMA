/*---
description: jillclimb lower_ref::forbidden_call_targets
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "'use strict'; function outer(){ function inner(){ f()++; } }");

;__ce.end(undefined);
