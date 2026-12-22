/*---
description: jillclimb parser::lexical_contexts_14
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "class C { [new.target]() {} }");

;__ce.end(undefined);
