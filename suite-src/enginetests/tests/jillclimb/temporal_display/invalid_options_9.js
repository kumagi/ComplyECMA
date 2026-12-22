/*---
description: jillclimb temporal_display::invalid_options_9
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "{fractionalSecondDigits:{toString(){return 2}}}");

;__ce.end(undefined);
