/*---
description: jillclimb parser::identifier_contexts_10
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "function* g(x = yield) {}");

;__ce.end(undefined);
