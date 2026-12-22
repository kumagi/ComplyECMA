/*---
description: jillclimb subject::phases
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "let foo;\nlet foo;\n");

;__ce.end(undefined);
