/*---
description: jillclimb promise_builtin::guest::finally_preserves_or_overrides_the_original
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "return 4;\n");

;__ce.end(undefined);
