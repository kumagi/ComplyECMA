/*---
description: jillclimb temporal_display::invalid_options_6
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("{fractionalSecondDigits:Infinity}"), "Infinity");

;__ce.end(undefined);
