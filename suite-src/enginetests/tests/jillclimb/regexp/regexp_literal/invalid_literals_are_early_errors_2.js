/*---
description: jillclimb regexp::regexp_literal::invalid_literals_are_early_errors_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "try { /a/uv; } catch (e) {}");

;__ce.end(undefined);
