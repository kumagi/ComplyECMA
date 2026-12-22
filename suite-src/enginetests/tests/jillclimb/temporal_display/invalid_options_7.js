/*---
description: jillclimb temporal_display::invalid_options_7
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(evalText("{ fractionalSecondDigits: 10 }"), "10");

;__ce.end(undefined);
