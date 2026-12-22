/*---
description: jillclimb parser::statement_contexts_44
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "if (x) const y=0;");

;__ce.end(undefined);
