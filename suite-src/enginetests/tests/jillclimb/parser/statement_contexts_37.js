/*---
description: jillclimb parser::statement_contexts_37
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "foo: { f\\u{000000000000006f}o: ; }");

;__ce.end(undefined);
