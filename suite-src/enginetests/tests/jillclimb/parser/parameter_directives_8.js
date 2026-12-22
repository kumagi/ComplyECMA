/*---
description: jillclimb parser::parameter_directives_8
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "function f(a, b = 1) { 'first'; 'use strict' }");

;__ce.end(undefined);
