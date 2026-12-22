/*---
description: jillclimb parser::lexical_contexts_19
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "class C { #x; m() { delete (this?.#x); } }");

;__ce.end(undefined);
