/*---
description: jillclimb parse_core::failed_lookahead_preserves_cursor_and_syntax_cause
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "λ + #");

;__ce.end(undefined);
