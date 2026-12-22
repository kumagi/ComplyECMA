/*---
description: jillclimb parser::statement_contexts_52
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "for (var x=1 of list);");

;__ce.end(undefined);
