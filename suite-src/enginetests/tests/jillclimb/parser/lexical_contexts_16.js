/*---
description: jillclimb parser::lexical_contexts_16
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "class C { x = () => arg\\u0075ments; }");

;__ce.end(undefined);
