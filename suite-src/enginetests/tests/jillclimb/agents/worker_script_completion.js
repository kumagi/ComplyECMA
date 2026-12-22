/*---
description: jillclimb agents::worker_script_completion
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "return 1;\n");

;__ce.end(undefined);
