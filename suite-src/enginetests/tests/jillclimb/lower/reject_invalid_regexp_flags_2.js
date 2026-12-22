/*---
description: jillclimb lower::reject_invalid_regexp_flags_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "/a/gg");

;__ce.end(undefined);
