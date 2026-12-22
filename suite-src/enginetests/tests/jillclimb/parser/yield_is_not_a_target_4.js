/*---
description: jillclimb parser::yield_is_not_a_target_4
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "function* f() { [yield ({ok = 1} = {})] = [] }");

;__ce.end(undefined);
