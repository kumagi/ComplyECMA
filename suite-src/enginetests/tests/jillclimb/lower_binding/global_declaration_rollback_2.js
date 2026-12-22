/*---
description: jillclimb lower_binding::global_declaration_rollback_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let staged = 8, pending = 3;
checkEval(staged + pending, "11");


;__ce.end(undefined);
