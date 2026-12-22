/*---
description: jillclimb parser::pattern_errors_7
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "var \\u{00000000000069}nstanceof;");

;__ce.end(undefined);
