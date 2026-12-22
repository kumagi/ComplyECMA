/*---
description: jillclimb parser::lexical_contexts_13
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "class C extends B { constructor() { (function() { super.x; }); } }");

;__ce.end(undefined);
