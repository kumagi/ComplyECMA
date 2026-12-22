/*---
description: jillclimb parser::identifier_contexts_19
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "function impl\\u0065ments() { 'use strict'; }");

;__ce.end(undefined);
