/*---
description: jillclimb parser::statement_contexts_45
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "'a'; 'use strict'; with(x);");

;__ce.end(undefined);
