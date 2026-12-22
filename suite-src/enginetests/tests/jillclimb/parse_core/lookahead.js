/*---
description: jillclimb parse_core::lookahead
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "one/*\n*/two three;");

;__ce.end(undefined);
