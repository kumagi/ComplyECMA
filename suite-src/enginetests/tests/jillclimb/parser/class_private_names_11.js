/*---
description: jillclimb parser::class_private_names_11
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "(class { C = class { #x }; f(o) { #x in o } })");

;__ce.end(undefined);
