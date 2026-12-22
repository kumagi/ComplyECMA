/*---
description: jillclimb dynamic::grammar_causes_8
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "[...secret = 1] = []");

;__ce.end(undefined);
