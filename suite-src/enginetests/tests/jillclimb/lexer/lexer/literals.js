/*---
description: jillclimb lexer::lexer::literals
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "`\\8${'a\\1'}\\x`");

;__ce.end(undefined);
