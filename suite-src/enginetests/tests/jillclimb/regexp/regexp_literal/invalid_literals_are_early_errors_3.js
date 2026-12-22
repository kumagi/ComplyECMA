/*---
description: jillclimb regexp::regexp_literal::invalid_literals_are_early_errors_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "/x/gg");

;__ce.end(undefined);
