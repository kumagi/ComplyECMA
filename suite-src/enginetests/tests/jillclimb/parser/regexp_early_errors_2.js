/*---
description: jillclimb parser::regexp_early_errors_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "function unused(){ /a/gg; }");

;__ce.end(undefined);
