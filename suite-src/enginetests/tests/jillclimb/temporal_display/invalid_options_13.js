/*---
description: jillclimb temporal_display::invalid_options_13
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "{timeZone:{toString(){throw 1}}}");

;__ce.end(undefined);
