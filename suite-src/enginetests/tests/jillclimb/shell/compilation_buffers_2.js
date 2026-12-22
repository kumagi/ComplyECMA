/*---
description: jillclimb shell::compilation_buffers_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(eval(' '.repeat(16384) + '42'), "42");

;__ce.end(undefined);
