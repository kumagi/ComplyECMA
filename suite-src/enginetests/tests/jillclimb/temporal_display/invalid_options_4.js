/*---
description: jillclimb temporal_display::invalid_options_4
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("{fractionalSecondDigits:-0.1}"), "-0.1");

;__ce.end(undefined);
