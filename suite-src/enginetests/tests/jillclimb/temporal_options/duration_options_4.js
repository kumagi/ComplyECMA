/*---
description: jillclimb temporal_options::duration_options_4
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const minus = new Temporal.Duration(0, 0, 0, 0, 0, -1, -30);
checkEval(minus.round("minute").minutes === -2 && minus.total("minutes") === -1.5, "true");


;__ce.end(undefined);
