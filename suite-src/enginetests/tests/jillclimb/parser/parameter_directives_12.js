/*---
description: jillclimb parser::parameter_directives_12
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "class C { set x({y}) { 'use strict' } }");

;__ce.end(undefined);
