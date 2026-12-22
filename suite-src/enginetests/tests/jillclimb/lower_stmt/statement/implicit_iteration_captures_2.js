/*---
description: jillclimb lower_stmt::statement::implicit_iteration_captures_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "class { value = i }");

;__ce.end(undefined);
