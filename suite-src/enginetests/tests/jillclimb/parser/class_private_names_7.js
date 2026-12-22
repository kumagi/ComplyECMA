/*---
description: jillclimb parser::class_private_names_7
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "(class { get #x() {} set #x(v) {} get #x() {} })");

;__ce.end(undefined);
