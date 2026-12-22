/*---
description: jillclimb parser::identifier_contexts_12
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "function* g() { (yi\\u0065ld) => 0; }");

;__ce.end(undefined);
