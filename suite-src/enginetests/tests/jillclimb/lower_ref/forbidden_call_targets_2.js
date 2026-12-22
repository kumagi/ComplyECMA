/*---
description: jillclimb lower_ref::forbidden_call_targets_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "function outer(){ 'use strict'; return () => ++f(); }");

;__ce.end(undefined);
