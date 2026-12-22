/*---
description: jillclimb dynamic::escaped_keyword_span
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "secret*/var ");

;__ce.end(undefined);
