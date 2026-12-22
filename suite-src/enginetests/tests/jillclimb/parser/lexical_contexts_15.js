/*---
description: jillclimb parser::lexical_contexts_15
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "class C { [super.x] = 0; }");

;__ce.end(undefined);
