/*---
description: jillclimb parser::statement_contexts_42
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "'use strict'; if (x) function f() {}");

;__ce.end(undefined);
