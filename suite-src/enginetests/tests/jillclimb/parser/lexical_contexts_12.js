/*---
description: jillclimb parser::lexical_contexts_12
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "class C { constructor() { () => super(); } }");

;__ce.end(undefined);
