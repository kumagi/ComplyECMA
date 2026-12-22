/*---
description: jillclimb parser::class_private_names_9
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "(class { #x; set #x(v) {} })");

;__ce.end(undefined);
