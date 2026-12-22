/*---
description: jillclimb shell::source_limits
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(evalText("'é'"), "é");

;__ce.end(undefined);
