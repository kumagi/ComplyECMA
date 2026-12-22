/*---
description: jillclimb parser::class_names_and_initializers_11
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "(class { 'construc\\x74or'(){} constructor(){} })");

;__ce.end(undefined);
