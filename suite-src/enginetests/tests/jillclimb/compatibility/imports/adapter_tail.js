/*---
description: jillclimb compatibility::imports::adapter_tail
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("'use strict'; function tail() { return request(gate.promise); }"), "use strict");

;__ce.end(undefined);
