/*---
description: jillclimb parser::statement_contexts_46
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "function f() { 'use strict'; with(x); }");

;__ce.end(undefined);
