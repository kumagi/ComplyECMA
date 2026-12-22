/*---
description: jillclimb vm_private::snapshot::large_private_class
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "let spelling = '#middle'; class C { static #first = 11;");

;__ce.end(undefined);
