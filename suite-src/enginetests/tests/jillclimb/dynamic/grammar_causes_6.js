/*---
description: jillclimb dynamic::grammar_causes_6
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "({ x = {secret = 1} } = {})");

;__ce.end(undefined);
