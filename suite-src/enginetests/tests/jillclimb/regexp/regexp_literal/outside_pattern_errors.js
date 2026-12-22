/*---
description: jillclimb regexp::regexp_literal::outside_pattern_errors
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "let x; let x;");

;__ce.end(undefined);
