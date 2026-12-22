/*---
description: jillclimb parser::statement_contexts_51
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "for (var [x]=a in obj);");

;__ce.end(undefined);
