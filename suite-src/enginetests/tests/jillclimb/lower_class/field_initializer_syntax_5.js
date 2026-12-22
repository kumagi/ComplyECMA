/*---
description: jillclimb lower_class::field_initializer_syntax_5
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "function* f() { class C { field = yield 1; } }");

;__ce.end(undefined);
