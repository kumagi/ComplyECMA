/*---
description: jillclimb dynamic::grammar_causes_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "for ((secret + 1) in xs) {}");

;__ce.end(undefined);
